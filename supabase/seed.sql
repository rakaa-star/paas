-- Sample seed data for the portfolio contact_messages table.
-- Run this in Supabase SQL Editor after schema.sql.
-- Safe to run repeatedly; existing rows are skipped.

insert into public.contact_messages (
  full_name,
  email,
  subject,
  message,
  service_interest,
  budget_range,
  status,
  created_at,
  updated_at
)
select
  'Alya Putri',
  'alya@example.com',
  'Website company profile',
  'Halo, saya ingin membuat website company profile untuk bisnis interior dengan tampilan premium dan form kontak yang jelas.',
  'Company Profile Website',
  'Rp 10 juta - Rp 15 juta',
  'new'::public.contact_message_status,
  now() - interval '4 days',
  now() - interval '4 days'
where not exists (
  select 1
  from public.contact_messages
  where email = 'alya@example.com'
    and subject = 'Website company profile'
);

insert into public.contact_messages (
  full_name,
  email,
  subject,
  message,
  service_interest,
  budget_range,
  status,
  created_at,
  updated_at
)
select
  'Rizky Pratama',
  'rizky@example.com',
  'Landing page untuk campaign',
  'Kami butuh landing page untuk campaign produk baru. Fokusnya pada conversion, CTA yang kuat, dan mobile performance.',
  'Landing Page Design',
  'Rp 6 juta - Rp 8 juta',
  'in_review'::public.contact_message_status,
  now() - interval '3 days',
  now() - interval '2 days'
where not exists (
  select 1
  from public.contact_messages
  where email = 'rizky@example.com'
    and subject = 'Landing page untuk campaign'
);

insert into public.contact_messages (
  full_name,
  email,
  subject,
  message,
  service_interest,
  budget_range,
  status,
  created_at,
  updated_at
)
select
  'Siti Rahma',
  'siti@example.com',
  'Website desa sederhana',
  'Saya ingin membuat website desa yang mudah dikelola untuk menampilkan berita, layanan, dan informasi publik.',
  'Website Desa',
  'Rp 7 juta - Rp 10 juta',
  'replied'::public.contact_message_status,
  now() - interval '2 days',
  now() - interval '1 day'
where not exists (
  select 1
  from public.contact_messages
  where email = 'siti@example.com'
    and subject = 'Website desa sederhana'
);

insert into public.contact_messages (
  full_name,
  email,
  subject,
  message,
  service_interest,
  budget_range,
  status,
  created_at,
  updated_at
)
select
  'Dimas Saputra',
  'dimas@example.com',
  'Dashboard internal perusahaan',
  'Kami butuh dashboard internal untuk memantau data operasional tim. Harus rapi, cepat, dan mudah dipahami.',
  'Dashboard Development',
  'Rp 15 juta - Rp 25 juta',
  'closed'::public.contact_message_status,
  now() - interval '8 hours',
  now() - interval '2 hours'
where not exists (
  select 1
  from public.contact_messages
  where email = 'dimas@example.com'
    and subject = 'Dashboard internal perusahaan'
);

insert into public.contact_messages (
  full_name,
  email,
  subject,
  message,
  service_interest,
  budget_range,
  status,
  created_at,
  updated_at
)
select
  'Nadia Karim',
  'nadia@example.com',
  'Redesign website UMKM',
  'Saya ingin redesign website UMKM agar tampil lebih modern, ringan, dan mudah dipakai pelanggan dari mobile.',
  'Website UMKM',
  'Rp 5 juta - Rp 7 juta',
  'new'::public.contact_message_status,
  now() - interval '5 days',
  now() - interval '5 days'
where not exists (
  select 1
  from public.contact_messages
  where email = 'nadia@example.com'
    and subject = 'Redesign website UMKM'
);

insert into public.contact_messages (
  full_name,
  email,
  subject,
  message,
  service_interest,
  budget_range,
  status,
  created_at,
  updated_at
)
select
  'Arif Maulana',
  'arif@example.com',
  'Landing page event kampus',
  'Kami butuh landing page untuk event kampus dengan CTA pendaftaran yang jelas, timeline acara, dan daftar pembicara.',
  'Landing Page Design',
  'Rp 6 juta - Rp 9 juta',
  'in_review'::public.contact_message_status,
  now() - interval '4 days',
  now() - interval '3 days'
where not exists (
  select 1
  from public.contact_messages
  where email = 'arif@example.com'
    and subject = 'Landing page event kampus'
);

insert into public.contact_messages (
  full_name,
  email,
  subject,
  message,
  service_interest,
  budget_range,
  status,
  created_at,
  updated_at
)
select
  'Maya Sari',
  'maya@example.com',
  'Website profil perusahaan jasa',
  'Kami ingin website profil perusahaan jasa yang menekankan kredibilitas, portofolio, dan alur kontak yang cepat.',
  'Company Profile Website',
  'Rp 10 juta - Rp 12 juta',
  'replied'::public.contact_message_status,
  now() - interval '3 days',
  now() - interval '1 day'
where not exists (
  select 1
  from public.contact_messages
  where email = 'maya@example.com'
    and subject = 'Website profil perusahaan jasa'
);

insert into public.contact_messages (
  full_name,
  email,
  subject,
  message,
  service_interest,
  budget_range,
  status,
  created_at,
  updated_at
)
select
  'Fajar Hidayat',
  'fajar@example.com',
  'Portal informasi desa',
  'Mohon bantu buat portal informasi desa yang bisa menampilkan berita, agenda, dan layanan publik dengan tampilan sederhana.',
  'Website Desa',
  'Rp 7 juta - Rp 9 juta',
  'closed'::public.contact_message_status,
  now() - interval '1 day',
  now() - interval '6 hours'
where not exists (
  select 1
  from public.contact_messages
  where email = 'fajar@example.com'
    and subject = 'Portal informasi desa'
);