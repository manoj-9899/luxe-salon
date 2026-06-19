-- Serverless-safe API rate limiting (shared across instances)
create table if not exists public.api_rate_limits (
  identifier text primary key,
  request_count integer not null default 1,
  window_expires_at timestamptz not null
);

alter table public.api_rate_limits enable row level security;

create or replace function public.check_api_rate_limit(
  p_identifier text,
  p_max_requests integer default 10,
  p_window_seconds integer default 60
)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_now timestamptz := timezone('utc', now());
  v_expires timestamptz;
  v_count integer;
begin
  select request_count, window_expires_at
  into v_count, v_expires
  from public.api_rate_limits
  where identifier = p_identifier
  for update;

  if not found then
    insert into public.api_rate_limits (identifier, request_count, window_expires_at)
    values (
      p_identifier,
      1,
      v_now + make_interval(secs => p_window_seconds)
    );
    return true;
  end if;

  if v_expires < v_now then
    update public.api_rate_limits
    set
      request_count = 1,
      window_expires_at = v_now + make_interval(secs => p_window_seconds)
    where identifier = p_identifier;
    return true;
  end if;

  if v_count >= p_max_requests then
    return false;
  end if;

  update public.api_rate_limits
  set request_count = request_count + 1
  where identifier = p_identifier;

  return true;
end;
$$;

revoke all on function public.check_api_rate_limit(text, integer, integer) from public;
grant execute on function public.check_api_rate_limit(text, integer, integer) to service_role;
