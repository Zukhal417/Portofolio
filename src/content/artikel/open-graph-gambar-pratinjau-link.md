---
title: "Gambar Pratinjau Link (Open Graph) di Situs Ini: Masalah yang Aku Temukan dan Cara Membenahinya"
seoTitle: "Gambar Pratinjau Link (Open Graph) di Situs Ini"
description: "Aku periksa og:image di 43 halaman: tiga format berbeda, foto persegi di kartu lebar, dan satu sampul potret. Ini rinciannya dan cara aku membenahinya."
date: 2026-12-24
draft: true
terbit_otomatis: true
tags:
  - Open Graph
  - SEO Teknis
  - Media Sosial
kategori:
  - seo
  - design
---

Calon klien sering melihat portofolioku pertama kali lewat link yang aku kirim di WhatsApp, LinkedIn, atau email. Sebelum mereka mengklik, yang tampil adalah kartu pratinjau: judul, deskripsi, dan gambar. Isi kartu itu diambil dari tag Open Graph di `<head>` halaman.

Di tulisan soal grafik SVG, aku sempat menyinggung satu risiko: sampul artikel berformat SVG ikut jadi gambar pratinjau. Kali ini aku periksa semua halaman, bukan cuma artikel.

## Tag yang dipasang layout

Semua tag Open Graph ditulis di `src/layouts/Layout.astro`:

```astro
<meta property="og:type" content={type} />
<meta property="og:site_name" content={profil.nama} />
<meta property="og:locale" content={ogLocale[lang]} />
<meta property="og:title" content={fullTitle} />
<meta property="og:description" content={description} />
<meta property="og:url" content={canonical} />
<meta property="og:image" content={ogImage} />
<meta name="twitter:card" content="summary_large_image" />
```

Judul diambil dari judul halaman plus nama, misalnya "Kos Design System · Asa Zukhal". Deskripsi diambil dari frontmatter, atau dari bio kalau halaman gak punya deskripsi. `og:locale` berubah jadi `en_US` di halaman versi Inggris. Bagian ini sudah benar.

Yang perlu dicermati adalah gambarnya.

## Dari mana `og:image` diambil

Logikanya ada di dua baris:

```ts
const og = await getImage({ src: foto, width: 600, height: 600, format: 'jpg' });
const ogImage = new URL(image ?? og.src, Astro.site);
```

Kalau halaman mengirim `image`, itu yang dipakai. Halaman projek dan artikel mengirim `cover` dari frontmatter. Kalau gak ada, misalnya di beranda, halaman daftar, dan 404, yang dipakai adalah foto profil yang diubah Astro jadi JPG 600 × 600 piksel.

Aku hitung format `og:image` di semua 43 halaman hasil build:

| Format | Jumlah halaman | Asal |
|---|---|---|
| WebP | 30 | Sampul studi kasus di 15 projek (ID dan EN) |
| JPG | 10 | Foto profil di beranda, daftar, dan 404, plus 2 projek bersampul JPG (ID dan EN) |
| SVG | 3 | Sampul grafik di 3 artikel yang sudah terbit |

## Masalah 1: format yang belum tentu didukung

JPG dan PNG adalah format paling aman untuk gambar pratinjau. Dukungan WebP dan SVG berbeda-beda antar platform, dan aku belum mengujinya satu per satu. Yang sudah aku tahu pasti hanya isi tag-nya, seperti di tabel tadi.

SVG adalah yang paling berisiko. Setahuku banyak platform gak merender SVG sebagai gambar pratinjau, jadi 3 artikel itu kemungkinan dibagikan tanpa gambar. WebP lebih umum didukung sekarang, tapi untuk 30 halaman projek, yang justru paling sering aku kirim ke calon klien, aku gak mau bergantung pada "kemungkinan".

Cara memastikannya: tempel URL di alat inspeksi masing-masing platform, misalnya Sharing Debugger milik Facebook dan Post Inspector milik LinkedIn, lalu kirim link-nya ke chat sendiri di WhatsApp.

## Masalah 2: foto persegi di kartu lebar

Semua halaman memakai `twitter:card` bernilai `summary_large_image`. Jenis kartu ini menampilkan gambar lebar di atas judul. Tapi foto profil yang dipakai di beranda berukuran 600 × 600, persegi.

Akibatnya, di platform yang memakai kartu lebar, foto itu kemungkinan dipotong di bagian atas dan bawah, atau ditampilkan kecil. Untuk beranda, yang merupakan halaman paling sering aku bagikan, ini bukan kesan pertama yang aku mau.

Ada dua jalan. Pakai `twitter:card` bernilai `summary` (kartu kecil dengan gambar persegi) khusus untuk halaman yang memakai foto profil, atau buat gambar pratinjau lebar khusus untuk beranda.

## Masalah 3: satu sampul berbentuk potret

Sampul studi kasus berukuran 1400 × 900, rasio sekitar 1,56:1. Itu cukup dekat dengan rasio gambar pratinjau yang umum, 1,91:1 (misalnya 1200 × 630), jadi pemotongannya sedikit.

Pengecualiannya projek Kos Management App. Sampulnya `kos-management-app-1.jpg` berukuran 393 × 900, tangkapan layar HP dalam posisi tegak. Di kartu lebar, gambar ini hampir pasti dipotong habis-habisan. Padahal di folder studi kasus projek yang sama sudah ada `01-cover.webp` berukuran 1400 × 900.

## Masalah 4: tag pendukung yang belum ada

Layout belum memasang `og:image:width`, `og:image:height`, dan `og:image:alt`. Dua yang pertama membantu platform menampilkan gambar tanpa harus mengunduhnya dulu untuk mengetahui ukurannya. Yang ketiga memberi teks alternatif untuk pengguna pembaca layar.

Ketiganya gampang ditambahkan, tapi baru berguna setelah gambar pratinjaunya konsisten ukurannya.

## Yang aku benahi

Perbaikannya aku kerjakan pada 16 Desember 2026. Intinya memisahkan gambar pratinjau dari sampul halaman. Sampul boleh tetap WebP atau SVG karena dipakai di dalam halaman. Gambar pratinjau dibuat khusus: JPG, 1200 × 630, satu per halaman, disimpan di `public/og/`.

Rencana awalku memakai `getImage` saat build. Aku batalkan karena dua hal. Sampul studi kasus ada di folder `public/`, jadi gak lewat pipeline gambar Astro. Lalu grafik SVG memakai font Inter, dan server build belum tentu punya font itu, jadi hasil rendernya bisa beda dari yang aku lihat di laptop.

Akhirnya aku bikin skrip terpisah, `scripts/og-images.mjs`, yang dijalankan manual lewat `npm run og`. Hasilnya ikut di-commit, jadi build di Cloudflare gak perlu menjalankannya. Isinya:

- **Projek:** sampul dipotong jadi 1200 × 630 pakai sharp. Kalau sampulnya potret, seperti Kos Management App, skrip memakai `01-cover.webp` dari folder studi kasus.
- **Artikel bersampul SVG:** SVG-nya ditempel ke halaman HTML yang memuat font Inter, lalu difoto pakai Chrome headless.
- **Artikel tanpa sampul:** dibuatkan kartu berisi judul, kategori, dan nama, dengan cara yang sama.
- **Beranda, halaman daftar, dan 404:** satu gambar lebar berisi nama, peran, dan foto, menggantikan foto persegi 600 × 600.

Layout sekarang juga memasang `og:image:width`, `og:image:height`, dan `og:image:alt`. Kalau file pratinjau sebuah halaman belum ada, layout jatuh ke gambar default, jadi gak ada halaman yang kosong gambarnya.

Hasilnya, semua 45 gambar pratinjau sekarang JPG 1200 × 630, totalnya sekitar 2 MB untuk seluruh situs. Kekurangannya: tiap nambah artikel atau projek, aku harus ingat menjalankan `npm run og`. Kalau lupa, halaman baru itu memakai gambar default dulu.

## Cara cek cepat di situsmu

Buka halaman, lihat source, cari `og:image`. Perhatikan tiga hal: formatnya JPG atau PNG, ukurannya mendekati 1200 × 630, dan URL-nya absolut (diawali `https://`). Lalu tempel link-nya di alat inspeksi platform yang paling sering dipakai pelangganmu.

Kartu pratinjau sering jadi hal pertama yang dilihat calon pelanggan sebelum mereka sampai ke situsmu. Kalau link situsmu tampil tanpa gambar atau gambarnya terpotong saat dibagikan, aku bisa bantu mengecek dan menyiapkan gambar pratinjau yang konsisten untuk semua halaman.
