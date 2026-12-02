---
title: GA4 Lead Tracking
description: Bikin angka leads di dua situs kursus bisa dipercaya. Yang dihitung cuma form yang benar-benar terkirim dan klik ke chat.
date: 2026-09-01
role: SEO & Analytics
kategori:
  - seo
tags:
  - GA4
  - Analytics
  - WordPress
cover: /images/case-study/ga4-lead-tracking/01-cover.webp
caseStudy:
  - /images/case-study/ga4-lead-tracking/01-cover.webp
  - /images/case-study/ga4-lead-tracking/02-overview.webp
  - /images/case-study/ga4-lead-tracking/03-define-problem.webp
  - /images/case-study/ga4-lead-tracking/04-rebuild.webp
  - /images/case-study/ga4-lead-tracking/05-verify.webp
  - /images/case-study/ga4-lead-tracking/06-thanks.webp
---

Angka leads di dua situs kursus ini gak bisa dipercaya, dan penyebabnya beda di tiap situs. Di situs A, event lead kepicu tiap tombol kirim diklik, termasuk waktu form-nya gagal validasi. Di situs B, form-nya sempat nyimpen data lalu error server. Lead-nya gak tercatat, dan orang jadi ngirim ulang berkali-kali.

Jadi aku bikin satu definisi buat dua situs: lead itu form yang beneran terkirim atau klik ke chat. Klik tombol lain bukan lead. Situs A dapat konversi baru yang cuma nyala setelah form terkirim. Di situs B, error servernya aku benerin dan tiap kiriman sekarang dicatat sekali, tanpa data pribadi.

Hasil November 2026: situs A dapat 8 form konsultasi, 9 pendaftaran event, dan 41 klik WhatsApp. Situs B dapat 7 form (sejak perbaikan 26 November) dan 14 klik WhatsApp.

## Penjelasan gambar

### 1. Sampul
Potongan tabel event GA4 situs A bulan November 2026. Tabel lengkapnya dibahas di gambar 5.

### 2. Ringkasan
Periodenya September sampai November 2026, datanya dari GA4. Kerjanya empat tahap: Audit, Define, Rebuild, Verify.

### 3. Masalah
Ada tiga masalah. Di situs A, event lead kepicu tiap tombol kirim diklik walaupun form-nya gagal. Di situs B, form-nya nyimpen data lalu error server, jadi lead gak tercatat dan orang ngirim ulang. Akibatnya, angka leads gak bisa dibandingin dari bulan ke bulan.

Targetnya: satu kali orang menghubungi dihitung satu lead di dua situs, tanpa ngirim data pribadi ke analytics.

### 4. Satu definisi buat dua situs
Definisinya: lead itu form yang beneran terkirim atau klik ke chat. Klik tombol lain bukan lead. Gambar ini juga nunjukin apa aja yang aku ubah di situs A dan situs B.

Screenshot-nya diambil dari daftar konversi situs A di admin GA4. form_konsultasi_kb, daftar_event_kb, dan order_placed udah aktif (nama stream-nya aku blur). Yang bertulisan "No stream data detected" itu event lama atau bawaan yang gak kepakai.

### 5. Leads November 2026
Tabel event GA4 situs A dan situs B, 1 sampai 30 November 2026. Yang dihitung sebagai lead cuma event form dan klik WhatsApp.

Situs A dapat 8 form konsultasi (form_konsultasi_kb), 9 pendaftaran event (daftar_event_kb), dan 41 klik WhatsApp (wa_click). Situs B dapat 7 form (form_konsultasi_ge) dan 14 klik WhatsApp (wa_cta_ge). Event form situs B baru ada sejak perbaikannya tayang 26 November.

Di tabel situs A masih ada generate_lead. Itu event lama yang ngitung klik, dan sengaja aku simpan buat pembanding. Event yang namanya diawali uji_ itu event uji.

### 6. Penutup
Semua angka di sini diambil dari screenshot GA4, dan nama situsnya aku sembunyikan. Event lead gak ngirim data pribadi apa pun.
