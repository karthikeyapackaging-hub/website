create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text not null default '',
  company text not null default '',
  role text not null default 'customer' check (role in ('customer', 'admin')),
  provider text not null default 'email',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.customer_inquiries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete set null,
  name text not null,
  email text not null,
  phone text not null default '',
  company text not null default '',
  product text not null default '',
  budget text not null default '',
  message text not null default '',
  source text not null default 'website',
  status text not null default 'new' check (status in ('new', 'contacted', 'quoted', 'closed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customer_inquiries_created_at_idx
  on public.customer_inquiries (created_at desc);

create index if not exists customer_inquiries_user_id_idx
  on public.customer_inquiries (user_id);

create table if not exists public.custom_products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  category text not null default '',
  specs jsonb not null default '{}'::jsonb,
  notes text not null default '',
  image_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists custom_products_user_id_idx
  on public.custom_products (user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists customer_inquiries_set_updated_at on public.customer_inquiries;
create trigger customer_inquiries_set_updated_at
  before update on public.customer_inquiries
  for each row execute function public.set_updated_at();

drop trigger if exists custom_products_set_updated_at on public.custom_products;
create trigger custom_products_set_updated_at
  before update on public.custom_products
  for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_full_name text;
  v_provider text;
  v_role text;
begin
  v_full_name := coalesce(
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'name',
    ''
  );
  v_provider := coalesce(new.raw_app_meta_data ->> 'provider', 'email');

  if lower(new.email) = lower('karthikeyapackaging@gmail.com') then
    v_role := 'admin';
  else
    v_role := 'customer';
  end if;

  insert into public.profiles (id, email, full_name, provider, role)
  values (new.id, coalesce(new.email, ''), v_full_name, v_provider, v_role)
  on conflict (id) do update
    set email = excluded.email,
        provider = excluded.provider;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

alter table public.profiles enable row level security;
alter table public.customer_inquiries enable row level security;
alter table public.custom_products enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (id = auth.uid())
  with check (id = auth.uid());

drop policy if exists "profiles_admin_update" on public.profiles;
create policy "profiles_admin_update"
  on public.profiles for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "profiles_admin_delete" on public.profiles;
create policy "profiles_admin_delete"
  on public.profiles for delete
  to authenticated
  using (public.is_admin());

revoke update on public.profiles from authenticated;
grant update (full_name, phone, company) on public.profiles to authenticated;

drop policy if exists "inquiries_insert_public" on public.customer_inquiries;
create policy "inquiries_insert_public"
  on public.customer_inquiries for insert
  to anon, authenticated
  with check (user_id is null or user_id = auth.uid());

drop policy if exists "inquiries_select_own_or_admin" on public.customer_inquiries;
create policy "inquiries_select_own_or_admin"
  on public.customer_inquiries for select
  to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "inquiries_admin_update" on public.customer_inquiries;
create policy "inquiries_admin_update"
  on public.customer_inquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "inquiries_admin_delete" on public.customer_inquiries;
create policy "inquiries_admin_delete"
  on public.customer_inquiries for delete
  to authenticated
  using (public.is_admin());

drop policy if exists "products_select_public" on public.custom_products;
create policy "products_select_public"
  on public.custom_products for select
  to anon, authenticated
  using (true);

drop policy if exists "products_insert_own" on public.custom_products;
create policy "products_insert_own"
  on public.custom_products for insert
  to authenticated
  with check (user_id = auth.uid() and public.is_admin());

drop policy if exists "products_update_own_or_admin" on public.custom_products;
create policy "products_update_own_or_admin"
  on public.custom_products for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "products_delete_own_or_admin" on public.custom_products;
create policy "products_delete_own_or_admin"
  on public.custom_products for delete
  to authenticated
  using (public.is_admin());

grant usage on schema public to anon, authenticated;

revoke all on public.profiles from anon;
grant select on public.profiles to authenticated;
grant update (full_name, phone, company) on public.profiles to authenticated;

revoke all on public.customer_inquiries from anon;
grant insert on public.customer_inquiries to anon, authenticated;
grant select, update, delete on public.customer_inquiries to authenticated;

revoke all on public.custom_products from anon;
grant select on public.custom_products to anon, authenticated;
grant insert, update, delete on public.custom_products to authenticated;

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "product_images_public_read" on storage.objects;
create policy "product_images_public_read"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "product_images_admin_insert" on storage.objects;
create policy "product_images_admin_insert"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "product_images_admin_update" on storage.objects;
create policy "product_images_admin_update"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());

drop policy if exists "product_images_admin_delete" on storage.objects;
create policy "product_images_admin_delete"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images' and public.is_admin());
