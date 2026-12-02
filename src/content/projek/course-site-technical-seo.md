---
title: Course Site Technical SEO
description: Semua URL situs kursus ini nyangkut di "needs improvement" Core Web Vitals. Sekarang 168 URL good di mobile dan desktop, dan tetap hijau setelah situsnya dibangun ulang.
date: 2026-09-01
role: SEO & WordPress
kategori:
  - seo
tags:
  - Technical SEO
  - Core Web Vitals
  - WordPress
cover: /images/case-study/course-site-technical-seo/01-cover.webp
caseStudy:
  - /images/case-study/course-site-technical-seo/01-cover.webp
  - /images/case-study/course-site-technical-seo/02-overview.webp
  - /images/case-study/course-site-technical-seo/03-define-problem.webp
  - /images/case-study/course-site-technical-seo/04-fix-speed.webp
  - /images/case-study/course-site-technical-seo/05-rebuild.webp
  - /images/case-study/course-site-technical-seo/06-verify-cwv.webp
  - /images/case-study/course-site-technical-seo/07-learn.webp
  - /images/case-study/course-site-technical-seo/08-thanks.webp
---

Semua URL situs kursus ini nyangkut di "needs improvement" Core Web Vitals. Dugaan awalnya CSS-nya kebanyakan. Ternyata salah.

Penyebab aslinya ada tiga. Gambar utama di atas halaman ikut di-lazy-load, jadi malah dimuat paling akhir. Ada gambar PNG raksasa tanpa versi yang lebih ringan. Stylesheet-nya juga terpecah ke banyak file. Tiga itu yang aku beresin duluan.

Setelah itu seluruh situs aku pindah ke tema yang lebih ringan pakai blok bawaan. Aku uji dulu di salinan staging privat, baru dipindah ke produksi. URL, form, dan popup tetap jalan, dan data terstruktur FAQ yang sempat hilang aku pasang lagi.

Hasilnya di Search Console: 168 URL good, 0 needs improvement, 0 poor, di mobile dan desktop.

## Penjelasan gambar

### 1. Sampul
Laporan Core Web Vitals mobile dari Search Console. Sampai pertengahan Oktober, sekitar 170 URL masih "needs improvement". Setelah itu semuanya pindah ke "good".

### 2. Ringkasan
Periodenya September sampai November 2026, datanya dari Search Console. Kerjanya lima tahap: Audit, Fix, Rebuild, Verify, Learn.

### 3. Masalah
Dugaan awalnya CSS-nya kebanyakan, dan itu salah. Waktu audit, ketemu empat penyebab asli. Gambar utama di atas halaman ikut di-lazy-load, jadi dimuat paling akhir. Ada gambar PNG raksasa tanpa versi yang lebih ringan. Stylesheet terpecah ke banyak file. Blok page builder lama juga ngirim CSS yang gak dipakai.

Targetnya: situsnya cepat buat pengunjung asli di HP, dan tetap cepat setelah desain ulang.

### 4. Perbaikan kecepatan dulu
Tiga perbaikan ini tayang sebelum desain ulang, biar efeknya kebaca sendiri. Gambar pertama gak di-lazy-load lagi. Gambar dikasih versi WebP, dan browser lama tetap dapat file aslinya. Stylesheet digabung jadi beberapa file aja.

Habis tiap perubahan, halaman pentingnya aku cek satu-satu biar gak ada yang rusak. Setelah itu tinggal nunggu data pengunjung asli masuk ke Search Console.

### 5. Bangun ulang, URL tetap
Situsnya aku pindah ke tema yang lebih ringan pakai blok bawaan. Semuanya diuji dulu di salinan staging privat, baru dipindah ke produksi.

Setelah pindah, semua URL lama tetap kebuka, form tetap nyimpen tiap data yang masuk, dan data terstruktur FAQ yang sempat hilang aku pasang lagi.

### 6. Core Web Vitals
Laporan Core Web Vitals di Search Console buat mobile dan desktop, 3 September sampai 30 November 2026.

Desktop pindah ke good sekitar 14 Oktober. Mobile sempat bolak-balik di pertengahan Oktober. Itu wajar, soalnya Google ngitung dari data pengunjung asli 28 hari terakhir, jadi angkanya goyang kalau lagi di batas. Dari akhir Oktober mobile stabil di good, dan tetap good setelah tema diganti.

Angka per 30 November: 168 good, 0 needs improvement, 0 poor.

### 7. Pelajaran
Ada tiga yang aku catat buat situs berikutnya. Cari penyebab aslinya dulu sebelum benerin yang kelihatan jelas. Perbaikan kecepatan tayang sebelum desain ulang, biar tiap perubahan bisa diukur. Core Web Vitals ngitung dari 28 hari kunjungan asli, jadi hasilnya baru kelihatan belakangan.

Yang masih aku pantau: gambar baru tetap ringan, dan laporannya dicek lagi tiap ada tambahan konten besar.

### 8. Penutup
Semua angka di sini diambil dari screenshot Search Console. Nama situsnya sengaja aku sembunyikan.
