---
title: Technical SEO & Site Rebuild
description: Semua URL situs kursus nyangkut di "needs improvement" Core Web Vitals. Sekarang 168 URL good di mobile dan desktop, dan tetap hijau setelah situsnya dibangun ulang.
date: 2026-09-01
role: SEO & WordPress
kategori:
  - seo
tags:
  - Technical SEO
  - Core Web Vitals
  - WordPress
cover: /images/case-study/technical-seo-site-rebuild/01-cover.webp
caseStudy:
  - /images/case-study/technical-seo-site-rebuild/01-cover.webp
  - /images/case-study/technical-seo-site-rebuild/02-overview.webp
  - /images/case-study/technical-seo-site-rebuild/03-define-problem.webp
  - /images/case-study/technical-seo-site-rebuild/04-fix-rebuild.webp
  - /images/case-study/technical-seo-site-rebuild/05-verify-cwv.webp
  - /images/case-study/technical-seo-site-rebuild/06-thanks.webp
---

Dugaan awal "CSS-nya kebanyakan" ternyata salah. Penyebab aslinya: gambar utama di atas halaman ikut di-lazy-load jadi dimuat paling akhir, ada gambar PNG raksasa tanpa versi yang lebih ringan, dan stylesheet terpecah ke banyak file. Itu yang aku beresin duluan.

Setelah itu seluruh situs aku pindah ke tema yang lebih ringan dengan blok bawaan. Diuji dulu di salinan staging privat, baru dipindah ke produksi. URL, form, dan popup tetap jalan, dan data terstruktur FAQ yang sempat hilang dipasang lagi. Hasilnya di Search Console: 0 URL poor, 0 need improvement, 168 good, di mobile dan desktop.

## Penjelasan gambar

### 1. Sampul
Judul projek dengan potongan laporan Core Web Vitals (mobile) dari Search Console. Garis oranye itu URL yang "needs improvement", garis hijau itu URL yang "good". Oranye bertahan di sekitar 170 URL sampai pertengahan Oktober, lalu digantiin hijau.

### 2. Ringkasan
Inti projek dalam satu kalimat, kategori, peran, periode (Sep – Nov 2026), dan sumber datanya. Empat tahapnya Audit, Fix, Rebuild, Verify.

### 3. Problem statement
Keterangan di kanan atas bilang dugaan awal "CSS-nya kebanyakan" ternyata salah. Kotak kiri isinya penyebab asli yang ketemu waktu audit: gambar utama di atas halaman ikut di-lazy-load jadi dimuat paling akhir, ada gambar PNG raksasa tanpa versi yang lebih ringan, stylesheet terpecah ke banyak file, dan blok page builder lama ngirim CSS yang gak dipakai. Kotak gelap itu target projeknya: cepat buat pengunjung asli di HP, dan tetap cepat setelah desain ulang.

### 4. Perbaiki dulu, baru bangun ulang
Kiri daftar perbaikan kecepatan yang tayang duluan. Kanan daftar pekerjaan pindah ke tema yang lebih ringan: dibangun ulang pakai blok bawaan, diuji dulu di salinan staging privat, URL/form/popup dijaga tetap jalan, dan data terstruktur FAQ yang sempat hilang dipasang lagi. Urutannya sengaja begitu biar kalau angka berubah, ketahuan dari langkah yang mana.

### 5. Core Web Vitals
Dua screenshot laporan Core Web Vitals Search Console, 3 Sep sampai 30 Nov 2026: kiri mobile, kanan desktop. Merah = poor, oranye = needs improvement, hijau = good. Desktop pindah ke hijau sekitar 14 Oktober. Mobile sempat bolak-balik di pertengahan Oktober (Google ngitung dari data pengunjung asli 28 hari terakhir, jadi wajar goyang di batas), lalu stabil hijau dari akhir Oktober dan tetap hijau setelah tema diganti. Tiga kartu di atas itu angka per 30 November: 168 good, 0 needs improvement, 0 poor.

### 6. Penutup
Catatan bahwa angkanya dari screenshot Search Console dan nama situsnya disembunyikan.
