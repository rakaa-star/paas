# Supabase Setup

Dokumen ini menyiapkan database Supabase untuk form kontak di portfolio ini.

## 1. Buat project Supabase

1. Buka dashboard Supabase.
2. Buat project baru.
3. Simpan `Project URL` dan `publishable key`.

## 2. Jalankan schema database

1. Buka menu SQL Editor di Supabase.
2. Salin isi file [supabase/schema.sql](supabase/schema.sql).
3. Jalankan query tersebut.

Hasilnya akan membuat tabel `contact_messages` untuk menyimpan pesan dari form kontak.

## 2b. Jalankan seed data

1. Buka menu SQL Editor di Supabase.
2. Salin isi file [supabase/seed.sql](supabase/seed.sql).
3. Jalankan query tersebut.

File ini akan memasukkan beberapa data contoh ke tabel `contact_messages`.
File ini aman dijalankan ulang karena akan melewati data yang sudah ada.

## 3. Struktur tabel

Kolom utama yang dibuat:

1. `full_name` - nama pengirim.
2. `email` - email pengirim.
3. `subject` - judul pesan.
4. `message` - isi pesan.
5. `service_interest` - layanan yang diminati, opsional.
6. `budget_range` - kisaran budget, opsional.
7. `status` - status pesan, default `new`.
8. `created_at` dan `updated_at` - waktu data dibuat dan diubah.

## 4. Keamanan

RLS sudah aktif di tabel ini.

1. User publik boleh insert pesan baru.
2. User yang login sebagai admin/authenticated bisa membaca, mengubah, dan menghapus pesan.

Kalau nanti kamu mau membatasi akses hanya untuk admin tertentu, kita bisa lanjutkan dengan policy yang lebih ketat.

## 5. Integrasi ke website nanti

Kalau form kontak mau langsung kirim ke Supabase, langkah lanjutannya:

1. Install package `@supabase/supabase-js`.
2. Tambahkan file environment untuk `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
3. Buat client Supabase di frontend.
4. Hubungkan tombol submit form kontak ke tabel `contact_messages`.

Untuk project React ini, pakai variabel:

1. `VITE_SUPABASE_URL`
2. `VITE_SUPABASE_PUBLISHABLE_KEY`

## 6. Verifikasi

Setelah integrasi nanti, kamu bisa cek hasilnya di:

1. Table Editor Supabase.
2. SQL Editor dengan query ke `contact_messages`.