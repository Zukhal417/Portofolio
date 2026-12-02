---
title: ERP & POS for English Course
description: Sistem internal buat kasir, cek pembayaran, invoice, dan data produk. Aku pegang tampilan dan fiturnya, database-nya dipegang tim lain.
date: 2026-04-16
role: UI & Fitur
kategori:
  - aplikasi
tags:
  - Laravel
  - Blade
  - Alpine.js
  - MySQL
order: 9
cover: /images/case-study/erp-pos-english-course/01-cover.webp
caseStudy:
  - /images/case-study/erp-pos-english-course/01-cover.webp
  - /images/case-study/erp-pos-english-course/02-overview.webp
  - /images/case-study/erp-pos-english-course/03-empathize-persona.webp
  - /images/case-study/erp-pos-english-course/04-define-problem.webp
  - /images/case-study/erp-pos-english-course/05-ideate-flow.webp
  - /images/case-study/erp-pos-english-course/06-prototype-cashier.webp
  - /images/case-study/erp-pos-english-course/07-test-blackbox.webp
  - /images/case-study/erp-pos-english-course/08-thanks.webp
---

Aplikasi internal buat urusan harian: kasir, cek pembayaran dari website, catatan transaksi, invoice, produk, dan pengguna. Aku pegang tampilan dan fiturnya. Database-nya dipegang tim lain.

Biar kerjaan dua tim gak tabrakan, tiap perubahan dicatat di satu brief bersama, lengkap dengan tanda "menyentuh database: ya/tidak". Nama, email, dan angka di gambar itu data contoh.

## Penjelasan gambar

### 1. Sampul
Layar kasir dari aplikasinya. Menunya ada Dashboard, Kasir POS, Data Transaksi, Produk/layanan, Payment Web, dan Kelola Pengguna. Kasir, cek pembayaran dari web, invoice, dan serah terima kas harian semuanya ada di satu aplikasi internal.

### 2. Ringkasan
Dulu pembayaran masuk dari tiga tempat: website, meja depan, dan transfer bank. Semuanya dicocokin manual satu-satu. Aku desain dan bangun layar kasir beserta fiturnya, sambil kerja bareng tim database yang terpisah. Kerjanya lima tahap, dan gambar-gambar berikutnya ngikutin urutan itu.

### 3. Persona
Penggunanya dua. Kasir di meja depan kerja pakai komputer desktop. Dia pengen bisa nyatat pembayaran apa pun dengan cepat dan langsung kirim invoice. Yang bikin repot: cek order web manual, pembayaran yang dipecah, dan refund. Pembayaran yang setengah transfer setengah tunai bikin dia bingung nyatatnya.

Staf keuangan yang nutup pembukuan pengen satu serah terima per kasir tiap hari, plus laporan per periode. Dia gak suka serah terima di kertas atau angka yang berubah belakangan. Dia juga butuh hak edit yang gak dimiliki staf biasa. Buat dia, uang di laci harus sama dengan laporan.

### 4. Masalah
Ada tiga masalah. Order web dicocokin ke transfer secara manual. Satu pembayaran bisa dipecah ke beberapa metode. Serah terima kas akhir hari masih di kertas. Intinya, uang masuk lewat banyak pintu yang gak saling nyambung.

Jadi pertanyaannya: gimana caranya kasir bisa nyatat pembayaran apa pun di satu layar, dan keuangan bisa nutup hari tanpa kertas?

### 5. Alur pembayaran
Satu transaksi jalannya begini. Order web masuk otomatis, kasir nyari ordernya, lalu tombol "Validasi Web" ngisi produknya sendiri. Pembayarannya bisa dipecah ke beberapa metode, invoice dikirim sebagai PDF atau email, dan di ujungnya serah terima harian dikunci.

Ada tiga ide utama. Empat jenis transaksi dijadiin tab: validasi web, pelunasan, tambahan, dan refund. Satu pembayaran bisa dipecah ke 8 metode, dan kelebihan bayar otomatis dikembalikan. Serah terima yang udah dikonfirmasi disimpan sebagai snapshot yang gak bisa diubah.

Kerja bareng tim database jalan lewat satu brief bersama. Tiap perubahan ditandai "menyentuh database: ya/tidak", lengkap dengan tabel yang kena dan apa yang perlu dikerjain tim database.

### 6. Layar kasir
Layar utamanya dibagi dua. Satu sisi buat data member: cari dari pembayaran web, nama, nomor order, email, tanggal, dan bukti bayar. Sisi lainnya buat rincian transaksi: data pembayaran web dengan status "settlement", produk, catatan, dan status pembayaran. Nyimpennya cukup satu tombol.

Buat split payment, kasir tinggal tambah metode lewat tombol "+ Split", dan sisa tagihan langsung ke-update. Di contoh ini sisanya jadi Rp 0.

Perannya ada tiga. Admin bisa semuanya, termasuk kelola pengguna. Finance bisa edit dan hapus transaksi. CS pegang kasir, invoice, dan serah terima. Warnanya: biru tua buat sidebar, biru buat tombol aksi, hijau buat status lunas, dan abu muda buat latar halaman.

### 7. Black-box testing
Tiap jalur di kasir ditulis jadi test case dan dicek manual sebelum rilis. Angka pentingnya: 33 test case black-box buat kasir, 8 metode pembayaran termasuk 3 jenis QRIS, 3 peran dengan akses beda, dan batas refund 7 hari yang langsung ditanam di aturan sistem.

### 8. Penutup
Slide penutup dengan nama dan alamat situsku. Semua nama dan angka di layar itu data contoh.
