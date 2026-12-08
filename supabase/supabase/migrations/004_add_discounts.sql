
-- =========================================
-- MIGRATION 004: DISCOUNTS
-- =========================================

alter table public.discounts
add column if not exists max_uses integer;

alter table public.discounts
add column if not exists used_count integer
default 0;

alter table public.discounts
add column if not exists minimum_purchase bigint
default 0;

alter table public.discounts
add constraint discounts_max_uses_check
check (max_uses is null or max_uses > 0);

alter table public.discounts
add constraint discounts_minimum_purchase_check
check (minimum_purchase >= 0);

alter table public.discounts
add constraint discounts_used_count_check
check (used_count >= 0);
