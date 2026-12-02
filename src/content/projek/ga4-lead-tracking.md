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

Di situs A, event lead kepicu tiap tombol kirim diklik, termasuk waktu form-nya gagal validasi. Di situs B, form-nya sempat nyimpen data lalu malah error server, jadi lead gak tercatat dan orang ngirim ulang berkali-kali.

Aku samain definisinya: lead = form yang beneran terkirim atau klik ke chat, klik tombol lain bukan lead. Situs A dapat key event baru yang cuma nyala setelah form terkirim. Di situs B error servernya dibetulin dan tiap kiriman dicatat sekali, tanpa data pribadi. November 2026: situs A 8 form konsultasi, 9 pendaftaran event, dan 41 klik WhatsApp; situs B 7 form (sejak perbaikan 26 Nov) dan 14 klik WhatsApp.

## Penjelasan gambar

### 1. Sampul
Judul projek dengan potongan tabel event GA4 situs A bulan November 2026. Tabel yang sama dibahas lengkap di gambar 5.

### 2. Ringkasan
Inti projek dalam satu kalimat, kategori, peran, periode (Sep – Nov 2026), dan sumber data (GA4). Empat tahapnya Audit, Define, Rebuild, Verify.

### 3. Problem statement
Kotak kiri isinya tiga masalah: di situs A event lead kepicu tiap tombol kirim diklik walau form-nya gagal, di situs B form-nya nyimpen data lalu error server jadi lead gak tercatat dan orang ngirim ulang, dan akibatnya angka leads gak bisa dibandingin dari bulan ke bulan. Kotak gelap itu targetnya: satu enquiry dihitung satu lead di dua situs, tanpa ngirim data pribadi ke analytics.

### 4. Satu definisi buat dua situs
Keterangan di kanan atas itu definisinya: lead = form yang beneran terkirim atau klik ke chat, klik tombol lain bukan lead. Dua kotak di bawahnya isinya apa yang aku ubah di situs A dan situs B. Screenshot paling bawah itu daftar key events situs A di admin GA4: form_konsultasi_kb, daftar_event_kb, dan order_placed aktif (ada ikon stream, nama stream-nya aku blur), sedangkan yang bertulisan "No stream data detected" itu event lama atau bawaan yang gak kepakai.

### 5. Leads November 2026
Dua tabel event GA4 periode 1 sampai 30 November 2026: kiri situs A, kanan situs B. Kartu atas cuma ngambil event yang dihitung sebagai lead: situs A 8 form konsultasi (form_konsultasi_kb), 9 pendaftaran event (daftar_event_kb), 41 klik WhatsApp (wa_click); situs B 7 form (form_konsultasi_ge) dan 14 klik WhatsApp (wa_cta_ge). Di tabel situs A masih ada generate_lead, event lama berbasis klik yang disimpan cuma buat pembanding, dan event berawalan uji_ itu event uji. Event form situs B baru ada sejak perbaikannya tayang 26 November.

### 6. Penutup
Catatan bahwa angkanya dari screenshot GA4, nama situs disembunyikan, dan gak ada data pribadi yang ikut dikirim di event lead.
