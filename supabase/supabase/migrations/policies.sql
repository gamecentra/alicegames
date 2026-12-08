
-- =========================================
-- ALICE GAMES - SECURITY POLICIES
-- =========================================

alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.product_items enable row level security;
alter table public.discounts enable row level security;
alter table public.orders enable row level security;
alter table public.payments enable row level security;


-- PROFILES

create policy "Users read own profile"
on public.profiles
for select
to authenticated
using (id = auth.uid());


-- PRODUCTS

create policy "Public read active products"
on public.products
for select
to anon, authenticated
using (active = true);


-- PRODUCT ITEMS

create policy "Public read active product items"
on public.product_items
for select
to anon, authenticated
using (active = true);


-- DISCOUNTS

create policy "Public read enabled discounts"
on public.discounts
for select
to anon, authenticated
using (enabled = true);


-- ORDERS

create policy "Users read own orders"
on public.orders
for select
to authenticated
using (user_id = auth.uid());


create policy "Admins read all orders"
on public.orders
for select
to authenticated
using (
  exists (
    select 1
    from public.profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);


-- PAYMENTS

create policy "Users read own payments"
on public.payments
for select
to authenticated
using (
  exists (
    select 1
    from public.orders
    where orders.id = payments.order_id
      and orders.user_id = auth.uid()
  )
);


create policy "Admins read payments"
on public.payments
for select
to authenticated
using (
  exists (
    select 1
    from public.profiles
    where profiles.id = auth.uid()
      and profiles.role = 'admin'
  )
);


-- Tidak memberikan izin UPDATE langsung ke pelanggan.
-- Tidak memberikan izin INSERT langsung ke tabel orders.
-- Transaksi dibuat melalui RPC yang memvalidasi harga.
-- Perubahan status melalui RPC admin khusus.
