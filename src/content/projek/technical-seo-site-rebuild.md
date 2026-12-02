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

Semua URL situs kursus ini nyangkut di "needs improvement" Core Web Vitals. Dugaan awalnya CSS-nya kebanyakan. Ternyata salah.

Penyebab aslinya ada tiga. Gambar utama di atas halaman ikut di-lazy-load, jadi malah dimuat paling akhir. Ada gambar PNG raksasa tanpa versi yang lebih ringan. Stylesheet-nya juga terpecah ke banyak file. Tiga itu yang aku beresin duluan.

Setelah itu seluruh situs aku pindah ke tema yang lebih ringan pakai blok bawaan. Aku uji dulu di salinan staging privat, baru dipindah ke produksi. URL, form, dan popup tetap jalan, dan data terstruktur FAQ yang sempat hilang aku pasang lagi.

Hasilnya di Search Console: 168 URL good, 0 needs improvement, 0 poor, di mobile dan desktop.

## Penjelasan gambar

### 1. Sampul
Laporan Core Web Vitals mobile dari Search Console. Garis oranye itu URL yang "needs improvement", garis hijau itu URL yang "good". Oranye bertahan di sekitar 170 URL sampai pertengahan Oktober, lalu digantiin hijau.

### 2. Ringkasan
Periodenya September sampai November 2026. Kerjanya empat tahap: Audit, Fix, Rebuild, Verify.

### 3. Masalah
Dugaan awalnya CSS-nya kebanyakan, dan itu salah. Waktu audit, ketemu empat penyebab asli. Gambar utama di atas halaman ikut di-lazy-load, jadi dimuat paling akhir. Ada gambar PNG raksasa tanpa versi yang lebih ringan. Stylesheet terpecah ke banyak file. Blok page builder lama juga ngirim CSS yang gak dipakai.

Targetnya: situsnya cepat buat pengunjung asli di HP, dan tetap cepat setelah desain ulang.

### 4. Perbaiki dulu, baru bangun ulang
Perbaikan kecepatan tayang duluan. Setelah itu baru pindah ke tema yang lebih ringan. Situsnya dibangun ulang pakai blok bawaan dan diuji dulu di salinan staging privat. URL, form, dan popup dijaga tetap jalan, dan data terstruktur FAQ yang sempat hilang dipasang lagi.

Urutannya sengaja begitu. Kalau angkanya berubah, ketahuan perubahan itu datang dari langkah yang mana.

### 5. Core Web Vitals
Laporan Core Web Vitals di Search Console buat mobile dan desktop, 3 September sampai 30 November 2026. Merah itu poor, oranye needs improvement, hijau good.

Desktop pindah ke hijau sekitar 14 Oktober. Mobile sempat bolak-balik di pertengahan Oktober. Itu wajar, soalnya Google ngitung dari data pengunjung asli 28 hari terakhir, jadi angkanya goyang kalau lagi di batas. Dari akhir Oktober mobile stabil hijau, dan tetap hijau setelah tema diganti.

Angka per 30 November: 168 good, 0 needs improvement, 0 poor.

### 6. Penutup
Semua angka di sini diambil dari screenshot Search Console. Nama situsnya sengaja aku sembunyikan.
