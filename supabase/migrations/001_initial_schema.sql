-- Luxe Studio Salon — initial backend schema
-- Run via Supabase CLI: supabase db push
-- Or paste into Supabase Dashboard → SQL Editor

-- ---------------------------------------------------------------------------
-- Extensions
-- ---------------------------------------------------------------------------
create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Shared enums
-- ---------------------------------------------------------------------------
create type submission_status as enum (
  'pending',
  'reviewed',
  'contacted',
  'confirmed',
  'cancelled',
  'completed'
);

create type contact_service_interest as enum (
  'hair',
  'skin',
  'makeup',
  'spa',
  'bridal',
  'other'
);

create type bridal_event_type as enum (
  'wedding',
  'engagement',
  'reception',
  'other'
);

create type bridal_package_interest as enum (
  'essential',
  'signature',
  'luxe',
  'not_sure'
);

-- ---------------------------------------------------------------------------
-- Appointments (booking wizard)
-- ---------------------------------------------------------------------------
create table public.appointments (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status submission_status not null default 'pending',

  service_slug text not null,
  service_name text not null,
  service_category text not null,
  service_price_inr integer not null check (service_price_inr >= 0),
  duration_minutes integer not null check (duration_minutes > 0),

  preferred_date date not null,
  preferred_time text not null,

  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  notes text,

  source text not null default 'website',
  client_ip inet,
  user_agent text,

  constraint appointments_preferred_date_future
    check (preferred_date >= current_date - interval '1 day')
);

create index appointments_status_idx on public.appointments (status);
create index appointments_preferred_date_idx on public.appointments (preferred_date desc);
create index appointments_created_at_idx on public.appointments (created_at desc);
create index appointments_customer_phone_idx on public.appointments (customer_phone);

-- ---------------------------------------------------------------------------
-- Contact form submissions
-- ---------------------------------------------------------------------------
create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status submission_status not null default 'pending',

  name text not null,
  phone text not null,
  email text,
  service_interest contact_service_interest not null,
  message text,

  source text not null default 'website',
  client_ip inet,
  user_agent text
);

create index contact_submissions_created_at_idx on public.contact_submissions (created_at desc);
create index contact_submissions_status_idx on public.contact_submissions (status);

-- ---------------------------------------------------------------------------
-- Bridal inquiry form
-- ---------------------------------------------------------------------------
create table public.bridal_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status submission_status not null default 'pending',

  name text not null,
  phone text not null,
  email text,
  wedding_date date not null,
  package_interest bridal_package_interest not null,
  event_type bridal_event_type not null default 'wedding',
  message text,

  source text not null default 'website',
  client_ip inet,
  user_agent text,

  constraint bridal_inquiries_wedding_date_future
    check (wedding_date >= current_date)
);

create index bridal_inquiries_wedding_date_idx on public.bridal_inquiries (wedding_date);
create index bridal_inquiries_created_at_idx on public.bridal_inquiries (created_at desc);
create index bridal_inquiries_status_idx on public.bridal_inquiries (status);

-- ---------------------------------------------------------------------------
-- Service-specific inquiries (service detail pages)
-- ---------------------------------------------------------------------------
create table public.service_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status submission_status not null default 'pending',

  service_slug text not null,
  service_name text not null,
  service_category text not null,

  name text not null,
  phone text not null,
  email text,
  preferred_date date,
  message text not null,

  source text not null default 'website',
  client_ip inet,
  user_agent text
);

create index service_inquiries_service_slug_idx on public.service_inquiries (service_slug);
create index service_inquiries_created_at_idx on public.service_inquiries (created_at desc);
create index service_inquiries_status_idx on public.service_inquiries (status);

-- ---------------------------------------------------------------------------
-- updated_at trigger
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger appointments_set_updated_at
  before update on public.appointments
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security — deny public access; API uses service role key
-- ---------------------------------------------------------------------------
alter table public.appointments enable row level security;
alter table public.contact_submissions enable row level security;
alter table public.bridal_inquiries enable row level security;
alter table public.service_inquiries enable row level security;

-- No policies for anon/authenticated roles — inserts go through server API only.

-- ---------------------------------------------------------------------------
-- Optional: admin read access for authenticated staff (future dashboard)
-- ---------------------------------------------------------------------------
-- create policy "Staff can read appointments"
--   on public.appointments for select
--   to authenticated
--   using (auth.jwt() ->> 'role' = 'staff');
