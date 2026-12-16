---
title: "Studi Kasus SEO: Apakah Artikel Lebih Panjang Dapat Tayangan Lebih Banyak?"
seoTitle: "Artikel Lebih Panjang, Tayangan Lebih Banyak?"
description: "Dari 396 artikel di 6 situs, korelasi jumlah kata dan tayangan cuma ρ = 0,226, dan praktis nol (ρ = 0,003) antar artikel 800+ kata di situs yang sama."
date: 2026-12-04
draft: false
tags:
  - Studi Kasus
  - SEO
  - Search Console
  - Panjang Artikel
kategori:
  - seo
cover: /images/artikel/studi-kasus-panjang-artikel-vs-tayangan/01-tayangan-per-kelompok.svg
---

Sepanjang Juli sampai November 2026, aku nulis 438 artikel buat 6 situs klien. Panjangnya beda-beda, dari sekitar 300 sampai 1.585 kata.

Pertanyaannya: artikel yang lebih panjang dapat tayangan lebih banyak gak? Nama situsnya aku samarkan karena ini situs klien. Aku cuma pakai label niche: optik, berita emas, properti, rental mobil, pemanas air, dan toko emas.

## Metode

Daftar 438 URL artikel aku ambil dari laporan harian tim, lengkap dengan tanggal lapor dan jumlah kata. Median jumlah katanya 1.133.

Tiga artikel jumlah katanya di bawah 300 (109, 118, dan 127 kata). Angka itu kemungkinan salah parse, jadi aku keluarin. Sisanya 435 artikel, median 1.135 kata.

Tiap URL aku cocokin ke tab Halaman di export Google Search Console (jenis penelusuran Web, rentang 16 bulan terakhir, diexport 2 Desember 2026). Dari tab itu aku ambil tayangan, klik, dan posisi rata-rata tiap artikel.

Karena tayangan per artikel miring banget (sedikit artikel pegang sebagian besar tayangan), aku pakai korelasi Spearman, bukan Pearson. Spearman ngebandingin urutan, jadi gak gampang ketarik satu dua artikel yang meledak.

Analisisnya tiga lapis:

1. Korelasi Spearman jumlah kata dengan tayangan, klik, dan posisi, semua situs digabung.
2. Perbandingan per kelompok panjang (di bawah 800, 800 sampai 1.199, 1.200 sampai 1.599, dan 1.600 kata ke atas) plus per kuartil.
3. Kontrol efek situs. Ranking jumlah kata dan tayangan aku hitung di dalam tiap situs dulu, baru digabung. Jadi yang dibandingin artikel dengan tetangganya sendiri, bukan artikel situs kecil dengan artikel situs besar. Aku juga cek korelasi parsial dengan posisi dan umur artikel (hari sejak tanggal lapor sampai 30 November 2026).

Nilai p dihitung pakai aproksimasi t. Semua angka dihitung pakai skrip Python yang bisa dijalankan ulang.

## Hasil

**396 dari 435 artikel (91,0%) ketemu di tab Halaman.** 39 artikel gak ada barisnya. Tab Halaman maksimal 1.000 baris, dan 2 dari 6 situs mentok di angka itu. Jadi artikel yang gak ada barisnya artinya tayangannya di bawah ambang export atau memang belum dapat tayangan. Aku gak nganggep itu 0 di analisis utama.

Yang gak cocok ini condong ke artikel pendek dan baru. Median jumlah katanya 390, sedangkan yang cocok 1.147. Median umurnya 32 hari, yang cocok 65,5 hari. 21 dari 39 artikel itu ada di kelompok di bawah 800 kata.

**Tayangannya miring banget.** 396 artikel itu total dapat 84.584 tayangan dan 433 klik. Median tayangan per artikel cuma 19, tapi rata-ratanya 213,6. 10% artikel teratas (39 artikel) pegang 83,7% tayangan. Cuma 89 artikel yang dapat minimal satu klik.

**Sekilas, artikel panjang memang menang.** Korelasi Spearman jumlah kata dengan tayangan ρ = 0,226 (p < 0,001). Dengan klik ρ = 0,135 (p = 0,007). Positif dan signifikan, tapi lemah.

**Bedanya cuma antara "pendek banget" dan "panjang".** Artikel di bawah 800 kata mediannya cuma 5 tayangan. Kelompok 800 sampai 1.199 kata mediannya 27, dan kelompok 1.200 sampai 1.599 kata malah turun ke 23. Kelompok 1.600 kata ke atas kosong, gak ada artikelnya.

![Grafik median tayangan per kelompok panjang artikel](/images/artikel/studi-kasus-panjang-artikel-vs-tayangan/01-tayangan-per-kelompok.svg)

| Kelompok | Artikel cocok | Gak cocok | Median tayangan | Median posisi | CTR gabungan | Artikel berklik |
|---|---|---|---|---|---|---|
| Di bawah 800 kata | 82 | 21 | 5 | 9,5 | 0,17% | 2,4% |
| 800 sampai 1.199 kata | 181 | 12 | 27 | 10,2 | 0,50% | 30,4% |
| 1.200 sampai 1.599 kata | 133 | 6 | 23 | 10,1 | 0,56% | 24,1% |
| 1.600 kata ke atas | 0 | 0 | | | | |

Median klik di ketiga kelompok sama-sama 0.

**Datanya bolong di tengah.** Gak ada satu pun artikel di rentang 500 sampai 999 kata. Ada 103 artikel di bawah 500 kata, sisanya 332 artikel 1.000 kata ke atas. Jadi "kelompok pendek" di sini isinya artikel sekitar 300 sampai 500 kata.

![Grafik sebaran jumlah kata dan tayangan per artikel](/images/artikel/studi-kasus-panjang-artikel-vs-tayangan/02-sebaran-kata-tayangan.svg)

Pola yang sama kelihatan kalau dibagi per kuartil. Cuma kuartil pertama yang beda, karena isinya artikel pendek:

| Kuartil | Rentang kata | Artikel | Median tayangan | Median posisi |
|---|---|---|---|---|
| Q1 | 301 sampai 1.032 | 99 | 5 | 9,5 |
| Q2 | 1.035 sampai 1.147 | 100 | 28 | 11,4 |
| Q3 | 1.148 sampai 1.241 | 98 | 26 | 9,9 |
| Q4 | 1.243 sampai 1.555 | 99 | 21 | 9,9 |

**Artikel pendek cuma ada di 2 dari 6 situs, dan topiknya lain.** Semua 103 artikel di bawah 800 kata bertopik emas. 77 di antaranya soal harga emas, dan 41 berupa update harga bertanggal. Artikel 800 kata ke atas tersebar di keenam situs. Jadi perbandingan pendek lawan panjang di atas sebenarnya juga ngebandingin situs dan jenis konten.

**Setelah efek situs dikontrol, korelasinya menyusut.** Kalau ranking dihitung di dalam tiap situs, korelasi jumlah kata dengan tayangan turun ke ρ = 0,122 (p = 0,016). Dengan klik ρ = 0,063 dan gak signifikan (p = 0,216). Kalau dihitung per situs, 5 situs arahnya positif dan 1 negatif, tapi gak ada satu pun yang korelasi tayangannya tembus p < 0,05. Angka per situs ada di Lampiran.

**Di antara artikel 800 kata ke atas, panjang gak ngaruh.** Ini 314 artikel dengan rentang 1.005 sampai 1.555 kata. Korelasinya dengan tayangan di dalam situs ρ = 0,003 (p = 0,953), dan dengan klik ρ = -0,016 (p = 0,774). Artikel 1.400 kata gak lebih laku dari artikel 1.100 kata.

![Grafik korelasi Spearman gabungan, di dalam situs, dan di dalam situs untuk artikel 800 kata ke atas](/images/artikel/studi-kasus-panjang-artikel-vs-tayangan/03-korelasi-dalam-situs.svg)

**Panjang artikel gak berhubungan dengan posisi.** Korelasi jumlah kata dengan posisi rata-rata ρ = -0,010 (p = 0,837) kalau digabung, dan ρ = -0,038 (p = 0,449) di dalam situs. Artikel panjang gak nangkring lebih tinggi.

**Kontrol posisi dan umur gak ngubah banyak.** Artikel yang lebih panjang cenderung lebih baru (ρ = -0,183 di dalam situs, p < 0,001). Tapi setelah posisi dan umur dikontrol, korelasi jumlah kata dengan tayangan di dalam situs tetap ρ = 0,130 (p = 0,010). Dengan klik ρ = 0,039 (p = 0,447).

**Kalau artikel yang gak cocok dianggap 0, korelasinya naik dikit.** Dengan 435 artikel, ρ tayangan jadi 0,286 dan ρ klik 0,160 (dua-duanya p < 0,001). Naiknya wajar, karena lebih dari separuh artikel yang gak cocok (21 dari 39) itu artikel pendek.

## Diskusi

Jawaban singkatnya: artikel lebih panjang dapat tayangan lebih banyak, tapi cuma kalau "pendek" artinya sekitar 300 sampai 500 kata. Begitu artikelnya udah di atas 1.000 kata, nambah panjang gak ada hubungannya lagi dengan tayangan, klik, atau posisi.

Korelasi gabungan ρ = 0,226 itu juga sebagian besar efek situs. Artikel pendek cuma ada di dua situs niche emas, dan kebanyakan isinya soal harga emas. Update harga bertanggal cuma relevan beberapa hari. Beda median tayangan antar situs (dari 4 sampai 781) jauh lebih lebar daripada beda antar kelompok panjang (dari 5 sampai 27). Situs mana artikel itu terbit lebih nentuin tayangan daripada panjangnya.

Di dua situs yang punya artikel pendek dan panjang sekaligus, artikel panjangnya memang median tayangannya sedikit lebih tinggi (rinciannya di Lampiran). Tapi topiknya juga beda. Artikel pendeknya kebanyakan soal harga emas, sedangkan artikel panjangnya lebih ke topik penjelasan, misalnya cara investasi atau hukum jual beli emas. Dari data ini aku gak bisa misahin efek panjang dari efek jenis konten.

Buat klik, sinyalnya lebih lemah lagi. Median klik di semua kelompok 0, dan korelasinya hilang setelah efek situs dikontrol.

Buat praktik, aku gak akan ngejar jumlah kata. Di data ini, artikel sekitar 1.000 sampai 1.200 kata udah dapat tayangan sebanyak artikel yang lebih panjang. Waktu yang tadinya buat manjangin artikel lebih baik dipakai buat milih topik yang dicari orang, ngerapiin judul, dan nambah tautan internal.

## Kesimpulan

Dari 396 artikel di 6 situs, jumlah kata berkorelasi lemah dengan tayangan (ρ = 0,226) dan klik (ρ = 0,135). Korelasi itu datang dari jarak antara artikel 300 sampai 500 kata dengan artikel di atas 1.000 kata, yang juga beda situs dan beda jenis konten. Di antara artikel 800 kata ke atas di situs yang sama, korelasinya praktis nol (ρ = 0,003). Panjang artikel juga gak berhubungan dengan posisi. Artikel lebih panjang gak otomatis dapat tayangan lebih banyak.

## Limitasi

1. Korelasi bukan sebab-akibat. Topik, niat pencarian, otoritas situs, dan tautan internal gak aku kontrol.
2. Tab Halaman di export GSC maksimal 1.000 baris, dan 2 situs mentok di batas itu. 39 artikel gak ada barisnya, jadi tayangannya gak diketahui pasti. Aku keluarin dari analisis utama dan cuma pakai sebagai uji sensitivitas (dianggap 0).
3. Jumlah kata gak nyebar rata. Gak ada artikel 500 sampai 999 kata, gak ada yang di atas 1.600 kata, dan semua artikel pendek dari 2 situs niche emas. Kesimpulan ini cuma berlaku di rentang yang ada datanya.
4. Tanggal yang dipakai itu tanggal laporan, bukan tanggal terbit persis, dan belum tentu sama dengan tanggal Google pertama kali ngindeks.
5. Umur artikel beda-beda, dari beberapa hari sampai hampir 5 bulan. Tayangan yang dipakai total 16 bulan, jadi artikel yang lebih lama punya waktu lebih banyak buat ngumpulin tayangan. Aku udah coba kontrol umur, tapi kontrolnya kasar.
6. Jumlah kata diambil dari laporan tim dan 3 di antaranya jelas salah parse. Bisa jadi ada salah hitung lain yang gak kelihatan.
7. Tayangan per artikel kecil (median 19), jadi banyak nilai seri dan angka per situs gampang goyang.

Studi berikutnya bisa ngebandingin artikel dengan topik yang sama tapi panjang beda di satu situs, biar efek jenis konten gak ikut campur.

## Lampiran

Angka per situs, cuma artikel yang cocok ke tab Halaman (kecuali kolom "Artikel valid" dan "Baris Halaman"). ρ = Spearman jumlah kata dengan tayangan atau klik.

| Situs | Artikel valid | Cocok | Baris Halaman | Rentang kata | Median kata | Median tayangan | Median klik | Median posisi | ρ tayangan (p) | ρ klik (p) |
|---|---|---|---|---|---|---|---|---|---|---|
| Optik | 42 | 42 | 78 | 1.018 sampai 1.308 | 1.169,5 | 781 | 2 | 7,8 | -0,170 (0,282) | -0,162 (0,305) |
| Berita emas | 158 | 125 | 183 | 301 sampai 1.408 | 414 | 4 | 0 | 10,0 | 0,175 (0,050) | 0,034 (0,708) |
| Properti | 44 | 42 | 52 | 1.011 sampai 1.418 | 1.149,5 | 9 | 0 | 9,0 | 0,133 (0,400) | -0,112 (0,480) |
| Rental mobil | 117 | 113 | 1.000 | 1.016 sampai 1.555 | 1.269 | 19 | 0 | 11,7 | 0,084 (0,374) | -0,046 (0,627) |
| Pemanas air | 42 | 42 | 295 | 1.021 sampai 1.387 | 1.119,5 | 128 | 0 | 15,2 | 0,211 (0,180) | 0,453 (0,003) |
| Toko emas | 32 | 32 | 1.000 | 329 sampai 1.377 | 417,5 | 35 | 0 | 9,2 | 0,294 (0,102) | 0,459 (0,008) |

Dua situs yang punya artikel pendek (di bawah 800 kata) dan panjang (800 kata ke atas) sekaligus:

| Situs | Kelompok | Artikel cocok | Gak cocok | Median tayangan | Median klik | Median posisi | Median umur (hari) |
|---|---|---|---|---|---|---|---|
| Berita emas | Pendek | 65 | 21 | 4 | 0 | 9,5 | 76 |
| Berita emas | Panjang | 60 | 12 | 6 | 0 | 16,8 | 61,5 |
| Toko emas | Pendek | 17 | 0 | 28 | 0 | 9,5 | 135 |
| Toko emas | Panjang | 15 | 0 | 44 | 1 | 8,3 | 135 |
