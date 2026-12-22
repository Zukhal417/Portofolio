---
title: '"Halaman Perujuk: Tidak Ada yang Terdeteksi": Menambal Tautan Internal ke Halaman Penting'
seoTitle: "Menambal Tautan Internal ke Halaman Tanpa Perujuk"
description: "Halaman latihan soal di situs klien cuma punya 1 tautan internal masuk. Aku tambah 9 dari klaster yang sama, lalu crawl ulang buat ngecek hasilnya."
date: 2026-12-27
draft: true
terbit_otomatis: true
tags:
  - SEO On-Page
  - Search Console
  - Klaster Topik
kategori:
  - seo
---

Ini lanjutan dari [studi kasus halaman yang dikeluarkan Google dari indeks](/article/studi-kasus-halaman-dikeluarkan-dari-indeks/). Ringkasnya: halaman latihan soal di situs kursus bahasa Inggris A jatuh dari indeks pertengahan November, isinya aku perbaiki, lalu 7 Desember aku klik Request indexing di Search Console.

Waktu buka URL Inspection hari itu, ada satu baris yang bikin aku berhenti: "Halaman perujuk: tidak ada yang terdeteksi". Halaman yang dulu ranking di posisi 5 sampai 8 itu, menurut Search Console, gak punya satu pun halaman perujuk.

Artikel ini soal apa yang aku lakukan setelah lihat baris itu. Nama situsnya tetap aku samarkan karena ini situs klien.

## Baris itu sebenarnya bilang apa

Jangan langsung panik dulu. Di halaman bantuan Search Console, Google menjelaskan halaman perujuk sebagai halaman yang *mungkin* dipakai Google buat menemukan URL itu. Bisa tautan langsung, bisa juga halaman dua atau tiga lapis di atasnya. Google juga bilang, kalau kolom itu kosong, bukan berarti halaman perujuknya gak ada. Bisa jadi datanya aja yang gak tersedia di alat itu ([sumber: bantuan URL Inspection](https://support.google.com/webmasters/answer/9012289)).

Jadi "tidak ada yang terdeteksi" itu bukan hitungan tautan masuk. Itu cuma petunjuk. Buat tahu jumlah sebenarnya, aku perlu data dari crawl sendiri.

## Menghitung tautan masuk dari hasil crawl

Dashboard SEO yang aku pakai rutin nge-crawl situs klien dan nyimpen semua tautan internal ke satu tabel. Kolom yang penting cuma tiga: halaman asal (from), halaman tujuan (to), dan teks anchor. Ada juga kolom rel dan status nofollow.

Cara ngitungnya sederhana. Ambil crawl terbaru, saring baris yang kolom tujuannya sama dengan URL halaman itu, lalu hitung berapa halaman asal yang berbeda. Kenapa halaman asal yang berbeda, bukan jumlah baris? Karena satu halaman bisa menaut dua kali ke tujuan yang sama (misalnya di badan artikel dan di navigasi), dan itu bukan dua perujuk.

Hasil crawl 26 November (432 halaman ter-crawl) bikin aku agak kaget:

| Halaman | Tautan masuk | Catatan |
|---|---|---|
| Halaman latihan soal | 1 | dari satu artikel tata bahasa dasar, anchor masih judul lama halaman |
| Halaman lain yang ikut runtuh di minggu yang sama | 2 | |

Satu tautan. Anchor-nya pun masih memakai judul halaman versi lama, yang udah gak cocok sama isi halaman sesudah diperbaiki.

Aku juga buka crawl lama, 24 September. Waktu itu halaman latihan soal masih punya 3 tautan masuk dari 2 halaman. Dua di antaranya tautan navigasi "pos sebelumnya" dan "pos berikutnya" dari template. Di crawl November, dua tautan navigasi itu udah gak ada. Kenapa navigasinya hilang, aku belum cek.

Bedanya dengan Search Console begini. Crawl sendiri ngasih daftar lengkap tautan yang ada di HTML waktu di-crawl, lengkap dengan anchor. Search Console ngasih sudut pandang Google: halaman mana yang kebetulan tercatat jadi jalan masuk. Dua-duanya berguna, tapi buat ngitung, aku pegang data crawl.

## Memilih halaman sumber

Pertanyaan berikutnya: tautan baru mau dipasang dari mana?

Godaannya biasanya ke halaman paling ramai. Logikanya, makin banyak tayangan halaman sumber, makin sering Googlebot mampir ke sana. Aku gak pakai cara itu, karena dua alasan.

Pertama, relevansi. Halaman latihan soal ini isinya soal tenses. Situs itu punya 9 artikel tense yang satu klaster dengan halaman itu: simple present (dua artikel), simple past, present continuous, present perfect, past continuous, simple future, 16 tenses, dan passive voice tenses. Pembaca artikel-artikel itu baru selesai belajar satu tense. Langkah wajar berikutnya memang latihan soal. Tautan dari artikel tentang topik lain mungkin dapat klik, tapi konteksnya maksa. Soal kenapa klaster penting, aku pernah nulis datanya di [studi kasus klaster topik](/article/studi-kasus-klaster-topik-artikel/).

Kedua, alasan yang kurang enak diakui: datanya gak ada waktu itu. Rencananya aku mau cek impresi Search Console tiap artikel tense dulu, biar bisa ngurutin mana yang paling dulu dikasih tautan. Tapi server yang nyimpen data GSC timeout waktu aku cek tanggal 8 Desember. Jadi pemilihannya murni berdasarkan klaster, bukan impresi.

Apakah itu masalah? Buat kasus ini, menurutku nggak terlalu. Toh aku pasang di kesembilan artikelnya, bukan milih 3 dari 9. Tapi kalau klasternya isinya 40 artikel dan aku cuma mau nambah 5 tautan, data impresi bakal ngaruh ke pilihan.

## Menulis kalimat tautan

Ini bagian yang paling makan waktu. Menambal 9 tautan itu gampang kalau caranya nempel satu baris "Baca juga" di bawah artikel. Aku sengaja gak pakai cara itu.

Aturan yang aku pakai ada empat.

Satu paragraf kontekstual per artikel. Bukan sekadar tautan, tapi kalimat yang nyambung ke isi artikel di atasnya. Artikel simple past dapat kalimat soal simple past, artikel present perfect dapat kalimat soal present perfect.

Posisinya umumnya tepat sebelum bagian Kesimpulan. Di 6 dari 9 artikel memang begitu. Tiga artikel lainnya ditutup dengan bagian ajakan, jadi paragrafnya aku taruh sebelum bagian itu. Alasannya, di titik itu pembaca udah selesai baca materi dan lagi nyari langkah berikutnya.

Anchor-nya beda-beda. Variasinya muter di kata "latihan soal", "40 soal", "beserta pembahasannya", dan "dan jawabannya". Hasilnya 9 anchor dengan 8 bunyi berbeda. Satu bunyi kepakai dua kali, dan itu kelolosan dari aku.

Klaimnya harus cocok sama halaman tujuan. Kalau kalimatnya bilang "ada soal since dan for", halaman tujuan harus beneran punya soal itu. Waktu nulis artikel ini aku cek ulang ke naskah final halaman latihan soal. Soal since/for, be going to, dan future continuous memang ada di sana.

Tiga contoh kalimatnya. Anchor aku ganti jadi deskripsi dalam kurung siku, dan sapaan khas situsnya aku ganti "kamu":

> Kalau rumusnya sudah nempel, uji dirimu di [tautan ke halaman latihan soal]. Ada 40 soal, dan tiap nomor dilengkapi jawaban serta alasannya, jadi kamu bisa cek sendiri kapan simple present dipakai dan kapan bukan.

> Kalau worksheet di atas sudah selesai, lanjutkan dengan [tautan ke halaman latihan soal]. Beberapa soalnya menguji pilihan since dan for, yang sering bikin bingung di present perfect.

> Supaya past continuous tidak tertukar dengan simple past, kerjakan [tautan ke halaman latihan soal]. Tiap jawaban disertai satu kalimat alasan, jadi kamu tahu kenapa sebuah tense dipilih.

Perhatiin polanya. Kalimat pertama nyebut apa yang baru aja dipelajari pembaca. Kalimat kedua ngasih alasan konkret kenapa halaman tujuan layak dibuka. Gak ada "klik di sini". Ini sama dengan poin tautan internal di [checklist on-page sebelum terbit](/article/checklist-on-page-sebelum-terbit/) yang biasa aku pakai.

Secara teknis, isinya aku perbarui lewat WP-CLI di hosting, jadi revisi WordPress tetap tercipta dan bisa dikembalikan kalau perlu. Isi lama kesembilan artikel juga aku simpan dulu sebagai backup. Setelah itu cache dibersihkan dan aku cek halaman live-nya satu per satu. Kesembilan tautan muncul, halamannya tetap index/follow.

## Cara mengecek hasilnya

Ada dua alat buat ngecek. Hasilnya beda kelengkapan.

**Crawl ulang.** Ini yang udah ada datanya. Dashboard nge-crawl situs itu lagi tanggal 16 Desember (440 halaman ter-crawl). Hasilnya:

| Crawl | Tanggal | Tautan masuk ke halaman latihan soal |
|---|---|---|
| Crawl lama | 24 September | 3 (dari 2 halaman) |
| Sebelum ditambah | 26 November | 1 |
| Sesudah ditambah | 16 Desember | 10 (dari 10 halaman) |

Sepuluh tautan itu terdiri dari 9 tautan baru dan 1 tautan lama dari artikel tata bahasa dasar. Semuanya follow. Yang bikin aku agak malu: tautan lama itu anchor-nya masih judul versi lama. Aku belum menggantinya. Itu masuk daftar kerjaan berikutnya.

Halaman lain yang ikut runtuh bareng tadi, di crawl yang sama, tautan masuknya naik dari 2 jadi 3. Halaman itu gak aku tambahin tautan. Asal tautannya pun ganti: satu perujuk lama hilang, dua yang baru muncul, semuanya dari artikel lain yang bukan bagian dari pekerjaan ini.

**URL Inspection.** Ini yang belum. Per 22 Desember, aku belum membuka lagi URL Inspection halaman itu, jadi aku belum tahu apakah kolom halaman perujuk udah terisi. Aku sengaja gak nebak di sini. Lagian, seperti dijelasin di atas, kolom itu kosong pun belum tentu berarti apa-apa.

## Impresinya gimana?

Ini pertanyaan yang pasti muncul, jadi aku taruh datanya. Impresi harian halaman latihan soal di Search Console, 7 sampai 20 Desember:

| Tanggal | Impresi |
|---|---|
| 7 Des | 159 |
| 8 Des | 260 |
| 9 Des | 233 |
| 10 Des | 113 |
| 11 Des | 75 |
| 12 Des | 61 |
| 13 Des | 63 |
| 14 Des | 73 |
| 15 Des | 40 |
| 16 Des | 33 |
| 17 Des | 37 |
| 18 Des | 17 |
| 19 Des | 7 |
| 20 Des | 21 |

Totalnya 1.192 impresi dalam 14 hari. Polanya naik tajam di awal, puncak 260 tanggal 8 Desember, lalu turun pelan sampai belasan dan satuan.

Aku gak mau baca tabel ini sebagai efek tautan internal. Tautan dipasang tanggal 8 Desember. Sehari sebelumnya, isi halaman ditimpa dengan versi perbaikan dan Request indexing diklik. Tiga perubahan itu numpuk dalam 2 hari. Impresi yang naik lalu turun bisa karena Google lagi nguji ulang halaman yang baru di-crawl, bisa karena hal lain. Data ini gak bisa misahin mana yang ngaruh.

Yang bisa aku bilang cuma ini: struktur tautannya udah bener sekarang. Halaman yang tadinya cuma punya 1 jalan masuk sekarang punya 10, dari artikel yang topiknya nyambung.

## Kesimpulan

"Halaman perujuk: tidak ada yang terdeteksi" di URL Inspection bukan bukti halaman gak punya tautan masuk. Tapi itu alasan bagus buat ngecek. Di kasus ini, crawl sendiri nemuin halamannya cuma punya 1 tautan masuk, dengan anchor yang udah basi. Aku tambah 9 tautan dari klaster artikel tense, masing-masing satu paragraf yang nyambung ke isi artikelnya, dengan anchor yang beda-beda. Crawl ulang 16 Desember mencatat 10 tautan masuk. Apakah itu ngaruh ke indeks dan impresi, datanya belum cukup buat bilang.

## Limitasi

1. Cuma satu halaman di satu situs.
2. Tautan internal, perbaikan isi, dan Request indexing terjadi berdekatan (7 dan 8 Desember). Naik-turun impresi gak bisa dikaitkan ke satu perubahan.
3. URL Inspection belum aku cek ulang per 22 Desember. Kolom halaman perujuknya belum diketahui.
4. Pemilihan artikel sumber berdasarkan klaster, bukan data impresi, karena server data GSC timeout waktu itu.
5. Hitungan tautan masuk cuma mencakup halaman yang ikut ter-crawl (432 halaman di November, 440 di Desember). Tautan dari halaman yang gak ke-crawl gak kehitung.
6. Penyebab hilangnya tautan navigasi antara September dan November belum aku telusuri.

Langkah berikutnya: ganti anchor lama di artikel tata bahasa dasar, buka lagi URL Inspection, dan bandingin impresi Januari dengan Desember setelah semua perubahan ini udah lewat beberapa minggu.
