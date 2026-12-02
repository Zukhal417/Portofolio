---
title: Course Site Lead Tracking
description: Bikin angka leads di situs kursus ini bisa dipercaya. Yang dihitung cuma form yang benar-benar terkirim dan klik ke chat.
date: 2026-09-01
role: SEO & Analytics
kategori:
  - seo
tags:
  - GA4
  - Analytics
  - WordPress
cover: /images/case-study/course-site-lead-tracking/01-cover.webp
caseStudy:
  - /images/case-study/course-site-lead-tracking/01-cover.webp
  - /images/case-study/course-site-lead-tracking/02-overview.webp
  - /images/case-study/course-site-lead-tracking/03-define-problem.webp
  - /images/case-study/course-site-lead-tracking/04-define.webp
  - /images/case-study/course-site-lead-tracking/05-setup.webp
  - /images/case-study/course-site-lead-tracking/06-verify.webp
  - /images/case-study/course-site-lead-tracking/07-learn.webp
  - /images/case-study/course-site-lead-tracking/08-thanks.webp
---

Di situs kursus ini, event lead kepicu tiap tombol kirim diklik. Termasuk waktu form-nya gagal validasi, dan termasuk klik berulang dari orang yang sama. Jadi angka leads naik tiap ada yang ngeklik, bukan tiap ada yang beneran nanya.

Aku tulis dulu definisinya: lead itu form yang beneran terkirim atau klik ke chat WhatsApp. Klik tombol lain bukan lead. Habis itu aku bikin konversi baru di GA4 yang cuma nyala setelah form terkirim, tanpa data pribadi. Event lama yang ngitung klik aku simpan buat pembanding.

Hasil November 2026: 8 form konsultasi, 9 pendaftaran event, dan 41 klik WhatsApp.

## Penjelasan gambar

### 1. Sampul
Potongan tabel event GA4 situs ini bulan November 2026. Tabel lengkapnya dibahas di gambar 6.

### 2. Ringkasan
Periodenya September sampai November 2026, datanya dari GA4. Kerjanya lima tahap: Audit, Define, Set up, Verify, Learn.

### 3. Masalah
Event lead kepicu tiap tombol kirim diklik. Event itu tetap nyala walaupun form-nya gagal validasi. Klik berulang dari orang yang sama juga ikut kehitung. Akibatnya, angka leads gak bisa dibandingin dari bulan ke bulan.

Targetnya: satu kali orang menghubungi dihitung satu lead, tanpa ngirim data pribadi ke analytics.

### 4. Yang dihitung sebagai lead
Ada tiga yang dihitung: form konsultasi yang terkirim (form_konsultasi_kb), form pendaftaran event yang terkirim (daftar_event_kb), dan klik ke chat WhatsApp (wa_click).

Yang gak dihitung: klik tombol lain di halaman, event lama generate_lead yang ngitung klik (cuma disimpan buat pembanding), dan event uji yang namanya diawali uji_.

### 5. Konversi di GA4
Daftar konversi di admin GA4. form_konsultasi_kb, daftar_event_kb, dan order_placed udah aktif (nama stream-nya aku blur). Yang bertulisan "No stream data detected" itu event lama atau bawaan yang gak kepakai.

Event yang baru cuma nyala setelah form beneran terkirim, dan gak bawa data pribadi.

### 6. Leads November 2026
Tabel event GA4, 1 sampai 30 November 2026. Ada 8 form konsultasi, 9 pendaftaran event, dan 41 klik WhatsApp.

generate_lead masih kelihatan di tabel, tapi itu event lama yang ngitung klik, jadi gak masuk hitungan. Event yang diawali uji_ itu event uji.

### 7. Pelajaran
Ada tiga yang aku catat. Event lead dipicu waktu form berhasil terkirim, bukan waktu tombol diklik. Definisi lead ditulis dulu sebelum ngutak-atik tag. Event lama disimpan sebentar buat pembanding.

Berikutnya: nyatat dari halaman mana lead datang, dan bandingin angka bulan ke bulan mulai November 2026.

### 8. Penutup
Semua angka di sini diambil dari screenshot GA4, dan nama situsnya aku sembunyikan. Event lead gak ngirim data pribadi apa pun.
