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

Awalnya ini aplikasi belajar bahasa Inggris dari video YouTube: tempel link video, lalu belajar pelafalan, kosakata, tata bahasa, dan reading langsung dari transkripnya, lengkap dengan kuis dan catatan progres.

Fitur yang paling sering dipakai ternyata shadowing, jadi fitur itu aku pisah dan sederhanakan buat pemula. Alurnya: pilih video dari katalog, tonton potongan singkat, tirukan intonasinya sambil direkam, lalu bandingkan gelombang suaramu dengan suara native. Di akhir ada skor dan masukan singkat.

## Penjelasan gambar

### 1. Sampul
Tiga layar HP dari versi baru. Kiri itu beranda dengan kartu "Lanjutkan" ke kelas terakhir, ulasan harian, dan target mingguan. Tengah itu layar latihan: potongan video, kalimat "I'll get the bill." yang tiap katanya bisa diketuk buat lihat arti, skor terbaik suaramu (64, kurang 6 poin ke 70), dan tombol besar "Tahan utk Rekam". Kanan itu katalog kelas per tema dengan maskot katak, dan nama pengguna di layar itu data contoh.

### 2. Overview
Masalahnya: banyak pelajar bisa baca bahasa Inggris tapi langsung kaku pas harus ngomong. Jadi aku ambil fitur yang paling sering dipakai di aplikasi belajar yang lebih besar, yaitu shadowing, terus aku bangun ulang jadi aplikasi sederhana buat pemula. Di bawahnya ada kategori (mobile web app), peran, tahun, dan lima tahap prosesnya.

### 3. Persona pengguna
Kartu ungu itu pelajar pemula yang pemalu: dia bisa baca kalimatnya tapi gak tahu bunyinya kayak gimana. Dia pengin kedengeran natural, latihan sendiri tanpa tekanan, dan tahu kalau dia makin bagus, sementara yang bikin kesel itu audio buku yang kaku, aplikasi yang cuma bilang benar atau salah, dan video asli yang kepanjangan. Kartu kuning itu tutor yang ngajar kelompok kecil pakai laptop dan proyektor: dia mau seluruh kelas ikut ngomong, bisa mulai sesi pakai kode, lihat siapa yang udah latihan, dan gak perlu motong klip video manual.

### 4. Rumusan masalah
Kotak putih isinya tiga masalah: audio buku gak kedengeran kayak orang beneran, masukan berhenti di benar atau salah, dan videonya terlalu panjang buat ditirukan. Kotak gelap itu pertanyaan "How might we" yang jadi arah desainnya: biarin pemula niruin bahasa Inggris asli satu kalimat sekali latihan, dan tunjukin persis seberapa dekat hasilnya. Catatan di atas ngerangkum intinya: materi bahasa Inggris di YouTube banyak, tapi gak ada yang dipotong seukuran yang bisa ditiru.

### 5. Siklus latihan
Kotak ungu isinya tiga ide utama: klip pendek dipotong dari video asli, tahan tombol buat rekam lalu bandingin dua gelombang suara, dan skor per kata pakai tiga warna sederhana. Baris di bawahnya urutan latihannya: pilih kelas, tonton klip pendek, tahan buat rekam, bandingin gelombang, terus dicek apakah skornya 70 atau lebih. Kotak kuning bergaris putus-putus itu titik keputusannya: kalau lolos lanjut ke klip berikutnya, kalau belum coba lagi, dan di akhir dapat nilai plus XP.

### 6. Prototipe, sebelum dan sesudah
Panel abu-abu di atas itu aplikasi lama yang udah jalan: beranda dengan empat kotak statistik yang sama besar dan kolom kode sesi live dari tutor, layar latihan dengan video dan gelombang suara native, dan daftar bab. Panel ungu di bawahnya hasil redesain dengan fitur yang sama tapi hirarkinya lebih jelas: beranda cuma punya satu kartu "lanjutkan", kalimat dan artinya tetap kelihatan di layar latihan, dan halaman kelas nampilin skor tiap kata dengan warna. Paling bawah ada warna utama ungu, latar lavender, warna skor (hijau di 70 ke atas, kuning di 40 ke atas, merah di bawah 40) buat nilai S/A/B/C, dan font yang dipakai.

### 7. Review usability
Aplikasinya dites di HP Android beneran, lalu direview dari lima sudut pandang: ahli UX, QA, dan tiga tipe pelajar. Empat kartu itu temuannya, tiga ditandai merah "Critical": video kepotong lewat tepi layar di HP, tombol tahan-buat-rekam gak punya tanda visual, dan teks di atas video susah dibaca. Satu lagi kuning "Medium": gak ada tanda apa-apa selama suara lagi dinilai. Semua temuan ini langsung masuk ke redesain di gambar sebelumnya.

### 8. Isi aplikasi dan penutup
Bagian atas nunjukin isi katalog dari proses yang motong video asli jadi kalimat yang bisa dilatih: 166 video, 9.744 kalimat hasil potongan, 6.207 di antaranya siap dipakai latihan, dan 34 pelajaran frasa pemula dengan 326 klip. Selisih antara 9.744 dan 6.207 itu kalimat yang belum siap dipakai. Bagian bawah itu slide penutup dengan nama dan alamat situsku.
