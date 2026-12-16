---
title: "Studi Kasus SEO: Seberapa Besar Artikel Ngaruh ke Trafik Situs Optik Baru?"
seoTitle: "Seberapa Besar Artikel Ngaruh ke Situs Optik Baru?"
description: 42 artikel di situs optik yang baru jalan, dicocokin ke data Search Console. Artikelnya nyumbang 75% tayangan dan 51% klik seluruh situs.
date: 2026-12-02
tags:
  - Studi Kasus
  - SEO
  - Search Console
kategori:
  - seo
cover: /images/artikel/studi-kasus-artikel-situs-optik/01-tayangan-mingguan.svg
---

Situs optik ini baru mulai kebaca Google akhir September 2026. Dari 25 September sampai 18 November, aku nulis 42 artikel buat situs itu.

Pertanyaannya sederhana: seberapa besar artikel-artikel itu ngaruh ke trafik situsnya? Nama situsnya aku samarkan karena ini situs klien.

## Metode

Datanya dari export Google Search Console (jenis penelusuran Web), 22 September sampai 30 November 2026. Totalnya 70 hari.

Daftar 42 URL artikel aku ambil dari laporan harian tim, lalu aku cocokin ke tab Halaman di export GSC. Jadi angka "dari artikel" di bawah ini beneran trafik halaman artikel yang aku tulis, bukan trafik seluruh situs.

Buat lihat hubungannya, aku pakai regresi linear sederhana. Variabel terikatnya tayangan per hari. Variabel bebasnya jumlah artikel yang udah terbit sampai hari itu, dihitung dari tanggal laporan. Datanya aku olah pakai Python.

## Hasil

**Artikel nyumbang sebagian besar trafik.** Dari 80.785 tayangan di tab Halaman, 60.793 datang dari 42 artikel itu, atau 75%. Dari 504 klik, 257 dari artikel, atau 51%.

**Tayangan naik seiring artikel terbit.** Di minggu pertama situsnya cuma dapat 652 tayangan. Di minggu 23 November, tayangannya udah 18.166.

![Grafik tayangan mingguan dan jumlah artikel terbit](/images/artikel/studi-kasus-artikel-situs-optik/01-tayangan-mingguan.svg)

**Hubungannya kuat dan signifikan.** Jumlah artikel terbit berpengaruh signifikan ke tayangan harian (p < 0,01). Korelasinya kuat (r = 0,879), dan r² = 0,773. Artinya, 77,3% naik-turunnya tayangan harian bisa dijelasin sama jumlah artikel yang udah terbit. Koefisiennya +54, jadi tiap tambah satu artikel, tayangan rata-rata naik 54 per hari.

![Grafik sebaran tayangan harian terhadap jumlah artikel terbit, dengan garis regresi](/images/artikel/studi-kasus-artikel-situs-optik/02-regresi-harian.svg)

**Ke klik, hubungannya lebih lemah.** Pakai cara yang sama, korelasi jumlah artikel dengan klik harian r = 0,689 dan r² = 0,475 (p < 0,01). Koefisiennya cuma +0,2 klik per hari per artikel. Kasarnya, butuh 5 artikel buat nambah 1 klik per hari.

**Gak semua artikel dapat klik.** 28 dari 42 artikel dapat minimal satu klik. Lima artikel dengan tayangan terbanyak:

| Topik artikel | Tayangan | Klik | Posisi rata-rata |
|---|---|---|---|
| Kacamata untuk wajah bulat | 11.784 | 51 | 8,0 |
| Kacamata yang cocok untuk wajah lonjong | 6.575 | 35 | 7,5 |
| Ukuran minus mata | 4.750 | 6 | 7,7 |
| Jenis lensa kacamata | 4.006 | 5 | 8,8 |
| Kacamata untuk wajah kecil | 3.571 | 37 | 4,6 |

**CTR artikel kecil.** CTR halaman artikel cuma 0,42% (257 dari 60.793). Halaman lain di situs itu, kayak beranda dan toko, CTR-nya 1,24% (247 dari 19.992).

## Diskusi

Di situs baru, artikel jadi pintu utama ke Google. Tiga perempat tayangan situs ini datang dari artikel, dan tayangannya naik hampir searah dengan jumlah artikel yang terbit.

Tapi tayangan belum tentu jadi klik. Hubungan artikel dengan klik jauh lebih lemah dibanding dengan tayangan, dan CTR artikel cuma sepertiga CTR halaman lain. Polanya mirip efek "mulut buaya": tayangan naik cepat, klik naiknya pelan. Salah satu penyebabnya posisi. Artikel dengan tayangan terbanyak rata-rata masih di posisi 7 sampai 9, alias bagian bawah halaman pertama. Kalau dihitung semua 42 artikel, rata-ratanya posisi 10.

Yang paling jalan itu klaster bentuk wajah: wajah bulat, lonjong, kecil, dan kotak. Klaster itu yang paling layak diperkuat duluan, misalnya ditambah artikel turunan dan ditautkan ke halaman toko. Artikel soal minus dan lensa dapat banyak tayangan, tapi kliknya sedikit. Judul dan deskripsinya perlu dicek lagi.

## Kesimpulan

Di situs optik yang baru jalan ini, 42 artikel nyumbang 75% tayangan dan 51% klik. Jumlah artikel yang terbit berhubungan kuat dengan tayangan harian (r² = 0,773), tapi hubungannya dengan klik jauh lebih lemah (r² = 0,475). Buat situs baru, artikel efektif buat bikin situs kelihatan di Google. Biar kelihatannya jadi klik, posisi dan judulnya masih perlu dikerjain.

## Limitasi

1. Cuma satu situs, dan datanya cuma 70 hari.
2. Situsnya baru, jadi umur situs ikut nambah bareng jumlah artikel. Korelasi ini belum tentu sebab-akibat.
3. Tanggal yang dipakai itu tanggal laporan, bukan tanggal terbit persis, dan belum tentu sama dengan tanggal Google pertama kali ngindeks.
4. Total tayangan di tab Halaman (80.785) beda dengan total di tab Perangkat (75.172). Itu karena GSC ngitung angka per halaman dan per situs dengan cara yang beda.
5. Export kueri dibatasi 1.000 baris, dan kueri yang dianonimkan Google gak ikut ke-export.

Studi berikutnya bisa ngebandingin beberapa situs sekaligus, termasuk situs yang udah lama jalan.

## Lampiran

Data mingguan dari export GSC. Minggu dimulai hari Senin. Minggu pertama cuma 6 hari (22 sampai 27 September).

| Minggu mulai | Artikel terbit (kumulatif) | Tayangan | Klik |
|---|---|---|---|
| 21 Sep | 2 | 652 | 15 |
| 28 Sep | 8 | 1.727 | 21 |
| 5 Okt | 14 | 3.500 | 42 |
| 12 Okt | 20 | 4.538 | 34 |
| 19 Okt | 25 | 5.373 | 24 |
| 26 Okt | 28 | 5.303 | 47 |
| 2 Nov | 33 | 6.498 | 49 |
| 9 Nov | 39 | 9.377 | 48 |
| 16 Nov | 42 | 17.437 | 87 |
| 23 Nov | 42 | 18.166 | 112 |
