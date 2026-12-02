---
title: "Studi Kasus SEO: Klaster Topik Mana yang Paling Jalan?"
description: Dari 438 artikel di 6 situs klien, klaster topik terbaik di tiap situs cuma 28,3% dari semua artikel, tapi nyumbang 45,7% tayangan dan 52,6% klik.
date: 2026-12-06
draft: true
terbit_otomatis: true
tags:
  - Studi Kasus
  - SEO
  - Search Console
  - Klaster Topik
kategori:
  - seo
cover: /images/artikel/studi-kasus-klaster-topik-artikel/01-indeks-klaster.svg
---

Dari Juli sampai November 2026, aku nulis 438 artikel buat 6 situs klien. Niche-nya beda-beda: optik, berita emas, properti, rental mobil, pemanas air, dan toko emas.

Tiap situs punya beberapa topik besar. Di situs optik misalnya ada artikel soal bentuk wajah, minus mata, dan lensa. Pertanyaannya: klaster topik mana yang paling jalan? Nama situsnya aku samarkan karena ini situs klien.

## Metode

Datanya dari export Google Search Console (jenis penelusuran Web), rentang 16 bulan sampai 30 November 2026. Yang aku pakai tab Halaman dan tab Kueri tiap situs.

Daftar 438 URL artikel aku ambil dari laporan harian tim, dengan tanggal lapor 6 Juli sampai 21 November 2026. URL-nya aku cocokin persis ke tab Halaman, cuma garis miring di akhir URL yang diabaikan. 399 artikel ketemu. 39 sisanya gak muncul di export, jadi aku hitung 0 tayangan dan 0 klik.

Tiap artikel aku masukin ke satu klaster pakai aturan pola kata di slug. Aturannya dicek urut, dan aturan pertama yang cocok yang dipakai. Contoh di niche optik: slug yang ada kata "wajah" masuk klaster bentuk wajah, "lensa" masuk lensa, "minus" atau "lasik" masuk minus mata, "silinder" masuk silinder, sisanya masuk kesehatan mata umum. Hasilnya 25 klaster. Daftar aturan lengkapnya ada di Lampiran.

Per klaster aku hitung:

- jumlah artikel, total tayangan, dan total klik
- CTR = total klik / total tayangan
- tayangan per artikel = total tayangan / jumlah artikel (artikel yang 0 ikut dihitung)
- posisi rata-rata tertimbang tayangan, jadi artikel yang tayangannya banyak lebih ngaruh ke angka posisi

Skala tiap situs beda jauh. Tayangan per artikelnya mulai dari 11,0 sampai 1.447,5. Biar bisa dibandingin lintas niche, aku pakai indeks: tayangan per artikel klaster dibagi tayangan per artikel semua artikel di situs itu. Indeks 1x artinya sama dengan rata-rata situsnya.

Klaster terbaik dan terburuk di tiap niche aku tentuin dari tayangan per artikel, cuma buat klaster yang isinya minimal 5 artikel. Ada 23 klaster yang lolos syarat ini. Hasilnya aku cek ulang pakai median tayangan per artikel.

Tab Kueri aku pakai buat nyari contoh kueri. Aturan pola katanya sama, dipasang ke teks kueri. Kueri brand aku buang. Semua angka dihitung pakai skrip Python.

## Hasil

**Gambaran umum.** 438 artikel itu dapat 84.855 tayangan dan 439 klik. CTR gabungannya 0,52%.

**Klaster terbaik jauh di atas rata-rata situsnya.** Cuma 12 dari 23 klaster yang indeksnya di atas 1x. Paling tinggi klaster bentuk wajah di niche optik (3,04x) dan hukum & syariah di niche toko emas (2,66x).

![Grafik indeks tayangan per artikel tiap klaster dibanding rata-rata situsnya](/images/artikel/studi-kasus-klaster-topik-artikel/01-indeks-klaster.svg)

**Jarak terbaik dan terburuk 1,8x sampai 16,5x.** Di tiap niche, aku bandingin tayangan per artikel klaster terbaik dengan klaster terburuk. Median rasionya 3,6x.

| Niche | Klaster terbaik | Tayangan per artikel | Klaster terburuk | Tayangan per artikel | Rasio |
|---|---|---|---|---|---|
| Optik | Bentuk wajah (6) | 4.399,7 | Minus mata (18) | 743,6 | 5,9x |
| Berita emas | Cek harga, evergreen (51) | 17,0 | Berita & pergerakan pasar (38) | 3,8 | 4,5x |
| Properti | Gaya rumah American classic (7) | 26,4 | Cari & beli rumah (24) | 10,0 | 2,6x |
| Rental mobil | Rental mobil umum (40) | 58,6 | Wisata & kuliner (58) | 29,0 | 2,0x |
| Pemanas air | Water heater umum (9) | 276,0 | Heat pump (16) | 151,1 | 1,8x |
| Toko emas | Hukum & syariah (11) | 592,8 | Tips & investasi (5) | 36,0 | 16,5x |

Angka dalam kurung = jumlah artikel di klaster.

**Sedikit artikel, banyak tayangan.** Kalau 6 klaster terbaik digabung, isinya 124 artikel atau 28,3% dari semua artikel. Tapi klaster-klaster itu nyumbang 45,7% tayangan dan 52,6% klik, dengan CTR 0,60%. Sebaliknya, 6 klaster terburuk isinya 159 artikel (36,3%), cuma dapat 21,3% tayangan dan 14,1% klik, dengan CTR 0,34%.

![Grafik porsi artikel, tayangan, dan klik dari klaster terbaik di tiap niche](/images/artikel/studi-kasus-klaster-topik-artikel/02-porsi-klaster-terbaik.svg)

**Klaster dengan artikel terbanyak sering malah paling lemah.** Di 4 niche (optik, properti, rental mobil, pemanas air), klaster yang artikelnya paling banyak justru jadi klaster terburuk. Contohnya minus mata (18 artikel) di niche optik dan wisata & kuliner (58 artikel) di niche rental mobil. Di niche toko emas, klaster terbanyak (harga harian bertanggal, 17 artikel) ada di peringkat 2 dari 3.

**Contoh kueri dari klaster terbaik dan terburuk.** Di klaster bentuk wajah, kueri "kacamata untuk wajah bulat" dapat 753 tayangan di posisi 8,4. Di klaster hukum & syariah, kueri "hukum menabung emas digital" dapat 3.238 tayangan dan 18 klik di posisi 8,4. Di klaster minus mata, kueri "minus 1 apakah parah" dapat 91 tayangan di posisi 10,4, tanpa klik.

**Tayangan banyak belum tentu jadi klik.** Di niche pemanas air, klaster water heater umum punya tayangan per artikel tertinggi, tapi gak dapat klik sama sekali. Posisi rata-ratanya 41,0. CTR tertinggi di niche itu justru klaster spesifikasi satu merek (1,18%, posisi 11,5). Di niche properti juga sama: CTR tertinggi ada di klaster investasi & harga properti (5,76%), bukan di klaster terbaik.

**Harga harian bertanggal nyaris gak dapat klik.** Dua niche emas punya artikel harga per tanggal, misalnya "harga emas tanggal sekian". Totalnya 41 artikel, 838 tayangan, dan cuma 1 klik. Di niche toko emas, tayangan per artikelnya 38,9, jauh di bawah artikel lain di situs yang sama (418,8). CTR-nya 0,15% lawan 0,98%. Di niche berita emas, tayangan per artikelnya 7,3 lawan 11,6, dan CTR-nya 0,00% lawan 0,39%. Tapi kalau pakai median, di niche berita emas artikel bertanggal malah sedikit lebih tinggi (4,0 lawan 3,0). Posisinya juga gak jelek: 10,0 dan 10,6. Masalahnya ada di klik.

![Grafik tayangan per artikel dan CTR artikel harga harian bertanggal dibanding artikel lain](/images/artikel/studi-kasus-klaster-topik-artikel/03-harga-harian-bertanggal.svg)

**Satu artikel bisa nyetir satu klaster.** Di klaster hukum & syariah, satu artikel nyumbang 76,8% tayangan klaster. Di water heater umum 67,1%, dan di cek harga (evergreen) 66,0%. Makanya aku cek ulang pakai median. Hasilnya, klaster terbaik tetap sama di 4 dari 6 niche. Dua yang berubah:

- Niche berita emas: pakai median, cek harga (evergreen) malah jadi terburuk (median 2,0). Yang terbaik jadi produk & jual-beli (median 11,0).
- Niche pemanas air: pakai median, yang terbaik jadi spesifikasi satu merek (median 214,0). Heat pump tetap terburuk (median 63,0).

## Diskusi

Klaster yang paling jalan rata-rata topiknya sempit dan nempel ke pertanyaan yang spesifik. Bentuk wajah itu soal milih kacamata buat muka tertentu. Hukum & syariah ngejawab pertanyaan kayak boleh gak beli emas pakai paylater. Gaya rumah American classic juga satu gaya yang jelas. Klaster terburuk cenderung topik luas: minus mata, wisata, berita pergerakan pasar. Dugaanku, di topik luas pesaingnya lebih banyak dan lebih kuat, misalnya situs kesehatan, portal wisata, dan media berita. Tapi data ini gak bisa buktiin itu.

Temuan yang paling kepake buat aku: nambah artikel di satu klaster gak otomatis bikin klaster itu jalan. Di 4 niche, klaster dengan artikel terbanyak malah jadi yang terburuk. Jadi sebelum nambah artikel di satu topik, lebih aman cek dulu tayangan per artikel klaster itu. Kalau indeksnya di bawah 1x, mending jatah artikelnya dipindah ke klaster yang udah kebukti jalan.

Artikel harga harian bertanggal juga perlu dipikir ulang. Orang yang nyari harga emas umumnya cuma butuh harga hari ini, dan artikel bertanggal cuma relevan sebentar. 41 artikel cuma ngasilin 1 klik. Satu halaman harga yang rutin diupdate kemungkinan lebih efisien, tapi itu perlu diuji.

Terakhir, tayangan bukan satu-satunya ukuran. Klaster water heater umum menang di tayangan tapi gak dapat klik, karena posisinya rata-rata 41,0. Klaster yang posisinya udah dekat halaman pertama, kayak spesifikasi satu merek, lebih realistis buat dikejar kliknya.

## Kesimpulan

Dari 438 artikel di 6 situs, klaster topik terbaik di tiap situs cuma 28,3% dari semua artikel, tapi nyumbang 45,7% tayangan dan 52,6% klik. Median rasio tayangan per artikel klaster terbaik dibanding klaster terburuk di niche yang sama 3,6x. Yang jalan cenderung topik sempit dan spesifik. Klaster dengan artikel terbanyak justru sering jadi yang paling lemah, dan 41 artikel harga harian bertanggal cuma dapat 1 klik.

## Limitasi

1. Ini korelasi, bukan sebab-akibat. Klaster beda juga beda volume pencarian, tingkat persaingan, dan umur artikel. Contohnya di niche berita emas, artikel klaster cek harga rata-rata udah 70 hari sejak tanggal lapor, sedangkan klaster terburuknya baru 44 hari.
2. Tab Halaman dan Kueri di export GSC maksimal 1.000 baris. Di situs rental mobil dan toko emas, tab Halaman mentok 1.000 baris. Jadi artikel yang gak ketemu di sana bisa jadi sebenarnya punya tayangan, tapi kepotong. Kueri yang dianonimkan Google juga gak ikut ke-export.
3. Pengelompokan klaster pakai aturan pola kata di slug, jadi bisa meleset. Contohnya, artikel soal kenapa harga emas turun masuk klaster berita & pergerakan pasar, padahal isinya bisa juga dianggap edukasi. Urutan aturan juga ngaruh ke hasil.
4. 11 dari 23 klaster isinya cuma 5 sampai 11 artikel, jadi gampang disetir satu artikel. Di 2 dari 6 niche, klaster terbaiknya berubah kalau pakai median.
5. Tanggal yang dipakai itu tanggal laporan, bukan tanggal terbit persis.
6. Contoh kueri diambil dari tab Kueri seluruh situs pakai pola kata yang sama. Kueri itu belum tentu mendarat di artikel yang aku tulis.
7. Klaster cuma dibandingin di dalam situsnya sendiri. Angka lintas niche (indeks dan rasio) gak bisa dipakai buat bilang niche mana yang lebih gampang.

Studi berikutnya bisa ngelihat isi artikel di tiap klaster, misalnya panjang artikel dan intent kuerinya, biar ketahuan kenapa satu klaster lebih jalan.

## Lampiran

Ringkasan per niche. Tayangan per artikel ngitung semua artikel, termasuk yang gak ketemu di export.

| Niche | Artikel | Ketemu di tab Halaman | Tayangan | Klik | CTR | Tayangan per artikel | Posisi tertimbang | Jumlah klaster |
|---|---|---|---|---|---|---|---|---|
| Optik | 42 | 42 | 60.793 | 257 | 0,42% | 1.447,5 | 7,9 | 5 |
| Berita emas | 158 | 125 | 1.733 | 6 | 0,35% | 11,0 | 22,6 | 6 |
| Properti | 45 | 43 | 697 | 12 | 1,72% | 15,5 | 14,9 | 4 |
| Rental mobil | 117 | 113 | 4.875 | 38 | 0,78% | 41,7 | 21,5 | 3 |
| Pemanas air | 43 | 43 | 9.394 | 59 | 0,63% | 218,5 | 29,3 | 4 |
| Toko emas | 33 | 33 | 7.363 | 67 | 0,91% | 223,1 | 7,0 | 3 |

Semua 25 klaster. Indeks = tayangan per artikel klaster dibagi tayangan per artikel semua artikel di situs itu.

| Niche | Klaster | Artikel | Tayangan | Klik | CTR | Tayangan per artikel | Median | Posisi tertimbang | Indeks |
|---|---|---|---|---|---|---|---|---|---|
| Optik | Bentuk wajah | 6 | 26.398 | 138 | 0,52% | 4.399,7 | 3.098,5 | 7,3 | 3,04x |
| Optik | Lensa | 11 | 14.435 | 57 | 0,39% | 1.312,3 | 1.321,0 | 7,8 | 0,91x |
| Optik | Minus mata | 18 | 13.385 | 40 | 0,30% | 743,6 | 219,0 | 9,3 | 0,51x |
| Optik | Silinder | 5 | 6.140 | 21 | 0,34% | 1.228,0 | 808,0 | 7,4 | 0,85x |
| Optik | Kesehatan mata umum | 2 | 435 | 1 | 0,23% | 217,5 | 217,5 | 9,7 | 0,15x |
| Berita emas | Harga harian bertanggal | 24 | 176 | 0 | 0,00% | 7,3 | 4,0 | 10,0 | 0,67x |
| Berita emas | Berita & pergerakan pasar | 38 | 143 | 0 | 0,00% | 3,8 | 3,0 | 17,9 | 0,34x |
| Berita emas | Cek harga (evergreen) | 51 | 867 | 4 | 0,46% | 17,0 | 2,0 | 19,9 | 1,55x |
| Berita emas | Investasi & tabungan | 13 | 80 | 0 | 0,00% | 6,2 | 5,0 | 38,2 | 0,56x |
| Berita emas | Produk & jual-beli | 29 | 435 | 2 | 0,46% | 15,0 | 11,0 | 32,9 | 1,37x |
| Berita emas | Lain-lain | 3 | 32 | 0 | 0,00% | 10,7 | 4,0 | 8,4 | 0,97x |
| Properti | Gaya rumah American classic | 7 | 185 | 3 | 1,62% | 26,4 | 25,0 | 8,7 | 1,71x |
| Properti | Investasi & harga properti | 8 | 139 | 8 | 5,76% | 17,4 | 17,5 | 8,3 | 1,12x |
| Properti | Lokasi dekat tol | 6 | 133 | 0 | 0,00% | 22,2 | 16,5 | 33,9 | 1,43x |
| Properti | Cari & beli rumah | 24 | 240 | 1 | 0,42% | 10,0 | 4,5 | 13,0 | 0,65x |
| Rental mobil | Wisata & kuliner | 58 | 1.683 | 12 | 0,71% | 29,0 | 13,0 | 15,6 | 0,70x |
| Rental mobil | Rental per jenis mobil | 19 | 847 | 4 | 0,47% | 44,6 | 19,0 | 28,7 | 1,07x |
| Rental mobil | Rental mobil umum | 40 | 2.345 | 22 | 0,94% | 58,6 | 36,0 | 23,2 | 1,41x |
| Pemanas air | Perawatan & masalah | 9 | 2.199 | 25 | 1,14% | 244,3 | 178,0 | 25,8 | 1,12x |
| Pemanas air | Heat pump | 16 | 2.417 | 7 | 0,29% | 151,1 | 63,0 | 37,3 | 0,69x |
| Pemanas air | Spesifikasi satu merek | 9 | 2.294 | 27 | 1,18% | 254,9 | 214,0 | 11,5 | 1,17x |
| Pemanas air | Water heater umum | 9 | 2.484 | 0 | 0,00% | 276,0 | 74,0 | 41,0 | 1,26x |
| Toko emas | Harga harian bertanggal | 17 | 662 | 1 | 0,15% | 38,9 | 28,0 | 10,6 | 0,17x |
| Toko emas | Hukum & syariah | 11 | 6.521 | 64 | 0,98% | 592,8 | 74,0 | 6,6 | 2,66x |
| Toko emas | Tips & investasi | 5 | 180 | 2 | 1,11% | 36,0 | 20,0 | 9,4 | 0,16x |

Aturan klaster. Pola dicek urut dari atas ke bawah di slug artikel. Slug yang gak cocok sama sekali masuk klaster terakhir di tiap niche.

| Niche | Klaster | Pola kata di slug |
|---|---|---|
| Optik | Bentuk wajah | wajah |
| Optik | Lensa | lensa |
| Optik | Minus mata | minus, lasik |
| Optik | Silinder | silinder |
| Optik | Kesehatan mata umum | sisanya |
| Berita emas | Harga harian bertanggal | harga-emas diikuti tanggal, bulan, dan tahun |
| Berita emas | Berita & pergerakan pasar | berita, naik, turun, anjlok, melemah, menguat, bangkit, stagnan, tertahan, pasar, market, grafik, tren, analisis, ihsg, inflasi, dampak, fundamental, saham, idx, cadangan |
| Berita emas | Cek harga (evergreen) | harga, gram, gold-price, hari-ini, terkini, sekarang |
| Berita emas | Investasi & tabungan | investasi, menabung, tabungan, trading, etf, digital, tokenisasi, pajak, deposito |
| Berita emas | Produk & jual-beli | nama merek emas batangan, batangan, logam-mulia, jual, beli, toko, cincin, kalung, perhiasan, kadar, karat, asli, palsu, penipuan, menyimpan, buyback, kolektor |
| Berita emas | Lain-lain | sisanya |
| Properti | Gaya rumah American classic | american-classic, desain, konsep |
| Properti | Investasi & harga properti | investasi, prospek, perkembangan, potensi, harga, akan-naik |
| Properti | Lokasi dekat tol | tol |
| Properti | Cari & beli rumah | sisanya |
| Rental mobil | Wisata & kuliner | wisata, pantai, camping, oleh-oleh, destinasi, obyek, objek, coban |
| Rental mobil | Rental per jenis mobil | hiace, innova, brio, alphard, avanza, pajero, calya, sigra, pengantin, matic |
| Rental mobil | Rental mobil umum | sisanya |
| Pemanas air | Perawatan & masalah | maintenance, merawat, perawatan, servis, kuras, masalah, bocor, tidak-panas, tidak-menyala, cepat-habis |
| Pemanas air | Heat pump | heat-pump |
| Pemanas air | Spesifikasi satu merek | nama satu merek water heater |
| Pemanas air | Water heater umum | sisanya |
| Toko emas | Harga harian bertanggal | news/harga-emas- |
| Toko emas | Hukum & syariah | hukum, zakat, wakaf, mahar, ujrah, taqabudh, iktinaz, affiliate, nisab |
| Toko emas | Tips & investasi | sisanya |
