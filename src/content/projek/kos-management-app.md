---
title: Kos Management App
description: Aplikasi kelola kos untuk 4 gedung dan 42 kamar. Cek kamar kosong, tagihan, dan pembayaran langsung dari HP.
date: 2026-09-18
role: UI Design & Fullstack
kategori:
  - aplikasi
  - design
tags:
  - UI Design
  - Cloudflare Workers
  - D1
cover: /images/projek/kos-management-app-1.jpg
gallery:
  - /images/projek/kos-management-app-2.jpg
  - /images/projek/kos-management-app-3.jpg
featured: true
order: 1
caseStudy:
  - /images/case-study/kos-management-app/01-cover.webp
  - /images/case-study/kos-management-app/02-overview.webp
  - /images/case-study/kos-management-app/03-empathize-persona.webp
  - /images/case-study/kos-management-app/04-define-problem.webp
  - /images/case-study/kos-management-app/05-ideate-principles.webp
  - /images/case-study/kos-management-app/06-ideate-ia-flow.webp
  - /images/case-study/kos-management-app/07-prototype-type-colors.webp
  - /images/case-study/kos-management-app/08-prototype-components.webp
  - /images/case-study/kos-management-app/09-prototype-screens.webp
  - /images/case-study/kos-management-app/10-test-criteria.webp
  - /images/case-study/kos-management-app/11-outcome-thanks.webp
---

Dibuat buat pemilik kos yang sebelumnya nyatat semua di buku. Halaman awalnya langsung nunjukin uang masuk bulan ini, kamar terisi, dan siapa aja yang belum bayar.

Desainnya aku bikin dulu, lalu dibangun jadi aplikasi web yang ringan buat HP. Data di gambar adalah data contoh.

## Penjelasan gambar

### 1. Sampul
Tiga layar utama: daftar kamar, ringkasan kos, dan form catat bayar. Ringkasan kos ini halaman pertama yang dibuka pemilik. Isinya uang masuk bulan ini, kamar terisi, tagihan yang belum lunas, dan siapa aja yang perlu ditagih.

### 2. Ringkasan
Aplikasi ini cuma perlu jawab dua pertanyaan: siapa yang belum bayar, dan berapa uang masuk bulan ini. Dua-duanya harus kejawab dalam hitungan detik. Desain sama kodenya aku pegang sendiri. Gambar-gambar berikutnya ngikutin urutan kerjanya, dari Empathize sampai Test.

### 3. Persona
Penggunanya cuma dua orang. Pemilik kos pengen buka HP dan langsung tahu siapa yang telat bayar dan berapa untung bulan ini, tanpa bayar langganan aplikasi.

Yang pegang aplikasinya tiap hari justru ibunya. Dia takut salah pencet, susah baca huruf kecil, dan gampang bingung kalau menunya banyak. Jadi semua keputusan desain aku ukur dari kebutuhan ibunya.

### 4. Masalah
Siapa yang udah bayar dicek dari ingatan. Untung dihitung manual di kertas. Siklus sewanya juga campur: ada yang 2 mingguan, ada yang bulanan. Aplikasi kos yang ada di pasaran cuma ngurus sewa bulanan, jadi gak bisa dipakai.

### 5. Ide dan aturan desain
Ada tiga ide utama. Daftar penghuni yang telat bayar langsung muncul di halaman awal, laporan uang bulanan ngitung sendiri, dan jatuh tempo tiap penghuni ngikutin tanggal mulai sewanya.

Aturan desainnya dibikin buat ibu. Kontras teks minimal 7:1, area sentuh minimal 44px, dan warna selalu ditemani tulisan, misalnya "Telat 5 hari". Nominal ditulis lengkap (Rp 1.250.000, bukan 1,25 jt). Gak ada menu di bawah layar biar gak kepencet. Pengingat WhatsApp juga dikirim manual, gak ada yang jalan sendiri tanpa dia tahu.

### 6. Struktur dan alur
Semua bagian nyambung ke satu halaman awal: kamar, penghuni, tagihan, pembayaran, penginapan harian, laporan uang, dan pengaturan.

Alur yang paling sering dipakai: lihat daftar telat bayar, pilih penghuninya, kirim pengingat lewat WhatsApp, lalu catat pembayarannya. Kalau bayar penuh, tagihannya langsung lunas. Kalau bayar sebagian, sisanya tetap tercatat. Kuitansinya dikirim lewat WhatsApp, dan laporan uang ke-update sendiri.

### 7. Huruf dan warna
Hurufnya cuma satu, Inter, dengan tiga ukuran: 24px buat judul halaman, 17px buat judul kartu, dan 16px buat isian form. Warna utamanya teal, kuning buat aksen, plus enam warna pastel buat ngelompokin isi. Status kayak "telat" atau "lunas" tetap ditulis pakai kata, gak cuma ditandai warna.

### 8. Komponen
Ini bagian-bagian yang dipakai ulang di semua layar: tombol, label status, kartu angka, dan kotak kamar. Warna kotak kamar ngikutin statusnya: pink kalau telat, hijau kalau lunas, abu-abu kalau kosong. Jarak antarelemen pakai kelipatan 4, dari 4 sampai 32px.

### 9. Layar aplikasi
Ada enam layar utama, dan tiap layar cuma punya satu tugas. Halaman awal buat ringkasan. Kamar buat lihat kamar per gedung dan lantai. Tagihan misahin yang udah lewat jatuh tempo dari yang jatuh tempo minggu ini. Penghuni isinya profil dan riwayat bayar. Catat bayar bisa buat lunas atau bayar sebagian. Bukti bayar dipakai buat nerima atau nolak transfer yang masuk.

### 10. Target
Ada empat patokan buat ngecek tiap layar. Siapa yang belum bayar harus kelihatan dalam kurang dari 5 detik. Ibu bisa catat pembayaran tanpa dibantu. Laporan untung keluar tanpa hitung manual. Satu layar cuma satu tugas. Ini target desain, belum hasil pengukuran.

### 11. Hasil
Biaya server Rp0 per bulan karena aplikasinya jalan di paket gratis. Ukuran halamannya ditarget di bawah 50 KB, dan versi pertamanya udah punya 16 fitur. Halamannya disusun di server dan hampir gak pakai JavaScript, jadi tetap kebuka di sinyal lemah dan HP lama.
