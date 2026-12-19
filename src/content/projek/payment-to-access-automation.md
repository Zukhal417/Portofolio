---
title: Payment-to-Access Automation
description: Penjaga akses kelas. Tiap order yang udah dibayar dicek, akun atau kelas yang kurang ditambal otomatis, dan support tahu siapa yang belum bisa login.
date: 2026-11-10
role: Backend
kategori:
  - aplikasi
tags:
  - Cloudflare Workers
  - D1
  - Queues
  - Webhook
order: 6
cover: /images/case-study/payment-to-access-automation/01-cover.webp
caseStudy:
  - /images/case-study/payment-to-access-automation/01-cover.webp
  - /images/case-study/payment-to-access-automation/02-overview.webp
  - /images/case-study/payment-to-access-automation/03-empathize-persona.webp
  - /images/case-study/payment-to-access-automation/04-define-problem.webp
  - /images/case-study/payment-to-access-automation/05-ideate-principles.webp
  - /images/case-study/payment-to-access-automation/06-ideate-system-flow.webp
  - /images/case-study/payment-to-access-automation/08-test.webp
  - /images/case-study/payment-to-access-automation/09-outcome-thanks.webp
---

Layanan kecil yang mastiin orang yang udah bayar beneran bisa masuk ke aplikasi belajarnya. Dia nerima notifikasi pembayaran, ngecek asli atau gak, lalu meriksa akun pembelinya. Kalau ada yang kurang, dia tambal sendiri.

Versi pertamanya bikin akun langsung dari notifikasi pembayaran. Sejak November 2026, pembuatan akun dikerjain sistem lain, dan layanan ini jadi pengecek sekaligus penambalnya.

Data akun dan isi pesan di gambar sengaja diblur.

## Penjelasan gambar

### 1. Sampul
Dua layar dari panel admin yang dipakai tim support. Halaman Status aplikasi nunjukin kondisi tiap aplikasi yang dipantau. Dashboard-nya punya empat angka: Perlu dibantu masuk, Masa habis masih coba masuk, Repeat order, dan Berhasil login. Di situ juga ada daftar akun yang gagal login beserta alasannya, misalnya salah password atau ditahan CAPTCHA.

Tujuannya: dari order yang udah dibayar sampai login yang bisa dipakai dalam hitungan menit, tanpa ada yang nyalin password manual.

### 2. Ringkasan
Layanan ini ngecek apakah tiap order yang udah dibayar beneran ngebuka aplikasi belajar yang dibeli, lalu nambal yang kurang. Tim support juga bisa lihat siapa yang masih belum bisa login. Kategorinya Backend & Admin Tool, tahun 2026. Kerjanya empat tahap: Empathize, Define, Ideate, Test. Desain dashboard buat tim support-nya aku bahas di projek terpisah, Support Dashboard.

### 3. Persona
Ada dua pihak. Pembeli baru aja bayar lewat halaman checkout di HP. Dia pengen langsung belajar, cukup satu login per aplikasi. Yang bikin kesel: nunggu akses dibikinin manual, email login hilang atau telat, atau udah bayar tapi kelasnya gak muncul.

Agen CS seharian kerja di laptop dan ngobrol sama pembeli lewat WhatsApp. Dia pengen tahu masalah duluan dan beresin akun di satu tempat. Yang bikin kesel: ngecek tiap aplikasi satu per satu, gak ada jejak apa yang terjadi, dan baru tahu ada masalah dari komplain.

Jadi satu pihak baru bayar, pihak lain harus mastiin aksesnya beneran jalan.

### 4. Masalah
Ada tiga masalah. Akses dibikinin manual tiap ada pembayaran. Webhook kadang datang dua kali, telat, atau gak datang sama sekali. Aplikasinya banyak, jadi tempat ngeceknya juga banyak. Intinya: satu checkout, beberapa aplikasi, dan gak ada yang ngawasin celah di antaranya.

Pertanyaan yang aku pegang: gimana caranya tiap pembeli dapat akses dalam hitungan menit, dan support bisa lihat siapa yang kelewat sebelum mereka komplain?

### 5. Ide dan prinsip
Pegangan dasarnya: anggap tiap langkah bisa gagal, dan bikin kegagalannya kelihatan.

Ada tiga ide utama. Cek keaslian dulu, lalu simpan tiap event sekali. Masukin tiap pengecekan dan pengiriman akses ke antrean, dan coba ulang kalau gagal. Cek akun pembeli di menit ke-5 dan ke-10, lalu tambal yang kurang.

Aturan tambahannya ada enam. Layanan ini gak ngirim email sendiri, email login dikirim masing-masing aplikasi. Produk mana buka aplikasi mana diatur di admin, bukan di kode. Tiap percobaan dicatat beserta responsnya. API key aplikasi disimpan terenkripsi AES-GCM dan gak pernah ditampilkan lagi. Dua sisanya buat support: dashboard langsung kebuka di daftar orang yang butuh bantuan login, dan balasan WhatsApp udah otomatis keisi info loginnya.

### 6. Alur sistem
Pembeli bayar, lalu webhook masuk dan lewat dua pengecekan. Kalau tanda tangannya gak valid, permintaannya ditolak (401). Kalau event-nya udah pernah masuk, dia diabaikan dengan balasan 200 OK. Event baru disimpan sekali di database.

Akunnya sendiri dibuat sistem lain. Lima menit setelah pembayaran, layanan ini ngecek apakah akun pembeli udah ada di platform kursus online dan aplikasi latihan speaking, dan kelasnya udah lengkap. Kalau belum, dicek lagi di menit ke-10, lalu ditambal. Semuanya lewat antrean, dengan maksimal 5 kali coba ulang.

Ada juga jaring pengaman. Kalau di menit ke-15 masih ada yang kurang, support dikabari lewat Telegram. Order terbaru ditarik tiap jam buat nangkep webhook yang kelewat. Tiap hari jam 03:17, data 48 jam terakhir disapu ulang. Uptime tiap aplikasi dicek tiap 5 menit, plus kirim peringatan.

### 7. Uji
Prinsipnya "Built to Fail Safely". Ada empat aturan yang jadi pegangan, dan logikanya dicek lewat 47 file tes otomatis. Satu event disimpan sekali walaupun dikirim dua kali. Tiap pengiriman dicoba ulang 5 kali sebelum ditandai. Akun yang belum ada ditambal di sekitar menit ke-10. Webhook yang kelewat ketangkep paling lama 1 jam.

Angka-angka ini nyambung langsung ke antrean dan jaring pengaman di alur sistem.

### 8. Hasil dan penutup
Ini cuplikan dashboard admin tanggal 1 Des 2026, waktu layanannya udah jalan di produksi. Dalam 7 hari ada 281 login berhasil. Hari itu 16 order lunas diproses. Uptime 30 hari 99.3%+ di ketiga aplikasi yang dipantau, dan order yang masih nunggu ditangani manual 0.

Angka 281 ini sama dengan yang muncul di kartu Berhasil login pada sampul. Sisanya penutup dengan nama dan alamat situsku.
