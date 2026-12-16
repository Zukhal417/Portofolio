---
title: "Studi Kasus SEO: Kenapa 86 Artikel Harga Emas Harian Cuma Dapat 488 Tayangan?"
seoTitle: "86 Artikel Harga Emas Harian Cuma Dapat 488 Tayangan"
description: "86 artikel harga emas harian cuma dapat 488 tayangan dan 1 klik dalam 121 hari: rata-rata 5,7 per artikel, sepertiga artikel edukasi di situs yang sama."
date: 2026-12-07
draft: false
tags:
  - Studi Kasus
  - SEO
  - Search Console
  - Strategi Konten
kategori:
  - seo
cover: /images/artikel/studi-kasus-artikel-harga-emas-harian/01-tayangan-per-artikel.svg
---

Ini studi kasus kegagalan. Dari 30 Juli sampai 18 November 2026, aku nulis 158 artikel buat sebuah situs berita emas. Hampir tiap hari polanya sama: satu artikel harga emas yang pendek, satu artikel edukasi yang panjang.

Hasilnya jauh dari harapan. Seluruh situs cuma dapat 2.224 tayangan dan 9 klik dalam empat bulan. Artikel harga harian, yang jumlahnya lebih dari separuh, justru paling sepi. Nama situsnya aku samarkan karena ini situs klien.

Awalnya aku kira ceritanya "158 artikel harga harian dapat sekitar 2.400 tayangan". Setelah dihitung ulang, angkanya beda. 158 itu semua artikel, yang harga harian cuma 86. Angka sekitar 2.400 itu total tab Halaman (2.370), bukan tayangan artikel harga harian.

## Metode

Datanya dari export Google Search Console (jenis penelusuran Web) dengan filter 16 bulan. Tapi data situs ini baru ada mulai 2 Agustus 2026, jadi periodenya efektif 121 hari, 2 Agustus sampai 30 November 2026.

Daftar 158 URL artikel aku ambil dari laporan harian tim, lengkap dengan tanggal lapor dan jumlah kata. Tiap URL aku cocokin ke tab Halaman.

Buat misahin artikel harga harian, aku pakai dua aturan:

1. **Harian bertanggal.** Slug-nya persis berpola harga-emas-tanggal-bulan-tahun, misalnya harga emas 15 September 2026. Ada 24 artikel.
2. **Harga pendek tanpa tanggal.** Sisanya yang di bawah 600 kata. Slug aja gak cukup, karena ada artikel edukasi panjang yang slug-nya juga berisi "harga" atau "hari ini". Jumlah kata lebih tegas: semua artikel pendek 301 sampai 426 kata, semua artikel panjang 1.005 sampai 1.408 kata, dan gak ada satu pun di antaranya. Ada 62 artikel. 57 di antaranya slug-nya berisi kata kayak harga, hari ini, gram, naik, turun, atau update.

Gabungan dua kelompok itu (86 artikel) aku sebut artikel harga harian. Polanya memang harian: 86 artikel pendek itu jatuh di 86 hari lapor yang beda, satu artikel per hari. Sisanya, 72 artikel di atas 1.000 kata, aku sebut artikel edukasi.

Artikel yang gak ada di tab Halaman aku hitung 0 tayangan. Posisi rata-rata per kelompok aku hitung pakai bobot tayangan. Semua angka dihitung pakai skrip Python dari file export.

## Hasil

**Seluruh situsnya sepi.** Dalam 121 hari, situs ini dapat 2.224 tayangan dan 9 klik (CTR 0,40%). Tab Halaman cuma berisi 183 baris, totalnya 2.370 tayangan. Dari situ, 158 artikel nyumbang 1.733 tayangan dan 6 klik.

**Artikel harga harian paling sepi.** 86 artikel harga harian cuma dapat 488 tayangan dan 1 klik. Rata-ratanya 5,7 tayangan per artikel, mediannya 2,5. Artikel edukasi rata-rata dapat 17,3 tayangan, 3,0 kali lipat. Jumlah artikel harga harian 54,4% dari semua artikel, tapi tayangannya cuma 28,2%.

![Grafik rata-rata tayangan per artikel untuk artikel harian bertanggal, harga pendek, dan edukasi](/images/artikel/studi-kasus-artikel-harga-emas-harian/01-tayangan-per-artikel.svg)

| Kelompok | Artikel | Ada di tab Halaman | Tayangan | Klik | Rata-rata per artikel | Median | Posisi rata-rata |
|---|---|---|---|---|---|---|---|
| Harian bertanggal | 24 | 20 | 176 | 0 | 7,3 | 4,0 | 10,0 |
| Harga pendek tanpa tanggal | 62 | 45 | 312 | 1 | 5,0 | 2,0 | 37,9 |
| Total artikel harga harian | 86 | 65 | 488 | 1 | 5,7 | 2,5 | 27,8 |
| Edukasi | 72 | 60 | 1.245 | 5 | 17,3 | 5,0 | 20,6 |

**Rata-ratanya masih ketolong satu artikel.** Di kelompok bertanggal, artikel harga 15 September dapat 96 tayangan, atau 54,5% dari total kelompoknya. Tanpa artikel itu, rata-rata artikel bertanggal tinggal 3,5. Di edukasi, satu artikel soal harga emas 8 karat dapat 572 tayangan di posisi 7,8. Tanpa itu, rata-rata edukasi tinggal 9,5. Angka itu masih sekitar dua kali rata-rata artikel harga harian tanpa artikel teratasnya (4,6).

**Sebagian besar artikel harga harian nyaris tanpa tayangan.** 21 dari 86 artikel harga harian gak muncul sama sekali di tab Halaman. 40 lainnya cuma dapat 1 sampai 4 tayangan. Cuma 3 artikel yang tembus 20 tayangan. Di edukasi, 17 dari 72 artikel tembus 20 tayangan.

![Grafik sebaran tayangan per artikel di tiap kelompok](/images/artikel/studi-kasus-artikel-harga-emas-harian/02-sebaran-tayangan.svg)

**Kueri "harga emas hari ini" gak kepegang.** Di tab Kueri, aku buang 2 kueri navigasional (brand) dan 7 kueri artefak, misalnya teks yang berisi koma atau operator "site:". Sisanya 307 kueri. Kueri berisi "hari ini" tanpa tanggal ada 55, totalnya 106 tayangan dengan posisi rata-rata 71,3. Cuma 1 yang masuk 10 besar.

| Kueri | Tayangan | Klik | Posisi |
|---|---|---|---|
| cek harga emas hari ini | 12 | 0 | 79,58 |
| harga beli emas hari ini | 10 | 0 | 61,40 |
| info harga emas hari ini | 7 | 0 | 65,14 |
| harga emas hari ini naik atau turun | 6 | 0 | 70,67 |
| harga emas hari ini | 3 | 1 | 68,67 |
| harga jual emas hari ini | 3 | 0 | 58,33 |
| harga emas | 1 | 0 | 94,00 |

**Kueri bertanggal posisinya bagus, tapi pencarinya sedikit.** Ada 18 kueri yang berisi tanggal, kayak "harga emas 15 september 2026". Posisi rata-ratanya 12,1, dan 12 di antaranya masuk 10 besar. Tapi totalnya cuma 31 tayangan. 8 kueri di antaranya soal 15 September (21 tayangan, posisi 6 sampai 11).

Export Kueri gak nyambungin kueri ke halaman. Jadi aku gak bisa mastiin halaman mana yang muncul buat tiap kueri. Dugaanku, kueri "hari ini" di posisi 60 sampai 80 itu kebanyakan dimunculin halaman harga emas hari ini yang tanpa tanggal (81 tayangan, posisi 69,0). Kueri 15 September cocok sama artikel 15 September (posisi 9,1).

**Artikel nambah, tayangan gak ikut naik.** Jumlah artikel yang dilaporkan naik dari 15 di minggu pertama Agustus jadi 158 di pertengahan November. Tayangan mingguan seluruh situs justru turun, dari 291 di minggu pertama ke kisaran 80 sampai 110 sejak Oktober. Per bulan: Agustus 816, September 515, Oktober 443, November 450 tayangan.

![Grafik tayangan mingguan seluruh situs dan jumlah artikel kumulatif](/images/artikel/studi-kasus-artikel-harga-emas-harian/03-tayangan-mingguan.svg)

**Halaman demo tema ikut kebaca.** 11 halaman demo bawaan tema, kebanyakan berbahasa Inggris, dapat 282 tayangan, atau 11,9% dari tab Halaman. Satu halaman demo soal rumah unik di Inggris dapat 263 tayangan di posisi 70,6. Itu lebih banyak dari artikel harga harian mana pun.

## Diskusi

Data ini gak bisa buktiin penyebabnya. Yang bisa aku lakuin cuma ngajuin dugaan yang paling cocok sama pola datanya.

**Dugaan 1: konten tipis dan berulang.** Median artikel harga harian 356 kata, artikel edukasi 1.154 kata. Isinya kemungkinan besar mirip dari hari ke hari: angka harga plus sedikit konteks. Google punya sedikit alasan buat milih halaman ini dibanding halaman lain yang isinya sama.

**Dugaan 2: kalah sama situs besar dan data real-time.** Kueri "harga emas hari ini" biasanya dikuasai situs berita besar, situs resmi penjual emas, dan halaman dengan harga yang update terus. Situs baru dengan 9 klik dalam empat bulan susah masuk ke situ. Posisi 60 sampai 80 di kueri itu cocok sama gambaran ini.

**Dugaan 3: umur URL pendek.** Artikel bertanggal cuma relevan di sekitar tanggalnya. Posisinya lumayan (rata-rata 10,0), tapi semua kueri bertanggal cuma ngasih 31 tayangan. Begitu tanggalnya lewat, hampir gak ada yang nyari lagi. Kenapa artikel 15 September lebih ramai dari yang lain, data ini gak bisa jelasin.

**Dugaan 4: kanibal antar URL.** 27 dari 62 artikel harga tanpa tanggal slug-nya ngarah ke maksud yang sama: harga emas hari ini, terkini, terbaru, sekarang, saat ini, update, atau cek harga. Ditambah 24 artikel bertanggal. Jadi ada puluhan URL di situs yang sama yang rebutan satu jenis kueri. Bisa jadi sinyalnya kepecah, dan gak ada satu halaman pun yang cukup kuat.

Sebaliknya, artikel yang paling jalan justru topik evergreen: harga emas 8 karat (572 tayangan, posisi 7,8), emas tua berapa karat (77), dan emas bisa berkarat (39). Jawabannya gak berubah tiap hari.

Sebagai pembanding, di [situs optik](/article/studi-kasus-artikel-situs-optik/) 42 artikel dapat 60.793 tayangan, rata-rata 1.447 per artikel. Di situs berita emas ini rata-ratanya 11 per artikel. Niche-nya beda, jadi ini bukan perbandingan apel ke apel, tapi selisihnya kebangetan.

Pelajaran yang aku ambil:

- Di situs baru, jangan habisin separuh jatah artikel buat update harga harian. Lebih masuk akal bikin satu halaman harga di URL tetap yang terus diperbarui, biar sinyalnya numpuk di satu tempat.
- Pakai jatah artikelnya buat topik evergreen yang kuerinya stabil.
- Bersihin halaman demo tema sebelum mulai produksi konten.
- Cek data GSC tiap bulan. Tayangan yang gak naik udah kelihatan dari September, tapi formatnya jalan terus sampai November. Itu salahku.

## Kesimpulan

86 artikel harga emas harian di situs berita emas cuma dapat 488 tayangan dan 1 klik dalam 121 hari. Rata-ratanya 5,7 tayangan per artikel, sepertiga artikel edukasi di situs yang sama (17,3). Di kueri "harga emas hari ini" dan variasinya, situs ini cuma muncul di posisi 60 sampai 80. Buat situs baru di niche ini, format artikel harga harian gak jalan. Penyebab pastinya belum terbukti. Konten tipis, persaingan berat, umur URL pendek, dan kanibal antar URL semuanya cocok sama pola datanya.

## Limitasi

1. Cuma satu situs, situsnya baru, dan datanya cuma 121 hari.
2. Ini perbandingan observasional. Selisih harian dan edukasi belum tentu karena formatnya. Topik, panjang, dan waktu terbitnya ikut beda. Korelasi bukan sebab-akibat.
3. Semua penyebab di bagian Diskusi itu dugaan, bukan hasil uji.
4. Artikel yang gak ada di tab Halaman aku hitung 0 tayangan. Export Halaman dibatasi 1.000 baris, jadi artikel yang gak muncul belum tentu 0. Di sini tab Halaman cuma 183 baris, jauh di bawah batas, jadi kemungkinan besar memang 0, tapi belum pasti.
5. Tab Kueri (juga maks 1.000 baris) cuma nangkep 837 tayangan, 37,6% dari total situs. Sisanya kueri yang dianonimkan Google. Export Kueri juga gak nyambungin kueri ke halaman.
6. Tanggal yang dipakai itu tanggal laporan, bukan tanggal terbit persis.
7. Kelompok harga pendek tanpa tanggal dipisah pakai jumlah kata, bukan dengan baca isi artikelnya satu per satu. 5 dari 62 slug-nya gak berisi kata yang berhubungan dengan harga.
8. Total tayangan tab Halaman (2.370) beda dengan tab Bagan (2.224). Itu karena GSC ngitung angka per halaman dan per situs dengan cara yang beda.

## Lampiran

Data mingguan seluruh situs dari tab Bagan. Minggu dimulai hari Senin. Tanggal 2 Agustus (0 tayangan) dan 30 November (23 tayangan) gak masuk tabel karena di luar minggu penuh.

| Minggu mulai | Artikel dilaporkan (kumulatif) | Tayangan | Klik |
|---|---|---|---|
| 3 Agu | 15 | 291 | 1 |
| 10 Agu | 20 | 196 | 0 |
| 17 Agu | 28 | 190 | 1 |
| 24 Agu | 39 | 128 | 1 |
| 31 Agu | 50 | 144 | 0 |
| 7 Sep | 59 | 75 | 0 |
| 14 Sep | 66 | 170 | 1 |
| 21 Sep | 74 | 105 | 1 |
| 28 Sep | 86 | 114 | 1 |
| 5 Okt | 97 | 103 | 1 |
| 12 Okt | 109 | 98 | 2 |
| 19 Okt | 117 | 92 | 0 |
| 26 Okt | 129 | 80 | 0 |
| 2 Nov | 140 | 110 | 0 |
| 9 Nov | 152 | 110 | 0 |
| 16 Nov | 158 | 97 | 0 |
| 23 Nov | 158 | 98 | 0 |

Lima artikel dengan tayangan terbanyak di tiap kelompok, dari tab Halaman.

| Kelompok | Topik artikel | Tayangan | Klik | Posisi rata-rata |
|---|---|---|---|---|
| Harian bertanggal | Harga emas 15 September 2026 | 96 | 0 | 9,1 |
| Harian bertanggal | Harga emas 7 Agustus 2026 | 8 | 0 | 10,6 |
| Harian bertanggal | Harga emas 2 November 2026 | 8 | 0 | 8,4 |
| Harian bertanggal | Harga emas 12 Agustus 2026 | 7 | 0 | 26,0 |
| Harian bertanggal | Harga emas 1 September 2026 | 7 | 0 | 8,3 |
| Harga pendek | Harga emas hari ini | 81 | 0 | 69,0 |
| Harga pendek | Harga emas 24 karat | 30 | 0 | 58,7 |
| Harga pendek | Emas batangan satu merek hari ini | 17 | 0 | 79,8 |
| Harga pendek | Jual emas | 15 | 0 | 8,2 |
| Harga pendek | Tren harga emas | 14 | 0 | 4,9 |
| Edukasi | Harga emas 8 karat | 572 | 3 | 7,8 |
| Edukasi | Emas tua berapa karat | 77 | 0 | 44,8 |
| Edukasi | Emas bisa berkarat | 39 | 0 | 55,2 |
| Edukasi | Mimpi beli emas | 28 | 0 | 61,1 |
| Edukasi | Buka toko emas | 28 | 0 | 8,7 |
