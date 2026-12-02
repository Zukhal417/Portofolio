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

Layanan kecil yang nerima notifikasi pembayaran, ngecek asli atau gak, lalu ngasih akses ke produk yang dibeli. Tiap notifikasi dicatat sekali aja. Jadi pembeli gak dapat akses dobel, dan gak ada yang kelewat.

Data akun dan isi pesan di gambar sengaja diblur.

## Penjelasan gambar

### 1. Sampul
Dua layar dari panel admin yang dipakai tim support. Halaman Status aplikasi nunjukin kondisi tiap aplikasi yang dipantau. Dashboard-nya punya empat angka: Perlu dibantu masuk, Masa habis masih coba masuk, Repeat order, dan Berhasil login. Di situ juga ada daftar akun yang gagal login beserta alasannya, misalnya salah password atau ditahan CAPTCHA.

Tujuannya: dari order yang udah dibayar sampai login yang bisa dipakai dalam hitungan menit, tanpa ada yang nyalin password manual.

### 2. Ringkasan
Layanan ini ngubah tiap notifikasi pembayaran (webhook) jadi akses ke beberapa aplikasi belajar. Tim support juga bisa lihat siapa aja yang kelewat. Kategorinya Backend & Admin Tool, peranku Backend & UI, tahun 2026. Kerjanya lima tahap dari Empathize sampai Test, dan gambar-gambar berikutnya ngikutin urutan ini.

### 3. Persona
Ada dua pihak. Pembeli baru aja bayar lewat halaman checkout di HP. Dia pengen langsung belajar, cukup satu login per aplikasi. Yang bikin kesel: nunggu akses dibikinin manual, email login hilang atau telat, atau udah bayar tapi kelasnya gak muncul.

Agen CS seharian kerja di laptop dan ngobrol sama pembeli lewat WhatsApp. Dia pengen tahu masalah duluan dan beresin akun di satu tempat. Yang bikin kesel: ngecek tiap aplikasi satu per satu, gak ada jejak apa yang terjadi, dan baru tahu ada masalah dari komplain.

Jadi satu pihak baru bayar, pihak lain harus mastiin aksesnya beneran jalan.

### 4. Masalah
Ada tiga masalah. Akses dibikinin manual tiap ada pembayaran. Webhook kadang datang dua kali, telat, atau gak datang sama sekali. Aplikasinya banyak, jadi tempat ngeceknya juga banyak. Intinya: satu checkout, beberapa aplikasi, dan gak ada yang ngawasin celah di antaranya.

Pertanyaan yang aku pegang: gimana caranya tiap pembeli dapat akses dalam hitungan menit, dan support bisa lihat siapa yang kelewat sebelum mereka komplain?

### 5. Ide dan prinsip
Pegangan dasarnya: anggap tiap langkah bisa gagal, dan bikin kegagalannya kelihatan.

Ada tiga ide utama. Cek keaslian dulu, lalu simpan tiap event sekali. Masukin tiap pengiriman akses ke antrean, dan coba ulang kalau gagal. Cek lagi setelah 5 dan 10 menit, lalu tambal yang kurang.

Aturan tambahannya ada enam. Layanan ini gak ngirim email sendiri, email login dikirim masing-masing aplikasi. Produk mana buka aplikasi mana diatur di admin, bukan di kode. Tiap percobaan dicatat beserta responsnya. API key aplikasi disimpan terenkripsi AES-GCM dan gak pernah ditampilkan lagi. Dua sisanya buat support: dashboard langsung kebuka di daftar orang yang butuh bantuan login, dan balasan WhatsApp udah otomatis keisi info loginnya.

### 6. Alur sistem
Pembeli bayar, lalu webhook masuk dan lewat dua pengecekan. Kalau tanda tangannya gak valid, permintaannya ditolak (401). Kalau event-nya udah pernah masuk, dia diabaikan dengan balasan 200 OK. Event baru disimpan sekali di database.

Setelah itu order dan pembayaran digabung, lalu produknya dicocokin ke aplikasi. Tiap pengiriman akses masuk antrean, dengan maksimal 5 kali coba ulang. Tujuannya bisa platform kursus online, aplikasi latihan speaking, atau aplikasi lain lewat JSON API.

Ada juga jaring pengaman yang jalan terjadwal. Akun pembeli dicek di menit ke-5 dan ke-10. Order terbaru ditarik tiap jam buat nangkep webhook yang kelewat. Tiap hari jam 03:17, data 48 jam terakhir disapu ulang. Uptime tiap aplikasi dicek tiap 5 menit, plus kirim peringatan.

### 7. Dashboard support
Tiap pembeli punya satu halaman Akun member. Isinya status akses di tiap aplikasi: Aktif atau Nonaktif, password masih default atau udah diganti, login terakhir, dan jumlah kelas. Ada tombol Masuk dan Cabut akses, data order yang statusnya Lunas, dan riwayat kejadian kayak Login berhasil atau Login gagal beserta detailnya.

Di halaman yang sama, balasan WhatsApp berisi info login udah disiapin, tinggal disalin atau dikirim. Follow up-nya ada tiga jadwal: 1 jam setelah balasan, H+2 kalau belum login, dan H-7 sebelum akses habis.

Dua layar lainnya Dashboard (siapa yang butuh bantuan login, peluang perpanjangan, akun berisiko) dan Status aplikasi (uptime, waktu respons, dan insiden tiap aplikasi). Warnanya Ink #27243A, Rose #E11D48, Success #15803D, dan Danger #B91C1C, dengan huruf Plus Jakarta Sans.

### 8. Uji
Prinsipnya "Built to Fail Safely". Ada empat aturan yang harus dipenuhi tiap pengiriman akses, dan semuanya dicek lewat 47 file tes otomatis. Satu event disimpan sekali walaupun dikirim dua kali. Tiap pengiriman dicoba ulang 5 kali sebelum ditandai. Akun yang hilang ditambal dalam 10 menit. Webhook yang kelewat ketangkep paling lama 1 jam.

Angka-angka ini nyambung langsung ke antrean dan jaring pengaman di alur sistem.

### 9. Hasil dan penutup
Ini cuplikan dashboard admin tanggal 1 Des 2026, waktu layanannya udah jalan di produksi. Dalam 7 hari ada 281 login berhasil. Hari itu 16 order lunas diproses. Uptime 30 hari 99.3%+ di ketiga aplikasi yang dipantau, dan order yang masih nunggu ditangani manual 0.

Angka 281 ini sama dengan yang muncul di kartu Berhasil login pada sampul. Sisanya penutup dengan nama dan alamat situsku.
