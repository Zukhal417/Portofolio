---
title: "Studi Kasus SEO: Halaman yang Dikeluarkan Google dari Indeks, dan Apa yang Aku Perbaiki"
seoTitle: "Halaman Dikeluarkan Google dari Indeks: Studi Kasus"
description: "Halaman latihan soal di posisi 5 sampai 8 hilang dari Google dalam sehari. Penyebabnya bukan teknis, tapi isi. Ini diagnosis, perbaikan, dan hasilnya."
date: 2026-12-26
draft: true
terbit_otomatis: true
tags:
  - Studi Kasus
  - Search Console
  - SEO Teknis
kategori:
  - seo
cover: /images/artikel/studi-kasus-halaman-dikeluarkan-dari-indeks/01-impresi-harian.svg
---

Tanggal 14 November halaman ini masih dapat 45 impresi. Besoknya 11. Sesudah itu praktis nol selama tiga minggu.

Halamannya halaman latihan soal grammar di situs kursus bahasa Inggris yang aku pegang. Nama situsnya aku samarkan karena ini situs klien, jadi di sini aku sebut aja situs kursus A. Sebelum jatuh, halaman ini nangkring di posisi rata-rata 5 sampai 8 dan rutin dapat klik. Di URL Inspection, statusnya "Crawled - currently not indexed". Google udah pernah ngerayapi halamannya, lalu milih buat gak nyimpen di indeks.

Di bawah ini urutannya, sampai data terakhir yang aku punya (20 Desember 2026).

## Gejala di Search Console

Datanya dari laporan Performa Google Search Console yang tiap hari ditarik ke database tim, per halaman per hari.

![Grafik batang impresi harian halaman latihan soal, 1 November sampai 20 Desember 2026](/images/artikel/studi-kasus-halaman-dikeluarkan-dari-indeks/01-impresi-harian.svg)

Dari 4 sampai 14 November, halaman ini dapat 28 sampai 76 impresi per hari, totalnya 555 impresi dan 28 klik dalam 11 hari. Posisi rata-rata hariannya 5,4 sampai 8,7. Lalu 15 November turun ke 11 impresi. Selama 21 hari berikutnya (16 November sampai 6 Desember) cuma ada 4 hari yang tercatat, masing-masing 1 atau 2 impresi. Totalnya 5 impresi, 0 klik.

Ini bukan halaman yang ranking-nya pura-pura. Sebulan sebelum runtuh (15 Oktober sampai 14 November), kuerinya kayak gini:

| Kueri | Impresi | Posisi rata-rata |
|---|---|---|
| contoh soal tenses | 73 | 8,9 |
| soal tenses | 52 | 10,3 |
| soal tenses bahasa inggris | 46 | 7,2 |
| soal tenses dan jawabannya | 27 | 4,7 |

Pertanyaan pertama yang muncul: musiman, bukan? Ternyata kebalikannya. Tahun lalu, impresi kueri soal tense di seluruh situs justru puncak di November: 127 di Oktober 2025, 813 di November, 407 di Desember, 112 di Januari. Jadi jatuh di pertengahan November itu melawan pola musim.

Satu halaman lain di situs yang sama runtuh di minggu yang sama, yaitu halaman contoh teks laporan (report text). Polanya agak beda. Tanggal 8 sampai 11 November dia dapat 331 sampai 361 impresi per hari di posisi 8,0 sampai 8,5. Lalu 141 impresi tanggal 12, 40 tanggal 13, dan 9 tanggal 14 dengan posisi 17,8. Sampai akhir November dia cuma dapat 7 sampai 29 impresi per hari. Jatuhnya tiga hari, bukan satu hari, dan dimulai sehari lebih awal.

Total impresi semua halaman situs juga goyang: 3.999 tanggal 12 November, 1.563 tanggal 14, lalu balik ke kisaran 2.000 sampai 2.700 per hari. Tapi dari 19 halaman yang dapat 300 impresi atau lebih di 8 sampai 14 November, cuma dua ini yang anjlok lebih dari 80% di minggu berikutnya. Jadi ada gelombang di tingkat situs, tapi yang hampir hilang total cuma dua halaman.

Hasil URL Inspection tanggal 7 Desember yang bikin dua kasus ini beda:

| Halaman | Status URL Inspection | Perayapan terakhir |
|---|---|---|
| Latihan soal | Crawled - currently not indexed | 5 November |
| Contoh report text | Submitted and indexed | 28 November |

Halaman report text masih di indeks, cuma turun peringkat. Halaman latihan soal yang beneran dikeluarkan. Yang bikin aku mikir: perayapan terakhirnya 5 November, sepuluh hari sebelum runtuh. Google gak ngerayapi ulang lalu nemu sesuatu yang rusak. Dia membuang versi yang sama yang dua minggu sebelumnya masih dia taruh di halaman pertama.

## Yang aku coret dulu

**Masalah teknis.** URL Inspection bilang fetch OK dan robots.txt gak memblokir. Halaman live ngasih status 200, meta robots-nya index, follow, dan canonical-nya nunjuk ke dirinya sendiri.

**Kanibal.** Kalau ada halaman lain di situs yang sama yang ngambil alih kuerinya, impresinya mestinya pindah ke sana. Nyatanya gak ada. Sejak 15 November, semua kueri soal tense di seluruh situs cuma dapat 2 impresi, satu di halaman ini dan satu di halaman materi present continuous.

**Duplikasi internal.** Teks halaman ini aku bandingkan sama 255 artikel lain di situs yang memuat kata "soal" atau "tense", pakai potongan 6 kata berurutan. Kemiripan tertingginya cuma 1,7%.

**Suntingan isi.** Ini yang paling aku curigai di awal, karena isinya memang pernah diubah: ditambah bank soal dan judul SEO-nya diganti jadi "50 Soal ...". Perubahan itu masuk antara 28 September dan 28 Oktober. Tapi sesudah perubahan itu impresinya malah naik. Per minggu: 212 impresi di minggu ke-41 (posisi 8,4), 701 di minggu ke-43 (posisi 6,8), 531 di minggu ke-44, 290 di minggu ke-45, lalu 4 impresi di minggu ke-46. Google sempat meranking versi itu dengan baik selama beberapa minggu. Ada juga suntingan massal markup heading tanggal 28 November, tapi itu terjadi sesudah runtuh.

Jadi pemicunya kemungkinan besar penilaian ulang dari sisi Google sekitar 15 November, bukan sesuatu yang kami ubah di hari itu. Apakah tanggal itu bertepatan sama update algoritma Google, aku gak cek. Di data kami gak ada sumbernya, dan aku gak mau nempelin nama update cuma karena tanggalnya kira-kira pas.

## Diagnosis: isinya yang lemah

Teknisnya bersih, jadi tinggal isinya. Aku baca halaman live baris per baris, dan hasilnya lumayan bikin malu.

Pertama, pembahasannya tipis. Halaman itu memuat 50 soal, tapi cuma 10 yang ada pembahasannya. 40 soal di bank soal cuma dikasih kunci sebaris, model "1. goes, 2. boils", plus satu catatan per kelompok. Padahal meta description-nya menjanjikan kunci dan pembahasan. Janji di hasil pencarian gak ditepati di halaman, persis hal yang aku masukin ke [checklist on-page sebelum terbit](/article/checklist-on-page-sebelum-terbit/).

Kedua, soalnya dobel dan klise. Soal "Water ___ at 100 degrees Celsius" muncul dua kali, sekali di contoh simple present, sekali lagi di bank soal. Banyak soal lain polanya identik dan terasa kayak disalin dari buku teks generik.

Ketiga, ada label yang salah. Di kelompok Present Continuous, soal nomor 5 jawabannya *were having*. Itu past continuous. Kelompok lain nyampur future dan perfect tanpa pembeda, dan penomoran contohnya rusak (dua soal pertama tanpa nomor, lalu langsung "3.").

Keempat, kira-kira 40% teksnya bukan soal. Isinya bagian motivasi kayak "Kenapa Harus Rajin...", subjudul gaya "Kupas Tuntas" dan "Bedah Habis", ajakan "Mari kita mulai latihannya sekarang!", dan saran nyari latihan gratis di internet. Orang yang nyari soal tense mau soal, bukan diceramahin.

Kelima, sinyal kepercayaannya jelek:

- bagian referensi menautkan PDF bajakan buku grammar Azar di archive.org;
- ada blok jualan kelas speaking lengkap dengan harga per bulan dan klaim "metode yang terbukti efektif", di tengah halaman latihan grammar;
- H1-nya diawali "100% Paham!", beda sama title SEO-nya.

Gak ada satu poin yang bisa aku tunjuk sebagai "ini penyebabnya". Diagnosisnya gabungan: halaman yang isinya 80% soal tanpa pembahasan, ada soal dobel dan label salah, hampir separuhnya pengisi, plus tautan ke barang bajakan. Halaman kayak gitu gampang jatuh di bawah ambang yang Google pakai buat mutusin halaman layak disimpan di indeks atau gak. Ini tetap dugaan. Google gak pernah ngasih tahu alasannya.

Status "Crawled - currently not indexed" juga bukan label tindakan manual. Aku gak punya bukti halaman ini kena sanksi spam, jadi aku gak mau nyebut begitu. Tapi pola isinya (teks pengisi bergaya AI yang gak nambah apa-apa buat pembaca) mirip yang aku rangkum di [catatan soal kebijakan spam Google](/article/kebijakan-spam-google/), dan itu cukup jadi alasan buat ngebersihin.

## Perbaikan

Ada satu jebakan kecil dulu. Halaman ini udah punya draf refresh otomatis yang antre tayang 14 Desember, dan isinya cuma 20 soal. Waktu aku cek hasil pencarian buat kueri utamanya, yang muncul kumpulan soal dalam jumlah banyak: 30, 50, sampai 60 soal plus jawabannya. Kalau draf 20 soal itu yang naik, sinyal "banyak soal" malah hilang. Jadwalnya aku cabut, dan halamannya aku tulis ulang manual.

Isi barunya:

- 40 soal dalam 4 level: pilihan ganda dasar, isian campuran, tense lanjutan, dan cari kesalahan;
- tiap soal punya jawaban dan satu kalimat alasan;
- 10 bentuk: 6 tense dasar ditambah past perfect, present perfect continuous, be going to, dan future continuous;
- gak ada soal dobel, gak ada teks pengisi, gak ada blok jualan, gak ada PDF bajakan (referensinya tinggal kuis Cambridge);
- title kembali memuat jumlah soal dan kata "jawaban", dan H1 disamain sama title.

Naskahnya direview ulang. Dua soal sempat salah secara isi (soal 31 dan tabel kata penanda), aku betulin, lalu lolos review dengan skor 87 tanpa temuan berat. Halaman live ditimpa tanggal 7 Desember pukul 18.31 WIB. Habis itu aku cek: status 200, index, follow. Di hari yang sama aku klik Request indexing di Search Console.

Satu temuan lagi dari URL Inspection: "Halaman perujuk: tidak ada yang terdeteksi". Dari crawl internal, halaman ini cuma dapat 1 tautan masuk dari artikel lain di situsnya, dan anchor-nya masih pakai judul lama. Jadi tanggal 8 Desember, 9 artikel tense di klaster yang sama masing-masing aku kasih satu paragraf dengan tautan ke halaman ini, anchor-nya beda-beda.

## Hasil sampai 20 Desember

Yang perlu aku bilang duluan: aku belum menjalankan URL Inspection lagi sesudah 7 Desember. Jadi aku gak punya status resmi "URL is on Google" buat dikutip. Bukti yang aku punya cuma satu, dan menurutku cukup kuat: impresinya muncul lagi mulai 7 Desember, hari yang sama dengan Request indexing.

| Periode | Hari | Impresi | Klik | Impresi per hari | Posisi rata-rata harian |
|---|---|---|---|---|---|
| 4 sampai 14 Nov (sebelum runtuh) | 11 | 555 | 28 | 50,5 | 5,4 sampai 8,7 |
| 16 Nov sampai 6 Des | 21 | 5 | 0 | 0,2 | tidak bermakna |
| 7 sampai 14 Des | 8 | 1.037 | 20 | 129,6 | 6,3 sampai 9,6 |
| 15 sampai 20 Des | 6 | 155 | 5 | 25,8 | 6,4 sampai 8,0 |

Minggu pertama sesudah diperbaiki, impresinya malah lebih tinggi dari sebelum runtuh, dengan puncak 260 impresi tanggal 8 Desember. Posisinya balik ke kisaran yang sama, 6 sampai 9. Itu wilayah yang di [studi CTR per posisi](/article/studi-kasus-ctr-posisi-artikel/) memang mulai rutin dapat klik, dan halaman ini dapat 20 klik dalam 8 hari.

Lalu mulai 15 Desember impresinya turun lagi: 40, 33, 37, 17, 7, 21. Posisinya gak ikut anjlok, masih 6,4 sampai 8,0. Jadi bentuknya beda dari November. Halamannya masih muncul di posisi yang sama, cuma lebih jarang.

Kenapa? Aku belum tahu. Dugaanku libur sekolah, karena yang nyari soal tense kebanyakan pelajar, dan data tahun lalu juga nunjukin impresi kueri soal tense di Desember 2025 cuma separuh November (407 lawan 813). Tapi ini dugaan yang belum aku cek. Aku belum ngebandingin per kueri, belum lihat halaman soal lain di situs yang sama, dan datanya baru sampai 20 Desember.

## Yang aku ambil dari kasus ini

"Crawled - currently not indexed" di halaman yang sebelumnya ranking bagus itu gampang bikin panik, dan refleks pertamanya biasanya nyari kesalahan teknis. Di kasus ini teknisnya bersih semua. Pelajarannya buatku: kalau fetch, robots, dan canonical aman, langsung baca halamannya seolah kamu pengunjung yang datang dari kueri itu. Janji meta description ditepati gak? Berapa persen teks yang beneran ngejawab?

Kedua, halaman yang dibangun bertahap (ditambal bank soal di sini, ditempel blok jualan di sana) bisa lolos beberapa minggu lalu dibuang tanpa Google ngerayapi ulang. Naik di minggu ke-43 bukan jaminan aman di minggu ke-46.

Ketiga, aku gak bisa misahin efek tiga hal yang terjadi dalam dua hari: isi baru, Request indexing, dan 9 tautan internal baru. Kalau ada halaman lain yang kena status sama, urutannya mungkin perlu dipisah biar kelihatan mana yang paling ngaruh. Tapi buat halaman klien yang udah tiga minggu hilang, aku lebih milih benerin semuanya sekaligus.

## Limitasi

1. Cuma satu halaman yang dikeluarkan dari indeks, ditambah satu halaman pembanding. Gak bisa digeneralisasi.
2. Penyebab runtuhnya tetap dugaan. Google gak ngasih alasan, dan aku gak ngecek ada update algoritma atau gak di tanggal itu.
3. Status indeks sesudah 7 Desember gak dicek pakai URL Inspection. Kembalinya ke indeks aku simpulkan dari impresi yang muncul lagi.
4. Tanggal di Search Console mengikuti zona waktu Pasifik, jadi "7 Desember" di data itu gak persis sama dengan 7 Desember WIB.
5. Angka 1 sampai 3 November ikut menghitung tautan lompat (#bagian) di halaman yang sama, makanya di tabel aku pakai 4 sampai 14 November sebagai pembanding.
6. Data harian terakhir 20 Desember. Penurunan pertengahan Desember belum bisa dijelasin, dan bisa aja masih berubah.
