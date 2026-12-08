
# ALICE GAMES

Website top up game dan entertainment.

## Teknologi

- HTML5
- CSS3
- Vanilla JavaScript
- Supabase Auth
- Supabase PostgreSQL
- Supabase RPC
- Vercel

## Struktur

- index.html: website pelanggan
- style.css: desain website
- script.js: navigasi dan sistem transaksi
- data.js: konfigurasi dan katalog
- supabase.js: koneksi database
- admin.html: dashboard admin
- admin.css: desain dashboard
- admin.js: pengelolaan transaksi
- supabase/: database, policies, dan migrations

## 1. Supabase

Buat project baru di Supabase.

Buka Project Settings > API.

Salin:
- Project URL
- Publishable key / anon public key

Masukkan ke supabase.js.

Jangan pernah memasukkan service_role key ke frontend.

## 2. Database

Jalankan SQL di Supabase SQL Editor dengan urutan:

1. migrations/001_initial_tables.sql
2. migrations/002_add_orders.sql
3. migrations/003_add_payments.sql
4. migrations/004_add_discounts.sql
5. SQL fungsi create_order
6. SQL fungsi get_guest_order
7. SQL fungsi admin_update_order_status
8. policies.sql
9. Seed produk awal

schema.sql merupakan salinan gabungan untuk dokumentasi. Jangan menjalankannya lagi setelah semua migration selesai.

## 3. Katalog

Isi katalog di data.js.

Setiap produk mempunyai:
- id
- name
- category
- image
- description
- inputFields
- groups
- products

Masukkan harga dan nominal yang benar.

Salin juga produk dan nominal ke tabel products dan product_items Supabase.

## 4. Diskon

Atur tampilan konfigurasi kode diskon di data.js.

Masukkan kode diskon yang sama ke tabel discounts Supabase.

Database menjadi sumber validasi resmi ketika transaksi dibuat.

## 5. QRIS

Letakkan QRIS asli di:

assets/payment/qr.png

Jangan gunakan QRIS contoh.

## 6. Admin

Buat akun melalui fitur register website.

Setelah akun dibuat, ambil UUID pengguna melalui
Supabase Authentication > Users.

Jalankan:

insert into public.profiles (id, role)
values ('UUID_AKUN_ADMIN', 'admin')
on conflict (id)
do update set role = 'admin';

Buka:

/admin.html

Login menggunakan akun admin.

Jangan memberikan role admin kepada akun pelanggan.

## 7. Deploy

1. Upload folder ke GitHub.
2. Hubungkan GitHub ke Vercel.
3. Deploy.
4. Atur domain jika tersedia.
5. Uji website menggunakan HTTPS.

## 8. Pengujian

- Katalog dapat dibuka tanpa login.
- Login dan register berfungsi.
- Checkout tamu berfungsi.
- Checkout akun tersimpan ke Supabase.
- Kode transaksi tamu dapat digunakan untuk cek status.
- Admin dapat melihat pesanan.
- Admin dapat mengubah status.
- Status tidak otomatis menjadi Berhasil.
- QRIS asli tampil.
- WhatsApp konfirmasi berfungsi.

## PENTING

Sebelum menerima transaksi sungguhan:

- Sinkronkan katalog frontend dan database.
- Tambahkan validasi ID akun per game.
- Uji pembayaran QRIS.
- Aktifkan pembatasan percobaan pengecekan kode transaksi.
- Periksa seluruh kebijakan RLS.
- Jangan mempercayai nominal pembayaran dari browser.
- Jangan pernah menyimpan service_role key di JavaScript frontend.
- 
