
-- =========================================
-- MIGRATION 002: ORDERS
-- =========================================

create table if not exists public.orders (

  id uuid primary key default gen_random_uuid(),

  order_code text unique not null,

  user_id uuid references auth.users(id)
    on delete set null,

  product_id text not null,
  item_id text not null,

  product_name text not null,

  customer_data jsonb not null default '{}'::jsonb,

  subtotal bigint not null,
  discount bigint not null default 0,
  total bigint not null,

  discount_code text,

  status text not null default 'Menunggu Konfirmasi'
    check (
      status in (
        'Menunggu Pembayaran',
        'Menunggu Konfirmasi',
        'Diproses',
        'Berhasil',
        'Dibatalkan'
      )
    ),

  lookup_secret_hash bytea,

  payment_deadline timestamptz,

  created_at timestamptz default now(),
  updated_at timestamptz default now()

);

create index if not exists orders_user_id_idx
on public.orders(user_id);

create index if not exists orders_order_code_idx
on public.orders(order_code);

create index if not exists orders_created_at_idx
on public.orders(created_at desc);
