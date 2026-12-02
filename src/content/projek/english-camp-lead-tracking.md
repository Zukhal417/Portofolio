---
title: English Camp Lead Tracking
description: Form konsultasi di situs English camp ini nyimpen data lalu error, jadi lead-nya gak pernah tercatat. Error-nya aku benerin, dan sekarang tiap kiriman dihitung sekali.
date: 2026-11-01
role: SEO & Analytics
kategori:
  - seo
tags:
  - GA4
  - Analytics
  - WordPress
cover: /images/case-study/english-camp-lead-tracking/01-cover.webp
caseStudy:
  - /images/case-study/english-camp-lead-tracking/01-cover.webp
  - /images/case-study/english-camp-lead-tracking/02-overview.webp
  - /images/case-study/english-camp-lead-tracking/03-define-problem.webp
  - /images/case-study/english-camp-lead-tracking/04-fix.webp
  - /images/case-study/english-camp-lead-tracking/05-setup.webp
  - /images/case-study/english-camp-lead-tracking/06-verify.webp
  - /images/case-study/english-camp-lead-tracking/07-learn.webp
  - /images/case-study/english-camp-lead-tracking/08-thanks.webp
---

Form konsultasi di situs English camp ini nyimpen data, terus malah nampilin error server. Pengunjung ngira form-nya gagal, jadi mereka ngirim ulang. Di GA4, event lead-nya gak pernah nyala.

Penyebabnya: situsnya gak bisa ngirim email notifikasi, dan kegagalan itu bikin form-nya crash setelah data tersimpan. Aku pasang pengaman biar email yang gagal gak ngerusak form lagi. Habis itu tiap kiriman dicatat jadi satu event, dihitung sekali walaupun kekirim dobel, dan gak bawa nama, nomor HP, atau email.

Perbaikannya tayang 26 November 2026. Sejak itu ada 7 form konsultasi yang tercatat. Sepanjang November juga ada 14 klik WhatsApp.

## Penjelasan gambar

### 1. Sampul
Grafik harian event form konsultasi di GA4, November 2026. Angkanya nol hampir sebulan penuh, lalu baru naik di akhir bulan.

### 2. Ringkasan
Periodenya November 2026, datanya dari GA4. Kerjanya empat tahap: Audit, Fix, Verify, Learn.

### 3. Masalah
Form-nya nyimpen data, lalu nampilin error server. Karena error itu, event lead gak pernah nyala. Pengunjung yang lihat error-nya ngirim form lagi. Akar masalahnya: situsnya gak bisa ngirim email notifikasi, dan itu yang bikin form-nya crash.

Targetnya: error-nya berhenti, dan tiap orang yang menghubungi dicatat persis satu lead, tanpa data pribadi.

### 4. Benerin form-nya, baru dihitung
Form-nya aku benerin dulu. Sekarang ada pengaman biar email yang gagal gak ngerusak form. Data tetap tersimpan, dan halamannya gak error lagi. Kode pelacakan lama aku kosongin biar gak ada yang kehitung dua kali.

Setelah itu, tiap kiriman ngirim satu event (form_konsultasi_ge). Kiriman dobel tetap dihitung sekali, dan gak ada nama, nomor HP, atau email yang masuk ke analytics.

### 5. Konversi di GA4
Daftar konversi di admin GA4 (nama stream-nya aku blur). Dari yang aktif, hitungan lead cuma pakai dua: form_konsultasi_ge dan wa_cta_ge.

### 6. Leads November 2026
Dua screenshot GA4, 1 sampai 30 November 2026. Yang pertama grafik harian form_konsultasi_ge. Angkanya nol sampai akhir bulan, lalu mulai naik setelah perbaikannya tayang 26 November. Totalnya 7 form.

Yang kedua tabel event bulan yang sama. Di situ ada 14 klik WhatsApp (wa_cta_ge) dan 7 form (form_konsultasi_ge).

### 7. Pelajaran
Angka nol di laporan bisa berarti pelacakannya rusak, bukan berarti gak ada yang datang. Form yang rusak harus dibenerin dulu, soalnya ngelacak form yang rusak gak ngehasilin apa-apa. Yang dihitung itu kiriman, bukan klik, dan kiriman dobel dihitung sekali.

Berikutnya: email notifikasi buat tim dibikin jalan lagi, dan angkanya mulai dibandingin bulan ke bulan dari Desember 2026.

### 8. Penutup
Semua angka di sini diambil dari screenshot GA4, dan nama situsnya aku sembunyikan. Event lead gak ngirim data pribadi apa pun.
