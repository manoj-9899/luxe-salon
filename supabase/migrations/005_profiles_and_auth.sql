-- Luxe Studio — authentication foundation (profiles + app roles)
-- Run after 004_staff_and_settings.sql
-- Requires Supabase Auth enabled (email provider).

-- ---------------------------------------------------------------------------
-- Application roles (login authorization — not staff_members.job titles)
-- ---------------------------------------------------------------------------
create type app_role as enum ('admin', 'staff', 'customer');

-- ---------------------------------------------------------------------------
-- Profiles (1:1 with auth.users — source of truth for role)
-- ---------------------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role app_role not null default 'customer',
  full_name text not null default '',
  email text,
  phone text,
  staff_member_id uuid references public.staff_members (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index profiles_role_idx on public.profiles (role);
create index profiles_staff_member_id_idx on public.profiles (staff_member_id)
  where staff_member_id is not null;

create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Auto-create profile on signup (default role: customer)
-- ---------------------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role, email, full_name)
  values (
    new.id,
    'customer',
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row Level Security — users read own profile; writes via service role / admin tools
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;

create policy "Users can read own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

create policy "Users can update own profile fields"
  on public.profiles
  for update
  to authenticated
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );
