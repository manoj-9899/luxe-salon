-- Luxe Studio — content management (services + gallery)
-- Run via Supabase CLI or SQL Editor after 001/002

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
create type content_status as enum ('active', 'inactive');

create type service_category as enum (
  'hair',
  'bridal',
  'makeup',
  'nails',
  'skin',
  'spa'
);

create type gallery_category as enum (
  'hair',
  'bridal',
  'makeup',
  'nails',
  'transformations'
);

-- ---------------------------------------------------------------------------
-- Service categories (hub metadata)
-- ---------------------------------------------------------------------------
create table public.service_categories (
  slug service_category primary key,
  name text not null,
  description text not null,
  short_description text not null,
  image_url text not null,
  gallery_category gallery_category,
  sort_order integer not null default 0,
  is_active boolean not null default true
);

-- ---------------------------------------------------------------------------
-- Services
-- ---------------------------------------------------------------------------
create table public.services (
  id uuid primary key default gen_random_uuid(),
  category service_category not null references public.service_categories (slug),
  slug text not null,
  name text not null,
  short_description text not null,
  description text not null,
  price_inr integer not null check (price_inr >= 0),
  duration_minutes integer not null check (duration_minutes > 0),
  image_url text not null,
  benefits text[] not null default '{}',
  is_featured boolean not null default false,
  status content_status not null default 'active',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint services_category_slug_unique unique (category, slug)
);

create index services_status_idx on public.services (status);
create index services_is_featured_idx on public.services (is_featured) where is_featured = true;
create index services_updated_at_idx on public.services (updated_at desc);
create index services_category_idx on public.services (category);

create trigger services_set_updated_at
  before update on public.services
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Gallery images
-- ---------------------------------------------------------------------------
create table public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category gallery_category not null,
  image_url text not null,
  storage_path text,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  status content_status not null default 'active',
  created_at timestamptz not null default now()
);

create index gallery_images_category_idx on public.gallery_images (category);
create index gallery_images_is_featured_idx on public.gallery_images (is_featured) where is_featured = true;
create index gallery_images_sort_order_idx on public.gallery_images (sort_order);
create index gallery_images_created_at_idx on public.gallery_images (created_at desc);
create index gallery_images_status_idx on public.gallery_images (status);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.gallery_images enable row level security;

-- ---------------------------------------------------------------------------
-- Storage bucket (public read; writes via service role in API)
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media',
  'media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

create policy "Public read media"
  on storage.objects for select
  to public
  using (bucket_id = 'media');
