---
title: ERP & POS for English Course
description: Sistem internal untuk kasir, validasi pembayaran, invoice, dan data produk. Aku pegang tampilan dan fitur, bareng tim database terpisah.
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

Aplikasi internal buat operasional harian: kasir, pengecekan pembayaran dari website, pencatatan transaksi, invoice, produk, dan pengguna. Aku ngerjain tampilan dan fiturnya, sementara tim lain pegang database. Biar gak saling tabrak, tiap perubahan dicatat di satu brief bersama dengan tanda "menyentuh database: ya/tidak".

## Penjelasan gambar

### 1. Sampul
Layar kasir dari aplikasinya. Di kiri ada menu samping (Dashboard, Kasir POS, Data Transaksi, Produk/layanan, Payment Web, Kelola Pengguna), di atas ada pilihan jenis transaksi, lalu kartu "Data Member" dan "Rincian Transaksi" berdampingan. Kalimat di sampul ngerangkum cakupannya: kasir, cek pembayaran dari web, invoice, dan serah terima kas harian dalam satu aplikasi internal. Nama, email, dan angka di layar itu data contoh.

### 2. Overview
Masalah awalnya: pembayaran masuk dari website, meja depan, dan transfer bank, terus dicocokin manual satu-satu. Aku desain dan bangun layar kasir beserta fiturnya, sambil kerja bareng tim database yang terpisah. Di bawahnya ada kategori, peran (UI & fitur), tahun, dan lima tahap prosesnya.

### 3. Persona pengguna
Kartu biru itu kasir di meja depan yang kerja pakai komputer desktop: dia pengin bisa nyatat pembayaran apa pun dengan cepat dan langsung kirim invoice, dan yang bikin repot itu cek order web manual, pembayaran yang dipecah, dan refund. Kartu hijau itu staf keuangan yang nutup pembukuan: dia mau satu serah terima per kasir tiap hari dan laporan per periode, gak suka serah terima di kertas atau angka yang berubah belakangan, dan butuh hak edit yang gak dimiliki staf biasa. Kutipan di tiap kartu nunjukin sudut pandang masing-masing: kasir bingung nyatat pembayaran yang setengah transfer setengah tunai, sedangkan keuangan cuma mau uang di laci sama dengan laporan.

### 4. Rumusan masalah
Kotak putih isinya tiga masalah: order web dicocokin ke transfer secara manual, satu pembayaran dipecah ke beberapa metode, dan serah terima kas akhir hari masih di kertas. Kotak biru gelap itu pertanyaan "How might we" yang jadi arah kerjanya: gimana kasir bisa nyatat pembayaran apa pun di satu layar, dan keuangan bisa nutup hari tanpa kertas. Catatan di atasnya bilang uang masuk lewat banyak pintu yang gak saling nyambung.

### 5. Alur pembayaran
Baris atas itu perjalanan satu transaksi: order web masuk otomatis, kasir nyari ordernya, tombol "Validasi Web" ngisi produknya sendiri, pembayaran bisa dipecah ke beberapa metode, invoice dikirim sebagai PDF atau email, dan di ujung ada serah terima harian yang dikunci (kotak hijau). Kotak biru isinya tiga ide utama: empat jenis transaksi jadi tab (validasi web, pelunasan, tambahan, refund), satu pembayaran bisa dipecah ke 8 metode dan kelebihan bayar otomatis dikembalikan, dan serah terima yang udah dikonfirmasi disimpan sebagai snapshot yang gak bisa diubah. Kotak paling bawah jelasin cara kerja bareng tim database: satu brief bersama, tiap perubahan ditandai "menyentuh database: ya/tidak" lengkap dengan tabel yang kena dan tindakan yang perlu diambil tim database.

### 6. Prototipe layar kasir
Layar utamanya dibagi dua: data member di kiri (cari dari pembayaran web, nama, nomor order, email, tanggal, bukti bayar) dan rincian transaksi di kanan (data pembayaran web dengan status "settlement", produk, catatan, status pembayaran), dengan satu tombol simpan. Kartu kiri bawah nunjukin fitur split payment: tambah metode lewat tombol "+ Split" dan "Sisa Tagihan" langsung ke-update, di contoh ini jadi Rp 0. Kartu kanan bawah isinya tiga peran: Admin bisa semuanya termasuk kelola pengguna, Finance bisa edit dan hapus transaksi, CS pegang kasir, invoice, dan serah terima. Paling bawah ada palet warnanya: biru tua buat sidebar, biru buat tombol aksi, hijau buat status lunas, dan abu muda buat latar halaman.

### 7. Black-box testing
Tiap jalur di kasir ditulis jadi test case dan dicek manual sebelum rilis. Empat kartu itu ringkasannya: 33 test case black-box buat kasir, 8 metode pembayaran termasuk 3 jenis QRIS, 3 peran dengan akses berbeda, dan batas refund 7 hari yang ditanam langsung di aturan sistem. Angka 7 hari dikasih warna hijau, sama kayak warna status lunas di palet.

### 8. Penutup
Slide penutup dengan nama dan alamat situsku. Catatan di atas negesin kalau nama dan angka di semua layar itu data contoh.
