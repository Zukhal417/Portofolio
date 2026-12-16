---
title: "Studi Kasus SEO: Di Posisi Berapa Artikel Mulai Dapat Klik?"
seoTitle: "Di Posisi Berapa Artikel Mulai Dapat Klik?"
description: "Dari 399 artikel di 6 situs, CTR-nya cuma 0,52% dan cuma 90 artikel (22,6%) dapat minimal satu klik. Klik hampir hilang begitu posisi rata-ratanya lewat 20."
date: 2026-12-05
draft: false
tags:
  - Studi Kasus
  - SEO
  - Search Console
  - CTR
kategori:
  - seo
cover: /images/artikel/studi-kasus-ctr-posisi-artikel/01-ctr-per-posisi.svg
---

Di Search Console sering kelihatan pola "mulut buaya". Garis tayangan naik, garis klik datar di bawah. Artikelnya muncul di Google, tapi jarang diklik.

Aku penasaran sama satu hal: di posisi berapa artikel mulai dapat klik? Jadi aku cek hampir 400 artikel yang aku tulis buat 6 situs klien. Nama situsnya aku samarkan, cuma aku sebut niche-nya.

## Metode

Datanya dari export Google Search Console (jenis penelusuran Web), rentang 16 bulan terakhir sampai 30 November 2026. Artikelnya sendiri dilaporin antara 6 Juli dan 21 November 2026, jadi angka tiap artikel itu angka sejak dia muncul di Google sampai akhir November.

Daftar 438 URL artikel aku ambil dari laporan harian tim, lalu aku cocokin ke tab Halaman di export GSC tiap situs. Yang ketemu 399 URL. Sisanya 39 URL gak ada di tab Halaman.

Tiap artikel punya tayangan, klik, dan posisi rata-rata. Posisi rata-ratanya aku bulatin ke bilangan bulat terdekat, lalu aku kelompokin: posisi 1 sampai 3, 4 sampai 6, 7 sampai 10, 11 sampai 20, dan di atas 20.

Per kelompok aku hitung dua hal:

- **CTR kelompok** = total klik dibagi total tayangan semua artikel di kelompok itu. Bukan rata-rata CTR tiap artikel, karena artikel dengan 2 tayangan dan 1 klik bakal punya CTR 50% dan bikin rata-ratanya ngaco.
- **Porsi artikel yang dapat minimal 1 klik.**

Banyak artikel tayangannya cuma satu digit. Artikel kayak gitu jelas gak dapat klik, posisinya berapa pun. Jadi aku juga hitung ulang khusus artikel dengan tayangan 100 atau lebih. Buat hubungan posisi dengan CTR per artikel, aku pakai korelasi Spearman di artikel yang tayangannya 100 atau lebih, dengan uji permutasi 10.000 kali. Semua angka dihitung pakai skrip Python.

Satu catatan penting. Posisi di tab Halaman itu rata-rata posisi artikel di semua kueri yang memunculkannya, ditimbang pakai tayangan. Artikel dengan posisi 8 bisa aja posisi 3 di satu kueri dan posisi 40 di kueri lain. Jadi pengelompokan ini kasar.

## Hasil

**Klik artikel memang kecil.** Total 399 artikel dapat 84.855 tayangan dan 439 klik. CTR-nya 0,52%. Cuma 90 artikel (22,6%) yang dapat minimal satu klik. Sisanya, 309 artikel, belum pernah diklik sama sekali. Median tayangan per artikel cuma 19.

**CTR per kelompok posisi gak naik rapi.** Kelompok posisi 4 sampai 6 paling tinggi, 0,89%. Posisi 7 sampai 10 malah 0,44%, lebih rendah dari posisi 11 sampai 20 yang 0,62%. Yang jelas cuma satu: di atas posisi 20, CTR-nya jatuh ke 0,18%.

![Grafik CTR per kelompok posisi rata-rata](/images/artikel/studi-kasus-ctr-posisi-artikel/01-ctr-per-posisi.svg)

| Posisi rata-rata | Artikel | Tayangan | Klik | CTR kelompok | Dapat ≥1 klik |
|---|---|---|---|---|---|
| 1 sampai 3 | 11 | 113 | 0 | 0,00% | 0 (0,0%) |
| 4 sampai 6 | 65 | 18.751 | 167 | 0,89% | 15 (23,1%) |
| 7 sampai 10 | 141 | 52.390 | 228 | 0,44% | 43 (30,5%) |
| 11 sampai 20 | 70 | 4.523 | 28 | 0,62% | 16 (22,9%) |
| di atas 20 | 112 | 9.078 | 16 | 0,18% | 16 (14,3%) |

**Posisi 1 sampai 3 nol klik, tapi itu bukan karena posisinya.** 11 artikel di kelompok ini cuma dapat 113 tayangan total, median 3 tayangan per artikel. Artikel ini nangkring di atas buat kueri yang hampir gak ada yang nyari.

**Kalau tayangannya cukup, polanya lebih kelihatan.** Di artikel dengan tayangan 100 atau lebih, porsi yang dapat klik turun terus seiring posisi makin bawah: 10 dari 10 artikel (100%) di posisi 4 sampai 6, 30 dari 40 (75%) di posisi 7 sampai 10, 6 dari 10 (60%) di posisi 11 sampai 20, dan 9 dari 21 (42,9%) di atas posisi 20. Di posisi 1 sampai 3 gak ada artikel yang tayangannya sampai 100.

![Grafik porsi artikel yang dapat minimal satu klik per kelompok posisi](/images/artikel/studi-kasus-ctr-posisi-artikel/02-porsi-dapat-klik.svg)

**Per artikel, makin atas posisinya makin tinggi CTR-nya.** Di 81 artikel dengan tayangan 100 atau lebih, korelasi Spearman antara posisi rata-rata dan CTR ρ = −0,441 (p < 0,001). Tanda minus artinya angka posisi makin kecil (makin atas), CTR makin besar. Hubungannya sedang, bukan kuat.

**Ambangnya di sekitar posisi 20.** Artikel di 20 besar (posisi rata-rata 1 sampai 20) CTR-nya 0,56%. Artikel di bawahnya cuma 0,18%. Kalau dirinci lagi, posisi 21 sampai 30 masih dapat 0,37% (10 klik dari 2.697 tayangan). Lewat posisi 30, CTR tinggal 0,09% dan cuma 8,3% artikel yang pernah diklik.

**Dapat klik atau gak, lebih ditentuin jumlah tayangan.** Artikel dengan tayangan 1 sampai 9 yang dapat klik cuma 3,8%. Tayangan 10 sampai 99: 17,9%. Tayangan 100 sampai 999: 60,7%. Tayangan 1.000 ke atas: 90,0%. Dengan CTR rata-rata 0,52%, artikel butuh sekitar 193 tayangan dulu buat dapat satu klik.

![Grafik sebaran tayangan terhadap posisi rata-rata per artikel](/images/artikel/studi-kasus-ctr-posisi-artikel/03-sebaran-mulut-buaya.svg)

**Ada 8 artikel "mulut buaya".** Dari 31 artikel dengan tayangan 500 atau lebih, 8 cuma dapat 1 klik atau malah 0. Totalnya 9.199 tayangan (10,8% tayangan semua artikel) dan cuma 4 klik.

| Topik artikel | Tayangan | Klik | Posisi rata-rata |
|---|---|---|---|
| Arti mata minus 1 | 2.661 | 0 | 7,75 |
| Water heater listrik untuk industri | 1.668 | 0 | 46,46 |
| Apa itu lensa photochromic | 1.321 | 1 | 8,27 |
| Biaya LASIK mata | 836 | 1 | 30,12 |
| Kenapa mata bisa silinder | 808 | 0 | 14,64 |
| Air source heat pump | 698 | 1 | 52,92 |
| Gejala mata silinder | 656 | 0 | 7,52 |
| Pool heat pump | 551 | 1 | 40,55 |

## Diskusi

Jawaban jujurnya: di data ini, klik mulai muncul secara berarti kalau posisi rata-rata artikel ada di 20 besar. Di bawah posisi 20 klik makin jarang, dan lewat posisi 30 hampir gak ada. Tapi di dalam 20 besar, kelompok posisi gak bisa jadi patokan yang rapi. Posisi 7 sampai 10 CTR-nya lebih kecil dari posisi 11 sampai 20.

Penyebabnya kelihatannya campuran. Satu situs nyumbang 71,6% tayangan artikel, dan 75,0% tayangan situs itu ada di kelompok posisi 7 sampai 10. Kalau situs itu dikeluarin, CTR kelompoknya jadi turun rapi: 1,21% di posisi 4 sampai 6, 0,97% di 7 sampai 10, 0,89% di 11 sampai 20, dan 0,19% di atas 20. Jadi pola "makin atas makin banyak klik" itu ada, cuma ketutup sama satu situs besar.

Mulut buaya juga gak selalu soal posisi. Tiga artikel mulut buaya ada di posisi 7 sampai 8, alias masih halaman pertama. Topiknya pertanyaan pendek kayak arti minus 1 atau gejala silinder. Dugaanku, jawabannya udah kelihatan di halaman hasil Google, jadi orang gak perlu klik. Ini masih dugaan, karena data kueri per halaman gak ada di export ini. Satu artikel ada di posisi 14,64, alias halaman kedua. Empat sisanya ada di posisi 30 ke bawah. Itu lebih gampang dijelasin: tayangannya datang dari kueri yang artikelnya ada di halaman 3 atau lebih.

Buat kerja harian, ada dua pelajaran. Artikel yang posisi rata-ratanya lewat 20 belum layak diharepin klik. Fokusnya dorong dulu ke 20 besar, misalnya lewat tautan internal dan konten pendukung. Artikel yang udah di halaman pertama tapi tetep nol klik lebih butuh dicek judul dan deskripsinya, atau dicek apakah kuerinya memang tipe yang dijawab langsung di Google.

## Kesimpulan

Dari 399 artikel di 6 situs, CTR-nya 0,52% dan cuma 22,6% artikel yang pernah diklik. Klik mulai muncul secara berarti di posisi rata-rata 20 besar (CTR 0,56%), dan hampir hilang di bawahnya (0,18%, lalu 0,09% lewat posisi 30). Di dalam 20 besar, CTR per kelompok gak naik rapi, tapi per artikel tetap ada hubungan sedang antara posisi dan CTR (ρ = −0,441). Penentu terbesar artikel dapat klik atau gak justru jumlah tayangannya. Mulut buaya paling besar malah muncul di artikel halaman pertama yang topiknya pertanyaan pendek.

## Limitasi

1. Ini korelasi, bukan sebab-akibat. Posisi, topik, niche, dan umur artikel saling nyampur.
2. Posisi di tab Halaman itu rata-rata semua kueri yang memunculkan artikel, ditimbang tayangan. Artikel yang sama bisa di posisi 3 buat satu kueri dan posisi 50 buat kueri lain. Pengelompokan posisi di sini kasar.
3. Export tab Halaman maksimal 1.000 baris. Di dua situs tab Halamannya penuh 1.000 baris, jadi artikel dengan tayangan kecil bisa aja kepotong. Dari 438 URL, 39 gak ketemu di tab Halaman (rinciannya di Lampiran). Kemungkinan besar artikel itu belum pernah dapat tayangan, atau kepotong batas baris. Artikel yang gak ketemu gak ikut dihitung, jadi porsi artikel nol klik sebenarnya bisa lebih besar.
4. Satu situs nyumbang 71,6% tayangan artikel. CTR kelompok banyak ditarik sama situs itu.
5. Tanggal yang dipakai itu tanggal laporan, bukan tanggal terbit persis. Umur tiap artikel di Google juga beda-beda, jadi tayangannya gak sebanding satu sama lain.
6. Kelompok posisi 1 sampai 3 cuma 11 artikel dengan 113 tayangan, dan kelompok yang lebih rinci juga ada yang kecil. Angka di kelompok kecil gampang goyang.
7. Dugaan soal kueri yang dijawab langsung di Google belum dicek, karena export ini gak punya data kueri per halaman.

Studi berikutnya bisa narik data kueri per halaman lewat API Search Console, biar posisinya gak dirata-rata lintas kueri.

## Lampiran

Data per situs dari tab Halaman export GSC. Porsi tayangan = tayangan artikel situs itu dibagi total tayangan 399 artikel.

| Niche | Artikel dilaporin | Ketemu di tab Halaman | Tayangan | Klik | CTR | Dapat ≥1 klik | Porsi tayangan |
|---|---|---|---|---|---|---|---|
| Optik | 42 | 42 | 60.793 | 257 | 0,42% | 28 (66,7%) | 71,6% |
| Berita emas | 158 | 125 | 1.733 | 6 | 0,35% | 4 (3,2%) | 2,0% |
| Properti | 45 | 43 | 697 | 12 | 1,72% | 6 (14,0%) | 0,8% |
| Rental mobil | 117 | 113 | 4.875 | 38 | 0,78% | 24 (21,2%) | 5,7% |
| Pemanas air | 43 | 43 | 9.394 | 59 | 0,63% | 19 (44,2%) | 11,1% |
| Toko emas | 33 | 33 | 7.363 | 67 | 0,91% | 9 (27,3%) | 8,7% |
| **Total** | **438** | **399** | **84.855** | **439** | **0,52%** | **90 (22,6%)** | **100%** |

Kelompok posisi yang lebih rinci (posisi rata-rata dibulatkan):

| Posisi rata-rata | Artikel | Tayangan | Klik | CTR kelompok | Dapat ≥1 klik |
|---|---|---|---|---|---|
| 1 sampai 3 | 11 | 113 | 0 | 0,00% | 0 (0,0%) |
| 4 sampai 6 | 65 | 18.751 | 167 | 0,89% | 15 (23,1%) |
| 7 sampai 8 | 79 | 44.817 | 204 | 0,46% | 31 (39,2%) |
| 9 sampai 10 | 62 | 7.573 | 24 | 0,32% | 12 (19,4%) |
| 11 sampai 15 | 50 | 3.264 | 10 | 0,31% | 9 (18,0%) |
| 16 sampai 20 | 20 | 1.259 | 18 | 1,43% | 7 (35,0%) |
| 21 sampai 30 | 40 | 2.697 | 10 | 0,37% | 10 (25,0%) |
| 31 sampai 50 | 35 | 4.251 | 4 | 0,09% | 4 (11,4%) |
| di atas 50 | 37 | 2.130 | 2 | 0,09% | 2 (5,4%) |

Artikel per kelompok tayangan:

| Tayangan | Artikel | Total tayangan | Klik | CTR | Dapat ≥1 klik |
|---|---|---|---|---|---|
| 1 sampai 9 | 156 | 649 | 6 | 0,92% | 6 (3,8%) |
| 10 sampai 99 | 162 | 5.588 | 40 | 0,72% | 29 (17,9%) |
| 100 sampai 999 | 61 | 18.696 | 111 | 0,59% | 37 (60,7%) |
| 1.000 ke atas | 20 | 59.922 | 282 | 0,47% | 18 (90,0%) |
