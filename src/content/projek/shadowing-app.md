---
title: Shadowing App
description: Latihan intonasi bahasa Inggris dari video YouTube. Tirukan potongan video, rekam suaramu, lalu bandingkan dengan native speaker.
date: 2026-07-02
role: Product, Frontend & Backend
kategori:
  - aplikasi
tags:
  - React
  - Tailwind
  - Express
  - MySQL
  - Speech-to-text
featured: true
order: 4
cover: /images/case-study/shadowing-app/01-cover.webp
caseStudy:
  - /images/case-study/shadowing-app/01-cover.webp
  - /images/case-study/shadowing-app/02-overview.webp
  - /images/case-study/shadowing-app/03-empathize-persona.webp
  - /images/case-study/shadowing-app/04-define-problem.webp
  - /images/case-study/shadowing-app/05-ideate-practice-loop.webp
  - /images/case-study/shadowing-app/06-prototype-before-after.webp
  - /images/case-study/shadowing-app/07-test-usability.webp
  - /images/case-study/shadowing-app/08-outcome-thanks.webp
---

Awalnya ini aplikasi belajar bahasa Inggris dari video YouTube. Tempel link video, lalu belajar pelafalan, kosakata, tata bahasa, dan reading langsung dari transkripnya. Ada kuis dan catatan progresnya juga.

Ternyata fitur yang paling sering dipakai itu shadowing. Jadi fitur itu aku pisah dan aku bikin lebih sederhana buat pemula. Caranya: pilih video dari katalog, tonton potongan pendeknya, tirukan intonasinya sambil direkam, lalu bandingin gelombang suaramu sama suara native. Di akhir ada skor dan masukan singkat.

## Penjelasan gambar

### 1. Sampul
Tiga layar dari versi baru. Beranda punya kartu "Lanjutkan" ke kelas terakhir, ulasan harian, dan target mingguan. Di layar latihan ada potongan video dan kalimat "I'll get the bill.", tiap katanya bisa diketuk buat lihat arti. Skor terbaiknya 64, kurang 6 poin ke 70, dan ada tombol besar "Tahan utk Rekam".

Katalog kelasnya dikelompokin per tema, ditemenin maskot katak. Nama pengguna di layar cuma data contoh.

### 2. Ringkasan
Banyak pelajar bisa baca bahasa Inggris, tapi langsung kaku pas harus ngomong. Jadi aku ambil fitur yang paling sering dipakai di aplikasi belajar yang lebih besar, yaitu shadowing, lalu aku bangun ulang jadi aplikasi sederhana buat pemula. Bentuknya web app buat HP. Gambar berikutnya ngikutin lima tahap kerja. Aplikasi besarnya aku bahas di projek terpisah, Learn English from YouTube.

### 3. Persona
Persona pertama pelajar pemula yang pemalu. Dia bisa baca kalimatnya, tapi gak tahu bunyinya kayak gimana. Dia pengen kedengeran natural, latihan sendiri tanpa tekanan, dan tahu kalau dia makin bagus. Yang bikin dia kesel: audio buku yang kaku, aplikasi yang cuma bilang benar atau salah, dan video asli yang kepanjangan.

Persona kedua tutor yang ngajar kelompok kecil pakai laptop dan proyektor. Dia pengen seluruh kelas ikut ngomong, bisa mulai sesi pakai kode, lihat siapa yang udah latihan, dan gak perlu motong klip video manual.

### 4. Masalah
Ada tiga masalah. Audio buku gak kedengeran kayak orang beneran. Masukan cuma sampai benar atau salah. Videonya kepanjangan buat ditirukan. Intinya, materi bahasa Inggris di YouTube banyak, tapi gak ada yang dipotong seukuran yang bisa ditiru.

Pertanyaan yang aku pegang: gimana biar pemula bisa niruin bahasa Inggris asli satu kalimat sekali latihan, dan tahu persis seberapa dekat hasilnya?

### 5. Siklus latihan
Ide utamanya tiga. Klip pendek dipotong dari video asli. Pengguna tahan tombol buat rekam, lalu dua gelombang suara dibandingin. Skor per kata ditandai pakai tiga warna sederhana.

Urutan latihannya: pilih kelas, tonton klip pendek, tahan buat rekam, bandingin gelombang, lalu cek skornya. Kalau 70 atau lebih, lanjut ke klip berikutnya. Kalau belum, coba lagi. Di akhir dapat nilai plus XP.

### 6. Sebelum dan sesudah
Aplikasi lamanya udah jalan. Berandanya punya empat kotak statistik yang sama besar dan kolom buat kode sesi live dari tutor. Ada juga layar latihan dengan video dan gelombang suara native, plus daftar bab.

Desain barunya pakai fitur yang sama, tapi mana yang penting lebih jelas. Beranda cuma punya satu kartu "lanjutkan". Kalimat dan artinya tetap kelihatan selama latihan. Halaman kelas nunjukin skor tiap kata pakai warna.

Warna utamanya ungu dengan latar lavender. Warna skornya hijau buat 70 ke atas, kuning buat 40 ke atas, dan merah di bawah 40, dipakai buat nilai S/A/B/C.

### 7. Uji coba
Aplikasinya dites di HP Android beneran, lalu direview dari lima sudut pandang: ahli UX, QA, dan tiga tipe pelajar. Temuannya empat, tiga di antaranya kritis. Video kepotong lewat tepi layar di HP. Tombol tahan-buat-rekam gak punya tanda visual. Teks di atas video susah dibaca.

Satu temuan lagi tingkatnya sedang: gak ada tanda apa-apa selama suara lagi dinilai. Semua temuan ini langsung masuk ke desain baru di gambar sebelumnya.

### 8. Isi aplikasi dan penutup
Video asli dipotong jadi kalimat yang bisa dilatih. Dari 166 video, hasilnya 9.744 kalimat. Yang udah siap dipakai latihan 6.207 kalimat, sisanya belum. Ada juga 34 pelajaran frasa pemula dengan 326 klip.

Penutupnya slide dengan nama dan alamat situsku.
