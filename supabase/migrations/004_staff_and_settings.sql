-- Luxe Studio — staff management + business settings
-- Run after 003_content_management.sql

-- ---------------------------------------------------------------------------
-- Staff role enum
-- ---------------------------------------------------------------------------
create type staff_role as enum (
  'senior_stylist',
  'hair_stylist',
  'makeup_artist',
  'bridal_specialist',
  'nail_technician',
  'salon_manager'
);

-- ---------------------------------------------------------------------------
-- Staff members
-- ---------------------------------------------------------------------------
create table public.staff_members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  slug text not null unique,
  photo_url text not null,
  storage_path text,
  role staff_role not null,
  experience_years integer not null check (experience_years >= 0),
  bio text not null default '',
  specializations text[] not null default '{}',
  instagram_url text,
  is_featured boolean not null default false,
  status content_status not null default 'active',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index staff_members_status_idx on public.staff_members (status);
create index staff_members_role_idx on public.staff_members (role);
create index staff_members_is_featured_idx on public.staff_members (is_featured) where is_featured = true;
create index staff_members_sort_order_idx on public.staff_members (sort_order);

create trigger staff_members_set_updated_at
  before update on public.staff_members
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Business settings (singleton)
-- ---------------------------------------------------------------------------
create table public.business_settings (
  id text primary key default 'default',
  salon_name text not null,
  tagline text not null,
  phone text not null,
  email text not null,
  address_street text not null,
  address_city text not null,
  address_state text not null,
  address_pin text not null,
  address_country text not null default 'India',
  google_maps_url text,
  hours jsonb not null default '{}',
  social_instagram text,
  social_facebook text,
  social_whatsapp text,
  social_youtube text,
  hero_title text not null,
  hero_subtitle text not null,
  hero_cta_text text not null,
  contact_email text not null,
  booking_email text not null,
  whatsapp_number text not null,
  updated_at timestamptz not null default now()
);

create trigger business_settings_set_updated_at
  before update on public.business_settings
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.staff_members enable row level security;
alter table public.business_settings enable row level security;
