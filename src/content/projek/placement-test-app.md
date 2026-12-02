---
title: Placement Test App
description: Tes penempatan level bahasa Inggris buat calon siswa. Admin bisa atur sendiri bagian tesnya tanpa ubah kode.
date: 2026-07-08
role: Fullstack
kategori:
  - aplikasi
tags:
  - Laravel
  - PHP
  - MySQL
order: 8
cover: /images/case-study/placement-test-app/01-cover.webp
caseStudy:
  - /images/case-study/placement-test-app/01-cover.webp
  - /images/case-study/placement-test-app/02-overview.webp
  - /images/case-study/placement-test-app/03-empathize-persona.webp
  - /images/case-study/placement-test-app/04-define-problem.webp
  - /images/case-study/placement-test-app/05-ideate-flow.webp
  - /images/case-study/placement-test-app/06-prototype.webp
  - /images/case-study/placement-test-app/07-test-audit.webp
  - /images/case-study/placement-test-app/08-thanks.webp
---

Awalnya aplikasi ini khusus buat tes gaya IELTS. Lalu aku ubah jadi lebih umum, jadi admin tinggal nentuin bagian tes apa aja yang dipakai di tiap ujian.

Calon siswa daftar, ngerjain tes, dan hasilnya langsung tercatat. Nama dan email di gambar itu data contoh.

## Penjelasan gambar

### 1. Sampul
Dua layar utama aplikasinya. Yang pertama halaman soal dari bagian "Pronunciation & Vocabulary": soal pilihan ganda dengan audio yang cuma bisa diputar 3 kali, plus timer. Yang kedua laporan hasil: skor (contohnya 92 dari 100), kelas yang direkomendasikan, dan ringkasan penilaian.

### 2. Ringkasan
Dulu tim sales nebak-nebak kelas mana yang cocok buat calon siswa. Solusinya tes penempatan yang ngasih level objektif ke tiap calon siswa. Ada juga pengatur ujian, jadi admin bisa ubah tesnya tanpa ngoding. Kerjanya lima tahap, dari Empathize sampai Test.

### 3. Persona
Ada dua orang yang aku pikirin. Calon siswa gak mau bayar kelas yang terlalu gampang atau terlalu susah. Dia juga gak mau progresnya hilang atau bingung sama timer. Tesnya dikerjain lewat HP atau komputer lab.

Sales butuh skor yang bisa dipercaya, daftar calon siswa lengkap dengan levelnya, dan laporan PDF buat dikirim. Kerjanya di panel admin dan WhatsApp.

### 4. Masalah
Ada tiga masalah. Rekomendasi kelas cuma pakai feeling. Bagian tes dikunci di kode, dan versi pertamanya cuma bisa buat satu jenis tes. Calon siswa juga bisa kehilangan progres di tengah tes.

Pertanyaannya: gimana caranya tiap calon siswa dapat level objektif dalam sekali duduk, dan admin bisa ubah susunan tes tanpa nyentuh kode?

### 5. Alur calon siswa
Calon siswa buka link dari sales, daftar sambil isi profil belajar, lalu ngerjain bagian-bagian tes yang ada batas waktunya. Skornya 0 sampai 100, dipetakan ke salah satu dari 5 level. Laporan PDF-nya dikirim lewat sales. Kalau berhenti di tengah, tesnya bisa dilanjut pakai kode 6 karakter.

Ada tiga keputusan penting. Susunan tes pakai struktur Section, Topic, Question yang diatur admin. Timer disimpan di server, dengan jeda antar bagian. Tiap sales punya link sendiri, jadi jelas siapa yang pegang tiap calon siswa.

### 6. Sebelum dan sesudah
Versi lama nampilin semua soal di satu halaman panjang. Versi baru cuma satu soal per layar, ada timer, dan nomor soal bisa diklik buat lompat.

Form daftarnya cuma tiga isian dan gak perlu bikin akun. Halaman hasil ngasih skor, level, dan kelas yang cocok.

Admin punya pengatur ujian sendiri. Isinya daftar section (Listening, Reading, Grammar & Structure), topik dan soal yang bisa disusun ulang, dan form edit soal dengan satu kunci jawaban benar. Warnanya biru, kuning, pink, dan gelap, plus pasangan font yang dipakai.

### 7. Audit beban dan keamanan
Targetnya 50 sampai 100 calon siswa bisa ngerjain bareng di shared hosting. Tiap perbaikan dikasih tes yang bakal gagal kalau perbaikannya dibatalin.

Hasilnya, 243 tes otomatis lolos (sebelumnya 150). Batas tulis database naik 6 kali, dari sekitar 35 jadi sekitar 210 per detik. Query buat menilai satu percobaan turun dari 86 jadi 46.

Ada juga celah yang bikin skor bisa tembus 440. Celah itu udah ketutup, jadi skor maksimal tetap 100. Yang ini temuan keamanan, bukan soal kecepatan.

### 8. Penutup
Slide penutup dengan nama dan alamat situsku. Nama dan email di semua layar itu data contoh, bukan data calon siswa beneran.
