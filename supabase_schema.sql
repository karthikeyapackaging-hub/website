-- ==========================================================================
-- Karthikeya Packaging Technologies (KPT) - Supabase Schema & RLS Policies
-- Run this in Supabase Dashboard -> SQL Editor
-- ==========================================================================

-- 1. PROFILES TABLE (tracks user metadata & role)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  phone text,
  role text not null default 'public' check (role in ('public', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'karthikeyapackaging@gmail.com'
    or exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    );
$$;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id or public.is_admin());

-- Auto-create profile row whenever a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, phone, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', ''),
    case
      when lower(coalesce(new.email, '')) = 'karthikeyapackaging@gmail.com' then 'admin'
      else 'public'
    end
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2. CUSTOM CATALOG PRODUCTS TABLE
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null default 'water-treatment-plants',
  capacity text not null,
  badge text default 'Catalog Item',
  overview text not null,
  image text not null default 'images/hero_water_plant.png',
  operating_pressure text,
  recovery text,
  material text,
  control_panel text,
  power text,
  applications text,
  features jsonb not null default '[]'::jsonb,
  benefits jsonb not null default '[]'::jsonb,
  process_diagram text,
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products"
  on public.products for select
  using (true);

drop policy if exists "Admin can insert products" on public.products;
create policy "Admin can insert products"
  on public.products for insert
  with check (public.is_admin());

drop policy if exists "Admin can update products" on public.products;
create policy "Admin can update products"
  on public.products for update
  using (public.is_admin());

drop policy if exists "Admin can delete products" on public.products;
create policy "Admin can delete products"
  on public.products for delete
  using (public.is_admin());

-- 3. CUSTOMER INQUIRIES TABLE
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  ref_id text not null,
  name text not null,
  phone text not null,
  email text,
  location text,
  product text not null,
  capacity text,
  message text,
  created_at timestamptz not null default now()
);

alter table public.inquiries enable row level security;

drop policy if exists "Anyone can submit inquiries" on public.inquiries;
create policy "Anyone can submit inquiries"
  on public.inquiries for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Admin can read inquiries" on public.inquiries;
create policy "Admin can read inquiries"
  on public.inquiries for select
  using (public.is_admin());

drop policy if exists "Admin can delete inquiries" on public.inquiries;
create policy "Admin can delete inquiries"
  on public.inquiries for delete
  using (public.is_admin());

-- 4. STORAGE BUCKET FOR PRODUCT IMAGES
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public read product images" on storage.objects;
create policy "Public read product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Admin upload product images" on storage.objects;
create policy "Admin upload product images"
  on storage.objects for insert
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admin update product images" on storage.objects;
create policy "Admin update product images"
  on storage.objects for update
  using (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "Admin delete product images" on storage.objects;
create policy "Admin delete product images"
  on storage.objects for delete
  using (bucket_id = 'product-images' and public.is_admin());
