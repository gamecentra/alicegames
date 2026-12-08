
-- =========================================
-- ALICE GAMES - INITIAL PRODUCT SEED
-- =========================================

insert into public.products
(id, name, category, image, description)
values
(
  'freefire',
  'Free Fire',
  'mobile',
  'assets/game/freefire.jpg',
  'Top up Diamond Free Fire.'
),
(
  'pointblank',
  'Point Blank',
  'pc',
  'assets/game-pc/pointblank.jpg',
  'Top up Point Blank.'
),
(
  'vidio',
  'Vidio',
  'entertainment',
  'assets/entertainment/vidio.jpg',
  'Pembelian layanan Vidio.'
)
on conflict (id) do update set
  name = excluded.name,
  category = excluded.category,
  image = excluded.image,
  description = excluded.description;
