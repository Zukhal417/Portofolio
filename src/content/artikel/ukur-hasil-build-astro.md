---
title: "Mengukur Berat Situs Ini dari Folder dist: HTML, CSS, JavaScript, Font, dan Gambar per Halaman"
seoTitle: "Mengukur Berat Situs Astro dari Folder dist"
description: "Tanpa skor PageSpeed, cuma hasil build yang aku ukur sendiri pakai skrip Python: ukuran tiap halaman, yang dimuat di awal, dan dua temuan tak terduga."
date: 2026-12-22
draft: true
terbit_otomatis: true
tags:
  - Performa Web
  - Astro
  - Frontend
kategori:
  - aplikasi
---

Skor Lighthouse berubah tergantung koneksi, perangkat, dan waktu tes. Sebelum melihat skor, aku lebih suka tahu dulu apa yang sebenarnya dikirim ke browser: berapa kilobyte HTML-nya, berapa file CSS dan JavaScript, font mana yang dimuat, dan gambar mana yang diambil di awal.

Semua itu bisa dibaca dari folder `dist` setelah `npx astro build`. Aku menulis skrip Python kecil yang membuka setiap file HTML, mencari tag `<link>`, `<script>`, dan `<img>`, lalu menghitung ukuran file yang dirujuk. Angka di bawah diambil dari build pada 5 Desember 2026. Tulisan ini gak memuat skor PageSpeed atau Lighthouse, karena aku gak menjalankannya untuk tulisan ini.

## Gambaran umum

Build menghasilkan 43 halaman HTML. Seluruh folder `dist` berukuran sekitar 18 MB, dan 16 MB di antaranya adalah gambar studi kasus. Angka total ini gak terlalu berarti untuk pengunjung, karena gak ada yang membuka semua halaman dan semua gambar sekaligus. Yang lebih penting adalah berat per halaman.

Ukuran "gzip" di bawah aku hitung sendiri dengan modul `gzip` Python di level kompresi maksimum. Cloudflare bisa memakai kompresi lain seperti Brotli, jadi angka yang benar-benar terkirim bisa sedikit berbeda.

## HTML per halaman

| Halaman | HTML | Setelah gzip |
|---|---|---|
| Beranda (`/`) | 64,3 KB | 10,7 KB |
| Daftar projek (`/project/`) | 41,0 KB | 6,7 KB |
| Halaman projek (34 halaman, ID dan EN) | 22,2–27,3 KB | 5,4–7,1 KB |
| Halaman artikel (3 yang sudah terbit) | 19,1–26,3 KB | 5,3–7,2 KB |
| Halaman 404 | 10,5 KB | 2,6 KB |

Beranda paling berat karena memuat semua projek, semua artikel, dan semua pengalaman sekaligus. Tab di beranda cuma menyembunyikan dan menampilkan elemen yang sudah ada, jadi isinya ikut terkirim walaupun belum terlihat. Setelah dikompres, selisihnya jadi kecil: 10,7 KB.

## CSS: tiga file kecil

Seluruh situs cuma punya tiga file CSS:

- `Layout.*.css`, 9,8 KB (2,7 KB gzip), dimuat di semua halaman.
- `Home.*.css`, 6,2 KB (1,6 KB gzip), cuma di beranda.
- `ProjectDetail.*.css`, 5,8 KB (1,5 KB gzip), cuma di halaman projek.

Astro memecah CSS per komponen secara otomatis, jadi halaman artikel gak ikut mengunduh gaya halaman projek. Sebagian gaya yang sangat kecil ditanam langsung di HTML sebagai `<style>`, antara 0,4 sampai 4,3 KB per halaman.

## JavaScript: nol file

Folder `dist` gak berisi satu pun file `.js`. Semua skrip di situs ini cukup kecil, sehingga Astro menanamnya langsung di HTML sebagai `<script type="module">`. Skrip tab, urutan, dan filter di beranda sekitar 3.430 karakter. Skrip lightbox di halaman projek sekitar 1.800 karakter. Skrip penutup menu di HP cuma 134 karakter.

Satu-satunya JavaScript dari luar adalah `gtag.js` untuk Google Analytics 4. Ukurannya ditentukan Google, bukan oleh build ini, jadi gak masuk hitungan di atas.

## Font: satu di-preload, tapi ada yang ikut tanpa diminta

Font Inter dimuat dari paket `@fontsource-variable/inter`. Paket itu memecah font jadi tujuh file berdasarkan rentang karakter: latin, latin-ext, cyrillic, greek, dan seterusnya. Totalnya sekitar 213 KB, tapi browser cuma mengunduh file yang karakternya benar-benar dipakai di halaman. Aturannya ada di `unicode-range` pada setiap `@font-face`.

Layout memasang `preload` untuk satu file saja, subset latin (47 KB):

```astro
import interLatin from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
...
<link rel="preload" href={interLatin} as="font" type="font/woff2" crossorigin />
```

Lalu aku cocokkan karakter teks di setiap halaman dengan `unicode-range` di CSS. Hasilnya, halaman projek, artikel, dan 404 cuma butuh subset latin. Beranda butuh satu subset tambahan: **greek**, sekitar 19 KB.

Penyebabnya satu huruf: ρ (rho), simbol korelasi Spearman di deskripsi artikel studi kasus soal panjang artikel. Saat build ini dibuat, deskripsi itu tampil di tab All beranda, jadi browser kemungkinan besar mengunduh file font Yunani hanya untuk satu karakter. Ini belum aku pastikan di tab Network, tapi mekanisme `unicode-range` memang bekerja begitu. Begitu ada artikel yang lebih baru, deskripsi itu bergeser ke tab Articles yang awalnya tersembunyi, dan font Yunani baru dibutuhkan saat tab itu dibuka.

Perbaikannya gampang. Tulis "rho" atau "korelasi" di deskripsi, dan simpan simbolnya untuk isi artikel.

## Gambar: banyak di HTML, sedikit di awal

Beranda punya 53 tag `<img>`. Kalau semuanya diunduh, beratnya sekitar 1 MB. Tapi cuma dua yang gak memakai `loading="lazy"`: foto profil 84 px (1,2 KB dalam WebP) dan sampul projek pertama (54 KB). Sisanya baru diambil saat pembaca menggulir mendekatinya, dan gambar lazy di tab yang sedang tersembunyi umumnya belum diunduh.

Halaman projek mengikuti pola yang sama. Contohnya halaman Kos Design System: tujuh gambar dengan total sekitar 374 KB, tapi yang dimuat di awal cuma sampulnya, 53 KB.

Temuan kedua ada di halaman daftar projek. Dua sampul pertama dimuat langsung, dan salah satunya JPG berukuran 170 KB. File itu adalah `english-camp-website-redesign.jpg` (1440 × 900). Padahal di folder studi kasus projek yang sama sudah ada `01-cover.webp` berukuran 1400 × 900 dengan berat 64 KB. Mengganti `cover` di frontmatter projek itu ke file WebP tersebut akan memangkas sekitar 110 KB dari halaman daftar projek, dengan catatan isi gambarnya memang sama atau setara.

## Apa yang dimuat beranda di awal

Dari HTML beranda, ini daftar yang diminta browser sebelum pengunjung menggulir:

1. HTML beranda.
2. Dua file CSS (`Layout` dan `Home`).
3. Font Inter subset latin, plus subset greek selama huruf ρ tadi masih tampil di tab All.
4. Foto profil dan sampul projek pertama.
5. `gtag.js` dan permintaan pengiriman data ke Google Analytics.

Gak ada framework JavaScript, gak ada pustaka ikon dari luar (ikon ditulis sebagai SVG di komponen `Icon.astro`), dan gak ada font dari server lain.

## Kenapa mengukur dari dist dulu

Lighthouse memberi skor, tapi skor gak langsung menunjuk ke file mana yang perlu diperbaiki. Membaca `dist` memberi daftar konkret: file ini sekian kilobyte, dimuat di halaman ini, karena baris kode ini. Dua temuan di atas, huruf ρ dan JPG 170 KB, gak akan kelihatan jelas dari skor saja.

Langkah berikutnya tetap mengukur di browser sungguhan, dengan Lighthouse atau data Core Web Vitals dari pengguna asli, untuk melihat apakah angka-angka ini terasa di layar.

Kalau situsmu terasa lambat tapi kamu belum tahu mulai dari mana, aku bisa bantu membedahnya dengan cara yang sama: file per file, sampai ketemu yang paling berat.
