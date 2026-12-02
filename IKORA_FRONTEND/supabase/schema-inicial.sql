-- ÍKORA | Esquema inicial Supabase (PostgreSQL)
-- Execute no SQL Editor do projecto. Não apague tabelas existentes sem as rever.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, phone text, role text not null default 'client' check (role in ('client','partner','admin')),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
 insert into public.profiles (id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name','')) on conflict (id) do nothing;
 return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
 select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create table if not exists public.properties (
 id uuid primary key default gen_random_uuid(), owner_id uuid not null references auth.users(id) on delete cascade,
 title text not null, description text, property_type text, country text not null default 'Angola', city text, address text,
 capacity integer check (capacity is null or capacity > 0), price_per_night numeric(12,2) check (price_per_night is null or price_per_night >= 0),
 currency text not null default 'AOA', status text not null default 'pending' check (status in ('pending','approved','rejected','inactive')),
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table if not exists public.property_photos (
 id uuid primary key default gen_random_uuid(), property_id uuid not null references public.properties(id) on delete cascade,
 storage_path text not null, is_cover boolean not null default false, created_at timestamptz not null default now()
);

create table if not exists public.bookings (
 id uuid primary key default gen_random_uuid(), property_id uuid not null references public.properties(id), client_id uuid not null references auth.users(id),
 check_in date not null, check_out date not null, guests integer not null default 1 check (guests > 0),
 total_amount numeric(12,2) not null check (total_amount >= 0), currency text not null default 'AOA',
 status text not null default 'pending' check (status in ('pending','confirmed','rejected','cancelled','completed')),
 created_at timestamptz not null default now(), check (check_out > check_in)
);

alter table public.profiles enable row level security;
alter table public.properties enable row level security;
alter table public.property_photos enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "Profiles read own or admin" on public.profiles;
create policy "Profiles read own or admin" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid() and role <> 'admin');

drop policy if exists "Public read approved properties" on public.properties;
create policy "Public read approved properties" on public.properties for select using (status = 'approved' or owner_id = auth.uid() or public.is_admin());
drop policy if exists "Partners create pending properties" on public.properties;
create policy "Partners create pending properties" on public.properties for insert to authenticated with check (owner_id = auth.uid() and status = 'pending');
drop policy if exists "Owners update own pending properties" on public.properties;
create policy "Owners update own pending properties" on public.properties for update to authenticated using (owner_id = auth.uid() and status in ('pending','rejected')) with check (owner_id = auth.uid() and status in ('pending','rejected'));
drop policy if exists "Admins manage properties" on public.properties;
create policy "Admins manage properties" on public.properties for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Photos follow property visibility" on public.property_photos;
create policy "Photos follow property visibility" on public.property_photos for select using (exists(select 1 from public.properties p where p.id=property_id and (p.status='approved' or p.owner_id=auth.uid() or public.is_admin())));
drop policy if exists "Owners add photos to own properties" on public.property_photos;
create policy "Owners add photos to own properties" on public.property_photos for insert to authenticated with check (exists(select 1 from public.properties p where p.id=property_id and p.owner_id=auth.uid() and p.status in ('pending','rejected')));

drop policy if exists "Clients read own bookings" on public.bookings;
create policy "Clients read own bookings" on public.bookings for select to authenticated using (client_id=auth.uid() or public.is_admin() or exists(select 1 from public.properties p where p.id=property_id and p.owner_id=auth.uid()));
drop policy if exists "Clients create own bookings" on public.bookings;
create policy "Clients create own bookings" on public.bookings for insert to authenticated with check (client_id=auth.uid() and exists(select 1 from public.properties p where p.id=property_id and p.status='approved'));
drop policy if exists "Admins manage bookings" on public.bookings;
create policy "Admins manage bookings" on public.bookings for all to authenticated using (public.is_admin()) with check (public.is_admin());

create index if not exists properties_status_city_idx on public.properties(status, city);
create index if not exists properties_owner_idx on public.properties(owner_id);
create index if not exists bookings_client_idx on public.bookings(client_id);
create index if not exists bookings_property_idx on public.bookings(property_id);
