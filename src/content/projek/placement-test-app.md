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

Awalnya khusus buat tes gaya IELTS, lalu aku ubah jadi lebih umum: admin tinggal nentuin bagian tes apa aja yang dipakai di tiap ujian. Calon siswa daftar, ngerjain tes, dan hasilnya langsung tercatat.

## Penjelasan gambar

### 1. Sampul
Dua layar utama aplikasinya ditumpuk. Yang belakang itu halaman soal: bagian "Pronunciation & Vocabulary", soal pilihan ganda dengan audio yang cuma bisa diputar 3 kali, plus timer di pojok kanan atas. Yang depan itu laporan hasil: skor dalam lingkaran (contohnya 92 dari 100), label kelas yang direkomendasikan, dan ringkasan penilaian. Nama dan email di layar itu data contoh.

### 2. Overview
Ringkasan masalahnya dalam satu kalimat: dulu tim sales nebak-nebak kelas mana yang cocok buat calon siswa. Solusinya tes penempatan yang ngasih level objektif ke tiap calon siswa, ditambah pengatur ujian biar admin bisa ubah tesnya tanpa ngoding. Di bawahnya ada kategori, peran, tahun, dan lima tahap prosesnya dari Empathize sampai Test.

### 3. Persona pengguna
Ada dua orang yang aku pikirin. Kartu biru itu calon siswa: dia gak mau bayar kelas yang terlalu gampang atau terlalu susah, gak mau progresnya hilang atau bingung sama timer, dan ngerjainnya lewat HP atau komputer lab. Kartu kuning itu sales: dia butuh skor yang bisa dipercaya, daftar calon siswa lengkap dengan levelnya, laporan PDF buat dikirim, dan kerjanya di panel admin plus WhatsApp.

### 4. Rumusan masalah
Kotak putih isinya tiga masalah: rekomendasi kelas cuma pakai feeling, bagian tes dikunci di kode, dan calon siswa kehilangan progres di tengah tes. Kotak gelap di kanan itu pertanyaan "How might we" yang jadi arah kerjanya: gimana caranya tiap calon siswa dapat level objektif dalam sekali duduk, dan admin bisa ubah susunan tes tanpa nyentuh kode. Catatan di atasnya ngingetin kalau versi pertama cuma bisa buat satu jenis tes.

### 5. Alur calon siswa
Baris atas itu urutan langkah calon siswa: buka link dari sales, daftar sambil isi profil belajar, ngerjain bagian-bagian tes yang ada waktunya, dapat skor 0 sampai 100 yang dipetakan ke 1 dari 5 level, terus laporan PDF dikirim lewat sales. Kotak kuning bergaris putus-putus itu jalur cadangan: kalau berhenti di tengah, tesnya bisa dilanjut pakai kode 6 karakter. Kotak biru di bawah isinya tiga keputusan penting: struktur Section, Topic, Question yang diatur admin, timer disimpan di server dengan jeda antar bagian, dan tiap sales punya link sendiri biar tiap calon siswa jelas siapa yang pegang.

### 6. Prototipe, sebelum dan sesudah
Baris paling atas bandingin versi lama yang nampilin semua soal di satu halaman panjang dengan versi baru yang satu soal per layar, ada timer, dan nomor soal yang bisa diklik buat lompat. Baris kedua nunjukin form daftar yang cuma tiga isian tanpa perlu bikin akun, dan halaman hasil yang ngasih skor, level, dan kelas yang cocok. Layar besar di bawahnya itu pengatur ujian buat admin: kolom kiri daftar section (Listening, Reading, Grammar & Structure), kolom tengah topik dan soal yang bisa disusun ulang, kolom kanan form edit soal dengan satu kunci jawaban benar. Paling bawah ada palet warna (biru, kuning, pink, gelap) dan pasangan font yang dipakai.

### 7. Audit beban dan keamanan
Targetnya 50 sampai 100 calon siswa ngerjain bareng di shared hosting, dan tiap perbaikan dikasih tes yang bakal gagal kalau perbaikannya dibatalin. Empat kartu itu hasilnya: 243 tes otomatis lolos (sebelumnya 150), batas tulis database naik 6 kali dari sekitar 35 ke sekitar 210 per detik, query buat menilai satu percobaan turun dari 86 ke 46, dan celah skor yang bisa tembus 440 ketutup jadi maksimal 100. Angka pink di kartu terakhir sengaja dibedain karena itu temuan keamanan, bukan soal kecepatan.

### 8. Penutup
Slide penutup dengan nama dan alamat situsku. Catatan kecil di atas negesin kalau nama dan email di semua layar itu data contoh, bukan data calon siswa beneran.
