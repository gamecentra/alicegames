
-- =========================================
-- ALICE GAMES
-- MIGRATION 001: INITIAL TABLES
-- =========================================

create extension if not exists pgcrypto;

-- USER PROFILES

create table if not exists public.profiles (
  id uuid primary key references auth.users(id)
    on delete cascade,

  email text,

  role text not null default 'customer'
    check (role in ('customer', 'admin')),

  created_at timestamptz default now()
);


-- PRODUCTS

create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null
    check (category in ('mobile', 'pc', 'entertainment')),

  image text,
  description text,

  active boolean not null default true,

  created_at timestamptz default now()
);


-- PRODUCT ITEMS

create table if not exists public.product_items (
  id text primary key,

  product_id text not null
    references public.products(id)
    on delete cascade,

  group_id text not null,
  group_name text not null,

  name text not null,

  price bigint not null
    check (price >= 0),

  note text,

  active boolean not null default true,

  created_at timestamptz default now()
);


-- DISCOUNTS

create table if not exists public.discounts (
  id uuid primary key default gen_random_uuid(),

  code text unique not null,

  discount_type text not null
    check (discount_type in ('fixed', 'percent')),

  discount_value numeric not null
    check (discount_value > 0),

  starts_at timestamptz,
  ends_at timestamptz,

  enabled boolean default true,

  created_at timestamptz default now()
);


-- AUTO CREATE PROFILE

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin

  insert into public.profiles(id, email)
  values (new.id, new.email);

  return new;

end;
$$;

drop trigger if exists on_auth_user_created
on auth.users;

create trigger on_auth_user_created
after insert on auth.users
for each row
execute function public.handle_new_user();
