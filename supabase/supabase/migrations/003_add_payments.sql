
-- =========================================
-- MIGRATION 003: PAYMENTS
-- =========================================

create table if not exists public.payments (

  id uuid primary key default gen_random_uuid(),

  order_id uuid not null
    references public.orders(id)
    on delete cascade,

  method text not null default 'QRIS',

  amount bigint not null,

  payment_status text not null default 'pending'
    check (
      payment_status in (
        'pending',
        'submitted',
        'verified',
        'rejected',
        'expired'
      )
    ),

  payment_reference text,

  proof_url text,

  verified_by uuid references auth.users(id),

  verified_at timestamptz,

  created_at timestamptz default now()

);

create index if not exists payments_order_id_idx
on public.payments(order_id);
