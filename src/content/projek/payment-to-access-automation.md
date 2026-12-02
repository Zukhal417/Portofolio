---
title: Payment-to-Access Automation
description: Otomatisasi akses kelas. Begitu pembeli bayar, akses ke kelas online dan aplikasi belajar langsung kebuka tanpa diproses manual.
date: 2026-11-10
role: Backend & UI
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
  - /images/case-study/payment-to-access-automation/07-prototype-dashboard.webp
  - /images/case-study/payment-to-access-automation/08-test.webp
  - /images/case-study/payment-to-access-automation/09-outcome-thanks.webp
---

Satu layanan kecil yang nerima notifikasi pembayaran, ngecek keasliannya, lalu ngasih akses ke produk yang dibeli. Tiap notifikasi dicatat sekali aja, jadi pembeli gak dapat akses dobel atau malah kelewat.

## Penjelasan gambar

### 1. Sampul
Dua layar dari panel admin yang dipakai tim support. Jendela belakang itu halaman Status aplikasi, isinya kondisi tiap aplikasi yang dipantau, dan jendela depan itu Dashboard dengan empat kartu angka (Perlu dibantu masuk, Masa habis masih coba masuk, Repeat order, Berhasil login) plus daftar akun yang gagal login beserta alasannya, misalnya salah password atau ditahan CAPTCHA. Kalimat di kiri ngerangkum tujuannya: dari order yang udah dibayar sampai login yang bisa dipakai dalam hitungan menit, tanpa ada yang nyalin password manual. Nama akun dan aplikasi di layar sengaja diblur.

### 2. Ringkasan
Kalimat besarnya ngejelasin projek ini: layanan kecil yang ngubah tiap notifikasi pembayaran (webhook) jadi akses ke beberapa aplikasi belajar, dan nunjukin ke tim support siapa aja yang kelewat. Di bawahnya ada kategori (Backend & Admin Tool), peranku (Backend & UI), dan tahun 2026. Lima pil gelap paling bawah itu urutan kerjanya, dari Empathize sampai Test, dan gambar-gambar berikutnya ngikutin urutan ini.

### 3. Persona pengguna
Ada dua pihak di sini. Kartu pink itu pembeli yang baru bayar lewat halaman checkout di HP: dia pengen langsung belajar dengan satu login per aplikasi, tapi kesel kalau harus nunggu akses dibikinin manual, email login hilang atau telat, atau udah bayar tapi kelasnya gak muncul. Kartu ungu itu agen CS yang seharian kerja di laptop dan ngobrol sama pembeli lewat WhatsApp: dia pengen lihat masalah duluan dan beresin akun di satu tempat, tapi yang bikin kesel harus ngecek tiap aplikasi satu per satu, gak ada jejak apa yang terjadi, dan baru tahu ada masalah dari komplain. Kalimat di kanan atas ngerangkum dua sisi ini: satu pihak baru bayar, pihak lain harus mastiin aksesnya beneran jalan.

### 4. Rumusan masalah
Kotak kiri isinya tiga masalah: akses dibikinin manual tiap ada pembayaran, webhook kadang datang dua kali, telat, atau gak datang sama sekali, dan karena aplikasinya banyak, tempat ngeceknya juga banyak. Kotak gelap di kanan itu pertanyaan "How might we" yang aku pegang: gimana caranya tiap pembeli dapat akses dalam hitungan menit, dan support bisa lihat siapa yang kelewat sebelum mereka komplain. Intinya ada satu checkout, beberapa aplikasi, dan gak ada yang ngawasin celah di antaranya.

### 5. Ide dan prinsip
Pegangan dasarnya, anggap tiap langkah bisa gagal dan bikin kegagalannya kelihatan. Kotak merah isinya tiga ide utama: cek keaslian dulu lalu simpan tiap event sekali, masukin tiap pengiriman akses ke antrean dan coba ulang kalau gagal, lalu cek lagi setelah 5 dan 10 menit dan tambal yang kurang. Enam kartu di bawahnya aturan tambahan: layanan ini gak ngirim email sendiri (tiap aplikasi ngirim email login masing-masing), produk mana buka aplikasi mana diatur di admin bukan di kode, tiap percobaan dicatat beserta responsnya, dan API key aplikasi disimpan terenkripsi AES-GCM dan gak pernah ditampilkan lagi. Dua sisanya soal support: dashboard langsung dibuka di daftar orang yang butuh bantuan login, dan balasan WhatsApp udah otomatis keisi info loginnya.

### 6. Alur sistem
Baris atas dibaca dari kiri ke kanan: pembeli bayar, webhook masuk, lalu ada dua pengecekan di kotak merah putus-putus. Kalau tanda tangannya gak valid permintaannya ditolak (401), kalau event-nya udah pernah masuk dia diabaikan dengan balasan 200 OK, dan event baru disimpan sekali di database. Setelah itu order dan pembayaran digabung, produknya dicocokin ke aplikasi, dan tiap pengiriman akses masuk antrean dengan maksimal 5 kali coba ulang ke platform kursus online, aplikasi latihan speaking, atau aplikasi lain lewat JSON API. Kotak abu di bawah itu jaring pengaman terjadwal: cek akun pembeli di menit ke-5 dan ke-10, tarik order terbaru tiap jam buat nangkep webhook yang kelewat, sapu 48 jam terakhir tiap hari jam 03:17, dan cek uptime tiap aplikasi tiap 5 menit plus kirim peringatan.

### 7. Dashboard support
Gambar besar di atas itu halaman Akun member, satu halaman per pembeli. Isinya status akses di tiap aplikasi (Aktif atau Nonaktif, password masih default atau udah diganti, login terakhir, jumlah kelas) dengan tombol Masuk dan Cabut akses, data order yang statusnya Lunas, dan riwayat kejadian seperti Login berhasil atau Login gagal beserta detailnya, sementara panel kanan nyiapin balasan WhatsApp berisi info login yang tinggal disalin atau dikirim plus tiga jadwal follow up (1 jam setelah balasan, H+2 kalau belum login, H-7 sebelum akses habis). Dua layar kecil di bawahnya itu Dashboard (siapa yang butuh bantuan login, peluang perpanjangan, akun berisiko) dan Status aplikasi (uptime, waktu respons, dan insiden tiap aplikasi). Baris paling bawah palet warnanya (Ink #27243A, Rose #E11D48, Success #15803D, Danger #B91C1C) dan huruf Plus Jakarta Sans, lalu data akun dan isi pesan di semua layar sengaja diblur.

### 8. Uji
Judulnya "Built to Fail Safely", dan empat kartunya aturan yang harus dipenuhi tiap pengiriman akses, dicek lewat 47 file tes otomatis. 1 event disimpan sekali walaupun dikirim dua kali, 5 kali coba ulang per pengiriman sebelum ditandai, 10 menit sampai akun yang hilang ditambal, dan maksimal 1 jam sampai webhook yang kelewat ketangkep. Angka-angka ini nyambung langsung ke antrean dan jaring pengaman di gambar alur sistem.

### 9. Hasil dan penutup
Ini cuplikan dari dashboard admin tanggal 1 Des 2026, waktu layanannya udah jalan di produksi. Angkanya: 281 login berhasil dalam 7 hari, 16 order lunas diproses hari itu, uptime 30 hari 99.3%+ di ketiga aplikasi yang dipantau, dan 0 order yang masih nunggu ditangani manual. Angka 281 yang sama juga kelihatan di kartu Berhasil login di layar Dashboard pada sampul. Bagian bawah cuma penutup dengan nama dan alamat situsku.
