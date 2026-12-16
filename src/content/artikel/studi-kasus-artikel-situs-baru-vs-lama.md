---
title: "Studi Kasus SEO: Artikel Ngaruh di Situs Baru, tapi Gak Kerasa di Situs Lama?"
seoTitle: "Artikel Ngaruh di Situs Baru, Gak Kerasa di Situs Lama"
description: Dari 438 artikel di 6 situs, artikel nyumbang 80,6% tayangan di 3 situs baru, tapi cuma 3,3% di 3 situs lama.
date: 2026-12-03
draft: false
tags:
  - Studi Kasus
  - SEO
  - Search Console
  - Strategi Konten
kategori:
  - seo
cover: /images/artikel/studi-kasus-artikel-situs-baru-vs-lama/01-porsi-situs-baru-vs-lama.svg
---

Di [studi kasus sebelumnya](/article/studi-kasus-artikel-situs-optik/), artikel nyumbang sebagian besar trafik situs optik yang baru jalan. Tapi itu cuma satu situs, dan situsnya baru.

Sepanjang Juli sampai November 2026, aku nulis 438 artikel buat 6 situs klien. Tiga situs baru mulai kebaca Google, tiga lainnya udah jalan berbulan-bulan. Pertanyaannya: apakah artikel ngaruh sama besarnya di dua jenis situs itu? Nama situsnya aku samarkan, cuma aku sebut niche-nya.

## Metode

Datanya dari export Google Search Console (jenis penelusuran Web), diambil 2 Desember 2026. Tiap situs aku ambil periode 16 bulan terakhir, datanya sampai 30 November 2026.

Aku bagi situsnya jadi dua kelompok:

- **Situs baru** (optik, berita emas, properti): data GSC-nya mulai paling jauh 4 hari dari artikel pertama.
- **Situs lama** (rental mobil, pemanas air, toko emas): data GSC-nya udah ada 167 sampai 340 hari sebelum artikel pertama.

Daftar 438 URL artikel aku ambil dari laporan harian tim, lalu aku cocokin ke tab Halaman di export GSC. Hasilnya, 399 URL ketemu. Sisanya gak muncul di export.

Angka yang aku pakai:

- **Porsi tayangan** = tayangan halaman artikel dibagi total tayangan situs sejak tanggal artikel pertama (dari tab Bagan). Porsi klik dihitung dengan cara yang sama.
- **Trafik sebelum artikel** = rata-rata tayangan harian situs di 30 hari sebelum artikel pertama.

Buat lihat hubungan trafik sebelum artikel dengan porsi artikel, aku pakai korelasi Spearman. Karena cuma 6 situs, nilai p-nya aku hitung pakai uji permutasi eksak dua arah (semua 720 urutan). Semua angka dihitung pakai skrip Python.

## Hasil

**Di situs baru, artikel nyumbang sebagian besar trafik.** Dari 78.407 tayangan gabungan 3 situs baru sejak artikel pertama, 63.223 datang dari halaman artikel, atau 80,6%. Dari 520 klik, 275 dari artikel, atau 52,9%.

**Di situs lama, artikel nyaris gak kerasa.** Dari 646.819 tayangan gabungan 3 situs lama, cuma 21.632 dari artikel, atau 3,3%. Dari 19.463 klik, cuma 164 dari artikel, atau 0,8%.

![Grafik porsi tayangan dan klik dari artikel di situs baru dan situs lama](/images/artikel/studi-kasus-artikel-situs-baru-vs-lama/01-porsi-situs-baru-vs-lama.svg)

| Kelompok | Artikel | Tayangan situs | Tayangan artikel | Porsi tayangan | Klik situs | Klik artikel | Porsi klik |
|---|---|---|---|---|---|---|---|
| Situs baru | 245 | 78.407 | 63.223 | 80,6% | 520 | 275 | 52,9% |
| Situs lama | 193 | 646.819 | 21.632 | 3,3% | 19.463 | 164 | 0,8% |

**Polanya konsisten per situs, bukan cuma di angka gabungan.** Porsi tayangan terendah di kelompok situs baru (52,3%) masih di atas porsi tertinggi di kelompok situs lama (30,3%). Kalau dirata-rata per situs, porsi tayangan situs baru 70,5% dan situs lama 13,8%.

**Makin ramai situs sebelum artikel, makin kecil porsi artikel.** Korelasi Spearman trafik harian sebelum artikel pertama dengan porsi tayangan ρ = -0,829 (p = 0,058). Arahnya jelas negatif, tapi belum signifikan di taraf 0,05. Dengan porsi klik, ρ = -0,943 (p = 0,017), dan ini signifikan.

![Grafik sebaran trafik harian sebelum artikel pertama terhadap porsi tayangan dan klik dari artikel, satu titik per situs](/images/artikel/studi-kasus-artikel-situs-baru-vs-lama/02-trafik-awal-vs-porsi.svg)

**Per artikel, situs lama gak kalah.** Kalau digabung, tayangan per artikel di situs baru 258 dan di situs lama 112. Tapi angka gabungan situs baru ketarik satu situs: 96,2% tayangan artikel situs baru datang dari satu situs itu. Tanpa situs itu, tayangan per artikel di dua situs baru lainnya cuma 12. Median antar situs malah kebalik: situs baru 15,5, situs lama 218,5.

![Grafik tayangan per artikel di tiap situs](/images/artikel/studi-kasus-artikel-situs-baru-vs-lama/03-tayangan-per-artikel.svg)

**Secara absolut, artikel di situs lama tetap dapat trafik.** Artikel di 3 situs lama dapat 21.632 tayangan dan 164 klik. Angka ini jauh di atas dua situs baru di luar situs tadi, yang artikelnya cuma dapat 2.430 tayangan.

**CTR artikel lebih kecil dari halaman lain, di dua kelompok.** Di situs baru, CTR artikel 0,43%, sedangkan halaman lain 1,61%. Di situs lama, CTR artikel 0,76% dan halaman lain 3,09%.

## Diskusi

Artikel di situs lama bukan gagal. Tayangan per artikel di ketiga situs lama malah lebih tinggi dari dua situs baru. Masalahnya di penyebut. Sebelum artikel pertama, situs lama udah dapat ratusan sampai ribuan tayangan per hari dari halaman yang ranking duluan. Artikel baru masuk ke kolam yang udah penuh, jadi porsinya kelihatan kecil.

Di situs baru, kolamnya masih kosong. Hampir apa pun yang dapat tayangan ya artikel, jadi porsinya otomatis besar. Itu sebabnya porsi tinggi di situs baru juga belum tentu artinya artikelnya bagus. Dua dari tiga situs baru porsinya tinggi, tapi tayangan per artikelnya cuma belasan.

Klik jauh lebih jomplang dari tayangan. Di situs lama, CTR halaman non-artikel 3,09%, sekitar empat kali CTR artikel. Jadi walaupun artikel dapat tayangan, porsi kliknya makin tenggelam. Mungkin ini juga sebabnya korelasi dengan porsi klik lebih kuat dibanding dengan porsi tayangan.

Buat laporan ke klien, porsi trafik dari artikel itu ukuran yang menyesatkan kalau dipakai sendirian. Di situs lama, lebih jujur pakai angka absolut atau tayangan per artikel. Di situs baru, porsi tinggi wajar, jadi yang perlu dilihat tetap tayangan dan klik per artikel.

## Kesimpulan

Dari 6 situs, artikel nyumbang 80,6% tayangan dan 52,9% klik di situs baru, tapi cuma 3,3% tayangan dan 0,8% klik di situs lama. Makin besar trafik situs sebelum artikel pertama, makin kecil porsi artikelnya (porsi klik ρ = -0,943, p = 0,017). Tapi per artikel, situs lama gak kalah. Artikel di situs lama gak kerasa karena tenggelam di trafik yang udah ada, bukan karena artikelnya gak jalan.

## Limitasi

1. Cuma 6 situs, 3 per kelompok. Korelasi porsi tayangan (p = 0,058) belum signifikan, dan n segini gampang berubah kalau ada satu situs yang beda.
2. Korelasi bukan sebab-akibat. Niche, jumlah artikel, panjang artikel, dan lama pengamatan beda-beda tiap situs. Situs lama diamati 148 hari sejak artikel pertama, situs baru cuma 67 sampai 121 hari.
3. "Baru" dan "lama" aku tentuin dari kapan data GSC mulai ada, bukan umur domain. Di situs baru, data sebelum artikel pertama cuma 0 sampai 3 hari, jadi rata-rata "30 hari sebelum" sebenarnya dihitung dari hari yang ada. Kalau hari kosong dihitung 0, urutannya tetap sama, jadi ρ dan p-nya juga sama.
4. Tanggal yang dipakai itu tanggal laporan, bukan tanggal terbit persis, dan belum tentu sama dengan tanggal Google pertama kali ngindeks.
5. Export tab Halaman dan Kueri dibatasi 1.000 baris. Dua situs lama kena batas ini, dan 4 artikel di salah satunya gak ketemu. Paling banter artikel itu nyumbang 4 tayangan, jadi porsi situs lama tetap 3,3%. Di situs baru, 35 artikel gak ketemu padahal exportnya belum sampai 1.000 baris. Kemungkinan artikel itu belum dapat tayangan sama sekali.
6. Tayangan artikel diambil dari tab Halaman (dihitung per halaman), sedangkan penyebutnya dari tab Bagan (dihitung per situs). GSC ngitung keduanya dengan cara beda, jadi porsinya bisa sedikit ketinggian.
7. Porsi situs optik di sini 81,2%, beda dari 75% di [studi #1](/article/studi-kasus-artikel-situs-optik/). Penyebabnya penyebut. Di sini penyebutnya total tayangan situs dari tab Bagan sejak artikel pertama (74.851). Di studi #1, penyebutnya total tab Halaman (80.785). Pembilangnya sama, 60.793 tayangan.
8. Tayangan per artikel dihitung dari semua artikel yang dilaporkan, termasuk yang gak ketemu di export (dianggap 0).

## Lampiran

Data per situs dari export GSC, dihitung sejak tanggal artikel pertama sampai 30 November 2026. Trafik sebelum = rata-rata tayangan harian di 30 hari sebelum artikel pertama, dari hari yang ada datanya.

| Situs | Kelompok | Artikel | Ketemu di tab Halaman | Hari diamati | Trafik sebelum (tayangan/hari) |
|---|---|---|---|---|---|
| Optik | Baru | 42 | 42 | 67 | 107,0 |
| Berita emas | Baru | 158 | 125 | 121 | 0,0 |
| Properti | Baru | 45 | 43 | 72 | 3,0 |
| Rental mobil | Lama | 117 | 113 | 148 | 132,1 |
| Pemanas air | Lama | 43 | 43 | 148 | 576,5 |
| Toko emas | Lama | 33 | 33 | 148 | 6.407,0 |

| Situs | Tayangan situs | Tayangan artikel | Porsi tayangan | Klik situs | Klik artikel | Porsi klik | Tayangan per artikel |
|---|---|---|---|---|---|---|---|
| Optik | 74.851 | 60.793 | 81,2% | 485 | 257 | 53,0% | 1.447,5 |
| Berita emas | 2.224 | 1.733 | 77,9% | 9 | 6 | 66,7% | 11,0 |
| Properti | 1.332 | 697 | 52,3% | 26 | 12 | 46,2% | 15,5 |
| Rental mobil | 16.070 | 4.875 | 30,3% | 265 | 38 | 14,3% | 41,7 |
| Pemanas air | 98.365 | 9.394 | 9,6% | 1.042 | 59 | 5,7% | 218,5 |
| Toko emas | 532.384 | 7.363 | 1,4% | 18.156 | 67 | 0,4% | 223,1 |
