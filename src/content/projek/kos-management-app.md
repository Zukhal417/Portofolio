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
Tiga layar aplikasi ditaruh berdampingan: daftar kamar per lantai di kiri, halaman Ringkasan kos di tengah, dan form catat bayar di kanan. Layar tengah itu halaman pertama yang dibuka pemilik kos. Kartu hijau paling atas isinya uang masuk bulan ini dan berapa persen tagihan yang udah terkumpul, di bawahnya ada kamar terisi (36/42), tagihan yang belum lunas, daftar "Perlu ditagih", dan pintu masuk ke Kamar, Penghuni, Tagihan, dan Perbaikan. Semua nama dan angka di layar ini data contoh.

### 2. Ringkasan
Inti projek dalam satu kalimat: aplikasi yang ngejawab dua pertanyaan dalam hitungan detik, siapa yang belum bayar dan berapa uang masuk bulan ini. Di bawahnya ada kategori (Mobile Web App), peranku (UI Design & Fullstack), dan tahun 2026. Lima pil hijau paling bawah itu urutan kerjanya: Empathize, Define, Ideate, Prototype, Test. Gambar-gambar berikutnya ngikutin urutan ini.

### 3. Persona pengguna
Yang pakai aplikasi ini cuma dua orang, gak ada admin. Kartu biru itu pemilik kos (pengguna utama): dia pengen buka HP dan langsung lihat siapa yang telat, tahu untung bulanan, dan gak keluar biaya, sementara masalahnya catatan kesebar di kertas dan aplikasi di pasaran cuma ngurus sewa bulanan. Kartu pink itu sang ibu, yang ngoperasiin aplikasinya tiap hari dari HP dan paling gak nyaman sama aplikasi: takut salah pencet, susah baca teks kecil, bingung sama menu yang ribet, dan pengen bisa catat bayar sendiri tanpa nanya. Desainnya aku sesuaikan buat orang kedua ini, karena dia yang paling kesulitan.

### 4. Rumusan masalah
Kotak kiri isinya tiga masalah sebelum ada aplikasi ini: siapa yang udah bayar dicek dari ingatan, untung dihitung manual di kertas, dan siklus sewanya campur antara 2 mingguan dan bulanan. Kotak gelap di kanan itu pertanyaan "How might we" yang jadi pegangan desainnya: gimana caranya keluarga ini bisa lihat siapa yang belum bayar dalam hitungan detik, tanpa bikin operator yang udah sepuh takut sama aplikasinya. Siklus campuran itu juga alasan aplikasi pasaran yang cuma ngurus sewa bulanan gak kepake.

### 5. Ide dan prinsip
Kotak hijau besar isinya tiga ide utama: daftar telat bayar langsung di halaman awal, laporan uang bulanan yang ngitung sendiri, dan tagihan yang jatuh temponya ngikutin tanggal mulai sewa tiap penghuni. Enam kartu di bawahnya aturan desain buat mata yang udah gak muda dan jempol yang gampang salah pencet: kontras 7:1 dan area sentuh 44px (lebih ketat dari standar 4.5:1), warna selalu ditemani tulisan seperti "Telat 5 hari", bahasa sehari-hari ("Record payment", bukan "Input transaction"), dan gak ada navigasi bawah biar gak kepencet di pinggir layar. Dua sisanya, nominal Rupiah selalu ditulis lengkap (Rp 1.250.000, bukan "1.25M") dan gak ada yang jalan diam-diam, pengingat WhatsApp dikirim manual.

### 6. Arsitektur informasi dan alur pengguna
Bagian atas memetakan delapan area yang semuanya nyambung ke satu halaman Home: Home, Kamar, Penghuni, Tagihan, Pembayaran, Penginapan harian, Laporan uang, dan Pengaturan, masing-masing dengan isi utamanya di bawah judul (misalnya Kamar: 4 gedung, lantai, status). Nama kos di tengah sengaja diblur. Bagian bawah alurnya dari ngingetin sampai kuitansi, dikerjain satu orang di satu HP: buka aplikasi, lihat daftar telat di Home, pilih penghuni, kirim pengingat WhatsApp, dan kalau udah bayar, catat pembayaran dengan nominal, tanggal, dan cara bayar. Kotak kuning putus-putus itu titik keputusan: kalau dibayar penuh tagihannya jadi Lunas, kalau sebagian sisanya tetap dicatat, lalu kuitansi dikirim lewat WhatsApp dan laporan uang ke-update sendiri.

### 7. Tipografi dan warna
Aplikasinya cuma pakai satu jenis huruf, Inter, dengan tiga ketebalan: Bold 24px buat judul halaman, Semi Bold 17px buat judul kartu, dan Regular 16px buat isian form. Di bawahnya palet warna: teal #107D71 sebagai warna utama, kuning #F6D365 buat aksen, navy #173A4A, dan enam warna pastel. Pastelnya cuma dipakai buat ngelompokin, sesuai labelnya, sementara arti seperti telat atau lunas tetap ditulis pakai kata.

### 8. Komponen
Ini potongan yang dipakai ulang di semua layar. Kiri atas tiga gaya tombol berbentuk pil: hijau buat "Catat bayar", kuning buat "Kirim lewat WhatsApp", dan putih bergaris dengan tulisan merah buat "Penghuni keluar". Tengah atas badge status yang selalu ada tulisannya (Lunas, Telat 5 hari, Sebagian, Perlu dicek, 3 hari lagi), kanan atas kartu angka besar buat uang masuk, dan kiri bawah kotak kamar yang warnanya ikut status (pink telat, hijau lunas, abu putus-putus kosong). Dua kartu terakhir nunjukin skala jarak kelipatan 4 (4 sampai 32) dan pilihan radius sudut dari 4 sampai pill.

### 9. Desain layar aplikasi
Enam layar utama, masing-masing cuma punya satu tugas, dan navigasinya lewat bar atas dan tab, tanpa menu di bawah. Home nampilin ringkasan uang, kamar, dan siapa yang perlu ditagih, Rooms nampilin kamar per gedung dan lantai, dan Bills misahin tagihan yang lewat jatuh tempo dari yang jatuh tempo minggu ini. Tenant berisi profil, data sewa, dan riwayat tagihan, Record payment punya pilihan "Lunaskan" atau "Bayar sebagian" plus tunai atau transfer, dan Payment proof buat ngecek bukti transfer yang masuk lalu pilih Tolak atau Terima & catat. Semua nama, nomor, dan nominal di layar ini data contoh.

### 10. Kriteria sukses
Empat target ini jadi patokan buat ngecek tiap layar. Kurang dari 5 detik buat lihat siapa yang belum bayar, 0 bantuan buat ibu waktu nyatat pembayaran, 0 hitungan manual buat dapat laporan untung bulanan, dan 1 tugas per layar tanpa keputusan dobel. Ini target desain, bukan hasil pengukuran.

### 11. Hasil dan penutup
Tiga kartu di atas nunjukin hasil teknisnya: Rp0 per bulan karena jalan di paket gratis hosting-nya, target ukuran halaman di bawah 50 KB, dan 16 fitur di versi pertama. Halamannya dirender di server dan hampir gak pakai JavaScript, jadi tetap kebuka di sinyal lemah dan HP lama. Bagian bawah cuma penutup dengan nama dan alamat situsku.
