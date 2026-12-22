---
title: "Menyamarkan Klien di Studi Kasus: Nama Situs, Gambar, dan Data Contoh"
seoTitle: "Cara Menyamarkan Klien di Studi Kasus Portofolio"
description: "Aturan yang aku pakai untuk menyamarkan klien di portofolio: niche ganti nama situs, kueri brand dibuang, logo di-blur, dan data di layar diganti data contoh."
date: 2027-01-03
draft: true
terbit_otomatis: true
tags:
  - Portofolio
  - Studi Kasus
  - Etika
kategori:
  - design
---

Tanggal 2 Desember 2026 pukul 07.43, aku meng-commit dua gambar yang isinya hampir sama persis dengan versi sebelumnya. Bedanya cuma beberapa kotak kecil yang sekarang buram.

Dua gambar itu sampul projek di beranda situs ini. Satu dari aplikasi pengelolaan kos, satu lagi dari redesign situs kursus bahasa Inggris. Yang di-blur adalah logo dan nama pemiliknya. Sampul itu pertama kali masuk repo 1 Desember pukul 13.40, jadi kurang lebih 18 jam nama mereka terpampang di portofolio yang baru naik sebelum akhirnya dibereskan.

Artikel ini kumpulan aturan menyamarkan klien yang sekarang aku pakai, dari nama situs sampai isi tangkapan layar. Karena topiknya penyamaran, contoh-contoh di sini juga tersamar. Beberapa bagian memang sengaja kabur.

## Kenapa repot menyamarkan

Situs ini portofolio, dan sebagian besar isinya kerja untuk pihak lain: artikel SEO untuk enam situs klien, situs dan aplikasi untuk lembaga kursus, dan aplikasi pengelolaan kos. Yang aku pamerkan adalah pekerjaanku, bukan identitas pemiliknya. Data Search Console situs-situs itu juga bukan milikku, walaupun aku yang mengolahnya.

Ada satu aturan dari rapat 4 Desember yang aku pegang untuk semua tulisan di situs ini: pakai data milik sendiri atau data publik, jangan membuka hubungan antarsitus yang aku pegang, dan jangan pakai data klien tanpa izin.

Bagian terakhir itu penting. Menyamarkan bukan pengganti izin. Nama situs bisa disembunyikan, tapi angka tayangan dan kliknya tetap data mereka. Dua urusan ini aku pisahkan: izin menentukan boleh atau tidaknya data dipakai, samaran menentukan seberapa jauh data itu bisa dilacak balik.

## Lapis 1: nama situs diganti niche

Di folder data untuk seri studi kasus enam situs, ada file README dengan aturan yang ditulis tegas: di portofolio, nama situs, URL, dan kueri brand wajib disamarkan. Penggantinya niche: optik, berita emas, properti, rental mobil, pemanas air, dan toko emas.

Itu yang kamu lihat di [studi kasus situs optik](/article/studi-kasus-artikel-situs-optik/). Kalimatnya sederhana, "Nama situsnya aku samarkan karena ini situs klien", lalu sisanya cukup menyebut "situs optik ini". Pembaca tetap dapat konteks yang dibutuhkan untuk membaca angkanya, yaitu jenis bisnis dan umur situsnya, tanpa tahu situs yang mana.

Untuk situs yang niche-nya sama, aku pakai huruf. Ada "situs kursus bahasa Inggris A" dan "situs kursus B", ada juga "situs aplikasi belajar". Hurufnya gak ada artinya, cuma pembeda.

Yang ikut dilarang bukan cuma nama dan domain. Daftarnya lebih panjang:

- URL lengkap dan slug halaman
- nama program atau produk yang khas milik klien
- akun media sosial
- tagline atau sapaan yang memuat nama brand

Slug sering terlewat. Kalau aku menulis slug halaman latihan soal milik sebuah situs kursus, siapa pun bisa menempelkannya di kolom pencarian dan menemukan situsnya dalam beberapa detik. Slug memang terlihat seperti teks teknis biasa, tapi isinya alamat.

## Lapis 2: kueri brand dibuang

Studi kasus SEO hampir selalu memuat contoh kueri. Masalahnya, kueri brand adalah nama situs dalam bentuk lain. Begitu ada kueri "nama toko + cabang" di tabel, samaran di paragraf atas jadi sia-sia.

Jadi di [studi kasus klaster topik](/article/studi-kasus-klaster-topik-artikel/), kueri brand aku buang sebelum memilih contoh. Yang ditampilkan cuma kueri umum seperti "kacamata untuk wajah bulat", yang bisa muncul di situs optik mana pun.

Nama program khas klien juga gak boleh muncul, termasuk kalau dia nyelip di dalam kueri. Secara teknis memang bukan nama situs, tapi nama program yang unik cukup untuk menunjuk satu lembaga.

## Lapis 3: logo dan nama di gambar di-blur

Kembali ke dua sampul tadi. Di sampul aplikasi kos, yang di-blur cuma satu kotak di pojok kiri atas, tempat logo dan nama kos.

Sampul situs kursus lebih rumit. Ada tiga kotak. Pertama logo di navbar. Kedua logo kecil di sebuah kartu kosakata harian. Ketiga sebuah label sapaan di bagian atas halaman, yang kalimatnya memuat sebagian nama brand. Kotak ketiga ini yang paling gampang terlewat, karena bentuknya teks biasa, bukan logo. Copywriting juga bisa membawa nama klien.

Kotak kedua sempat salah ukuran. Blur pertama kebesaran dan ikut mengaburkan tulisan di bawah logo, padahal tulisan itu gak perlu disembunyikan. Kotaknya lalu diperkecil dari 120 × 46 piksel jadi 102 × 28 piksel. Blur-nya sendiri Gaussian dengan radius 9 sampai 10 piksel, dibuat pakai skrip Python kecil, lalu gambarnya disimpan ulang sebagai JPG.

Kenapa blur, bukan dipotong? Menurutku, yang dipamerkan di projek desain adalah tata letaknya. Kalau navbar dipotong, separuh pekerjaannya ikut hilang. Blur menyisakan bentuk dan posisi logo, cukup untuk menunjukkan desainnya, tapi namanya gak terbaca.

Di halaman projek lain, blur dipakai untuk hal yang lebih sensitif dari logo. Ada data akun dan isi pesan di projek otomasi pembayaran dan dashboard pendukungnya. Ada nama brand di tangkapan layar aplikasi belajar dari YouTube. Ada juga nama stream di admin GA4 untuk dua projek pelacakan lead. Totalnya lima halaman projek yang menyebut blur di keterangannya.

Kata "menyebut" itu sengaja. Halaman projek di sini punya teks pendamping untuk modul gambarnya (susunannya ada di [catatan struktur halaman studi kasus](/article/struktur-halaman-studi-kasus/)), dan di teks itu, entah di paragraf pembuka atau di penjelasan gambar, aku tulis terang-terangan bahwa sebagian gambar di-blur. Tanpa kalimat itu, kotak buram bisa dikira gambar rusak, atau malah bikin orang penasaran.

Ada dua salinan yang perlu diingat setiap kali gambar di-blur.

Yang pertama gambar pratinjau link. Gambar `og:image` untuk halaman projek di situs ini dibuat dari sampul atau modul pertama studi kasusnya, lewat skrip yang aku jalankan 16 Desember (detailnya di [artikel soal gambar pratinjau link](/article/open-graph-gambar-pratinjau-link/)). Karena dibuat setelah 2 Desember, pratinjaunya ikut tersamar. Kalau urutannya terbalik, versi tanpa blur bakal tetap beredar setiap kali link projeknya dibagikan.

Yang kedua riwayat Git. Commit baru gak menghapus versi lama dari riwayat. Di repo publik, file sebelum di-blur tetap bisa dibuka lewat commit lamanya. Jadi aturan yang paling aman: samarkan gambar sebelum commit pertama, bukan sesudahnya.

## Lapis 4: data contoh di tangkapan layar

Untuk layar aplikasi, blur sering gak cukup. Tabel penghuni kos atau daftar peserta tes isinya nama dari atas sampai bawah. Kalau semuanya di-blur, yang tersisa gambar buram dengan sedikit garis tabel.

Jadi untuk aplikasi, aku pakai data contoh. Ada enam halaman projek di sini yang menyatakan itu. Di aplikasi tes penempatan, keterangannya berbunyi "Nama dan email di semua layar itu data contoh, bukan data calon siswa beneran." Halaman audit bebannya memakai kalimat serupa. Di aplikasi ERP dan kasir untuk lembaga kursus, yang diganti nama, email, dan angka. Aplikasi kos dan design system-nya juga memakai data contoh, begitu pula aplikasi latihan shadowing. Untuk aplikasi belajar dari YouTube, tangkapan layarnya diambil dari aplikasi yang jalan di laptop dengan akun demo dan tiga video publik.

Data contoh punya kelebihan yang gak dimiliki blur: layarnya tetap terbaca, dan desainnya kelihatan bekerja dengan isi yang realistis. Nama yang panjang, angka jutaan, status telat bayar, semuanya tetap tampil.

Syaratnya, data contoh harus benar-benar karangan. Menurutku, mengambil nama asli lalu mengganti satu huruf bukan data contoh. Itu data asli yang disamarkan setengah hati.

## Yang tetap gak bisa disembunyikan

Aku gak mau pura-pura samaran ini sempurna.

Orang yang kenal klienku mungkin tetap bisa menebak. Niche, rentang tanggal, jumlah artikel, dan bentuk grafiknya, kalau digabung, bisa cocok dengan apa yang mereka tahu. Samaran ini melindungi dari orang asing yang iseng mencari, bukan dari orang dalam. Karena itu urusan izin tetap jalan sendiri.

Ada juga sisi yang gak kelihatan pembaca. Folder data di laptopku, misalnya folder hasil export Search Console, namanya masih memuat nama asli. Itu gak masalah selama path-nya gak ikut dikutip di artikel atau ikut terfoto di tangkapan layar terminal. Waktu menulis artikel ini pun ada beberapa path yang aku tahan supaya gak ikut masuk.

## Cek sebelum terbit

Sebelum artikel studi kasus terbit, urutan cek yang aku pakai sekarang begini:

1. Cari nama situs, domain, dan singkatan klien di file artikel pakai `grep`. Hasil yang diharapkan nol.
2. Buka setiap gambar di ukuran penuh, bukan cuma pratinjau kecilnya. Logo sering kecil, ada di footer, favicon tab, atau watermark.
3. Periksa nama file gambar dan teks `alt`. Dua-duanya ikut terbaca mesin pencari.
4. Setelah build, buka gambar pratinjau link halaman itu.
5. Pastikan versi gambar yang belum disamarkan gak pernah masuk commit.

Artikel ini juga lewat urutan yang sama.

Kalau kamu lagi menyusun portofolio dari kerja untuk klien dan bingung sampai mana hasilnya aman ditampilkan, aku bisa bantu memilah mana yang perlu disamarkan dan bagaimana caranya tanpa menghilangkan isi pekerjaannya.
