---
title: "Grafik SVG Ringan di Halaman Artikel: Cara Aku Membuatnya dan Kekurangannya"
seoTitle: "Grafik SVG Ringan di Artikel: Cara dan Kekurangannya"
description: "Grafik studi kasus di situs ini berupa SVG 2,5–33 KB, dibuat skrip Python tanpa library grafik. Alasannya, cara pasang di Markdown Astro, dan 3 kekurangannya."
date: 2026-12-18
draft: true
terbit_otomatis: true
tags:
  - SVG
  - Visualisasi Data
  - Astro
kategori:
  - design
  - aplikasi
---

Artikel studi kasus di situs ini memuat grafik: batang, sebaran titik, garis mingguan. Semuanya berupa file SVG, bukan PNG dan bukan grafik interaktif yang butuh JavaScript.

Pilihan ini ada alasannya, tapi juga ada kekurangan yang baru kelihatan setelah aku memeriksa hasil build-nya. Dua-duanya aku tulis di sini.

## Kenapa SVG

Ada 17 file grafik SVG di `public/images/artikel/`. Ukurannya antara sekitar 2,5 KB sampai 33 KB. Yang paling besar adalah grafik sebaran dengan 402 titik, karena setiap titik adalah satu elemen `<circle>`. Grafik batang biasanya di bawah 5 KB.

Untuk grafik yang isinya garis, kotak, dan teks, SVG hampir selalu lebih kecil dari gambar raster, dan tetap tajam di layar apa pun. Di HP beresolusi tinggi, PNG perlu dibuat dua atau tiga kali lebih besar supaya gak buram. SVG gak butuh itu.

Alasan lainnya: teks di dalam SVG tetap berupa teks. Angka di grafik bisa dicari dengan Ctrl+F saat file SVG dibuka langsung, dan isinya bisa dibaca kalau dibuka di editor teks.

## Dibuat dari skrip, bukan dari aplikasi desain

Grafiknya gak aku gambar di Figma. Skrip Python yang menghitung angka studi kasus juga yang menulis file SVG-nya, pakai string biasa tanpa library grafik. Kepala setiap file kira-kira seperti ini:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630"
  font-family="Inter, -apple-system, 'Segoe UI', Arial, sans-serif">
<rect width="1200" height="630" fill="#ffffff"/>
```

Lalu batang, garis bantu, dan label ditambahkan satu per satu dengan koordinat yang dihitung dari data. Keuntungannya: angka di grafik dan angka di teks artikel keluar dari perhitungan yang sama. Kalau datanya diperbarui, grafiknya tinggal dibuat ulang, tanpa ada yang diketik manual.

Warnanya memakai token yang sama dengan situs: `#0f172a` untuk judul, `#64748b` untuk label sekunder, `#0081fb` untuk data utama. Jadi grafiknya terlihat sebagai bagian dari halaman, bukan tempelan dari alat lain.

## Kenapa 1200 × 630

Hampir semua grafik memakai `viewBox="0 0 1200 630"` (satu memakai 1200 × 700). Ukuran ini sama dengan rasio sampul artikel di situs ini. Halaman artikel menampilkan sampul seperti ini:

```astro
{d.cover && <img class="cover" src={d.cover} alt="" width="1200" height="630" />}
```

dengan CSS `aspect-ratio: 1200 / 630`. Jadi grafik pertama di artikel studi kasus bisa langsung dipakai sebagai sampul tanpa terpotong.

## Cara memasangnya di artikel

Di Markdown, grafik dipasang seperti gambar biasa, dengan teks alt yang menjelaskan isi grafiknya:

```md
![Grafik CTR per kelompok posisi rata-rata](/images/artikel/studi-kasus-ctr-posisi-artikel/01-ctr-per-posisi.svg)
```

Karena path-nya dimulai dari `/images/`, file diambil dari folder `public/` dan gak diproses Astro. Di dalam artikel, gambar itu ikut gaya `.prose img`: sudut membulat 16px dan jarak 1.5em di atas dan bawah.

Teks alt-nya aku tulis sebagai deskripsi singkat jenis grafik dan apa yang dibandingkan. Angka lengkapnya ada di paragraf sekitar grafik, jadi pembaca layar tetap mendapat informasinya dari teks.

## Kekurangan 1: gambar di dalam artikel gak punya ukuran

Waktu aku cek HTML hasil build, sampul artikel punya `width` dan `height`, tapi grafik yang dipasang lewat Markdown keluar seperti ini:

```html
<img src="/images/artikel/.../01-tayangan-mingguan.svg" alt="Grafik tayangan mingguan dan jumlah artikel terbit">
```

Tanpa atribut ukuran, browser belum tahu tinggi gambarnya sebelum file selesai dimuat. Teks di bawahnya bisa bergeser turun sesaat. File SVG-nya kecil, jadi biasanya cepat, tapi di koneksi lambat tetap terasa. Atribut `loading="lazy"` juga gak ada, jadi semua grafik di artikel diunduh sejak awal.

Perbaikan yang aku pertimbangkan: menambahkan aturan CSS `aspect-ratio` untuk gambar SVG di `.prose`, atau memindahkan grafiknya ke `src/` supaya diproses Astro dan mendapat ukuran otomatis.

## Kekurangan 2: font di dalam SVG

SVG yang dipasang lewat `<img>` gak bisa memakai font yang dimuat halaman. Jadi walaupun situs ini memuat Inter, grafik di dalam `<img>` cuma memakai Inter kalau font itu terpasang di perangkat pembaca. Kalau gak ada, browser jatuh ke font berikutnya di daftar `font-family`: font sistem Apple, Segoe UI, atau Arial.

Akibatnya, lebar teks label bisa sedikit beda antar perangkat, jadi label yang mepet ke tepi atau ke label lain perlu diberi ruang cadangan. Cara yang lebih tuntas adalah mengubah teks menjadi path, tapi itu membuat file lebih besar dan teksnya gak bisa dicari lagi. Untuk grafik sederhana, aku pilih tetap memakai teks.

## Kekurangan 3: SVG sebagai gambar pratinjau link

Layout situs ini memakai gambar sampul artikel sebagai `og:image`. Karena sampul artikel studi kasus adalah SVG, tag yang keluar juga menunjuk ke file SVG. Setahuku banyak platform media sosial gak menampilkan SVG sebagai gambar pratinjau link, jadi saat artikel itu dibagikan, pratinjaunya kemungkinan tampil tanpa gambar. Ini perlu aku pastikan dengan alat pratinjau masing-masing platform, dan kalau benar, solusinya adalah menyiapkan versi PNG atau JPG khusus untuk `og:image`.

## Bukan cuma grafik

SVG juga dipakai di bagian lain situs ini, dengan cara berbeda. Ikon di navigasi berasal dari komponen `Icon.astro` yang menulis SVG langsung ke HTML, dengan `stroke="currentColor"` supaya warnanya ikut warna teks di sekitarnya. Favicon juga berupa SVG. Bedanya dengan grafik: ikon ditulis inline karena kecil dan perlu mengikuti warna, sedangkan grafik dipasang sebagai file karena lebih besar dan dipakai ulang sebagai sampul.

Kalau artikel atau laporan di situsmu memuat data dan grafiknya masih berupa screenshot dari spreadsheet, aku bisa bantu membuatkan versi SVG yang ringan, tajam, dan sesuai warna brand-mu.
