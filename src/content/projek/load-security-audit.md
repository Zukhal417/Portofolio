---
title: Load & Security Audit
description: Nyiapin aplikasi tes penempatan biar kuat dipakai 50 sampai 100 calon siswa sekaligus di shared hosting. Tiap perbaikan dijaga tes otomatis.
date: 2026-07-08
role: Backend
kategori:
  - aplikasi
tags:
  - Laravel
  - MySQL
  - Testing
order: 9
cover: /images/case-study/load-security-audit/01-cover.webp
caseStudy:
  - /images/case-study/load-security-audit/01-cover.webp
  - /images/case-study/load-security-audit/02-overview.webp
  - /images/case-study/load-security-audit/03-define-problem.webp
  - /images/case-study/load-security-audit/04-results.webp
  - /images/case-study/load-security-audit/05-thanks.webp
---

Aplikasi tes penempatan ini jalan di shared hosting. Targetnya 50 sampai 100 calon siswa bisa ngerjain tes bareng tanpa macet.

Jadi aku audit beban dan keamanannya. Aturannya satu: tiap perbaikan harus punya tes otomatis yang bakal gagal kalau perbaikannya dibatalin. Hasilnya, batas tulis database naik 6 kali, query buat menilai satu percobaan hampir separuhnya, dan ada celah skor yang ketutup.

Ini lanjutan dari projek Placement Test App. Nama dan email di gambar itu data contoh.

## Penjelasan gambar

### 1. Sampul
Dua layar dari aplikasi tesnya: halaman soal dan halaman hasil. Yang diaudit aplikasi ini juga.

### 2. Ringkasan
Kategorinya Performance & Security, peranku Backend, tahun 2026. Kerjanya dua tahap: Define, lalu Test.

### 3. Masalah
Ada tiga masalah. Batas tulis database cuma sekitar 35 per detik. Buat menilai satu percobaan butuh 86 query. Ada juga celah yang bikin skor bisa tembus 440, padahal maksimalnya 100.

Pertanyaannya: gimana caranya 50 sampai 100 calon siswa bisa tes bareng di shared hosting, dan perbaikannya gak rusak lagi di kemudian hari?

### 4. Hasil
243 tes otomatis lolos, sebelumnya 150. Batas tulis database naik 6 kali, dari sekitar 35 jadi sekitar 210 per detik. Query buat menilai satu percobaan turun dari 86 jadi 46.

Celah skor 440 udah ketutup, jadi skor maksimal tetap 100. Yang ini temuan keamanan, bukan soal kecepatan.

### 5. Penutup
Slide penutup dengan nama dan alamat situsku.
