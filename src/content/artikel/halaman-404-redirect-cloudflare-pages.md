---
title: "Halaman 404 dan Redirect di Cloudflare Pages: Yang Aku Pasang dan Hasil Ceknya"
seoTitle: "Halaman 404 dan Redirect di Cloudflare Pages"
description: "Kenapa situs statis di Cloudflare Pages wajib punya 404.html, cara mengalihkan slug projek yang dipecah dua, dan hasil cek status kodenya pakai curl."
date: 2026-12-21
draft: true
terbit_otomatis: true
tags:
  - Cloudflare Pages
  - SEO Teknis
  - Redirect
kategori:
  - seo
---

Halaman 404 jarang dipikirkan sampai ada yang salah. Di Cloudflare Pages, keberadaan satu file `404.html` ternyata mengubah cara seluruh situs merespons URL yang gak ada. Dan setiap kali aku mengganti URL, file `_redirects` jadi tempat aku membereskan bekasnya.

Ini isi kedua file itu di situs ini, plus hasil pengecekan langsung ke situs live yang aku jalankan pada 5 Desember 2026.

## Tanpa 404.html, situs dianggap aplikasi satu halaman

Dokumentasi Cloudflare Pages menjelaskan perilakunya: kalau proyek gak punya file `404.html` di level teratas, Pages menganggap situsnya single-page application. Setiap URL yang gak cocok dengan file apa pun akan dijawab dengan isi halaman beranda.

Untuk aplikasi React yang mengatur rute sendiri di browser, itu memang yang diinginkan. Untuk situs statis seperti portofolio ini, akibatnya buruk. URL ngasal seperti `/apa-saja/` akan menampilkan beranda dengan status 200. Mesin pencari melihat banyak URL berbeda dengan isi yang sama, dan tautan rusak gak pernah ketahuan karena semuanya terlihat "berhasil".

Kasus seperti ini biasa disebut soft 404: halamannya gak ada, tapi server bilang ada.

## Halaman 404 di situs ini

Astro membangun `src/pages/404.astro` menjadi `dist/404.html`, dan Pages memakainya otomatis. Isinya pendek:

```astro
<Layout title="Halaman gak ketemu" noindex>
  <section class="nf">
    <p class="kode">404</p>
    <h1>Halaman ini gak ketemu.</h1>
    <p>Mungkin link-nya salah ketik, atau halamannya udah dipindah.</p>
    ...
  </section>
</Layout>
```

Ada dua tombol di bawahnya: ke beranda dan ke daftar artikel. Halaman ini juga memakai layout yang sama dengan halaman lain, jadi menu, kolom pencarian, dan kartu konsultasi tetap ada. Orang yang tersesat masih punya jalan keluar.

Properti `noindex` membuat layout menambahkan `<meta name="robots" content="noindex">`. Status 404 sebenarnya sudah cukup untuk mencegah halaman masuk indeks, jadi ini lapisan tambahan saja.

## Hasil cek di situs live

Aku cek dengan `curl -sI`, yang cuma mengambil header respons:

| URL yang diminta | Status | Diarahkan ke |
|---|---|---|
| `/halaman-yang-gak-ada/` | 404 | |
| `/en/halaman-yang-gak-ada/` | 404 | |
| `/artikel/` | 301 | `/article/` |
| `/projek/kos-design-system/` | 301 | `/project/kos-design-system/` |
| `/project/ga4-lead-tracking` | 301 | `/project/course-site-lead-tracking/` |
| `/project/kos-design-system` | 308 | `/project/kos-design-system/` |

URL yang gak ada mendapat status 404 yang benar. Redirect dari file `_redirects` keluar dengan 301. Baris terakhir menarik: URL tanpa garis miring di akhir diarahkan ke versi bergaris miring dengan status 308. Gak ada baris untuk itu di `_redirects`, jadi pengalihan ini datang dari Cloudflare Pages sendiri. Hasilnya cocok dengan `trailingSlash: 'always'` di konfigurasi Astro, jadi aku biarkan.

## Isi `_redirects`

File `public/_redirects` disalin apa adanya ke hasil build. Bagian pertama menangani perubahan struktur URL dari bahasa Indonesia ke Inggris:

```
/projek            /project/          301
/projek/*          /project/:splat    301
/artikel           /article/          301
/artikel/*         /article/:splat    301
```

Tanda `*` menangkap sisa path, lalu `:splat` menempelkannya di tujuan. Satu baris cukup untuk semua halaman projek lama.

Bagian kedua lebih spesifik. Pada 2 Desember 2026, dua studi kasus yang tadinya menggabungkan dua situs aku pecah jadi satu studi kasus per situs. Slug lamanya diarahkan ke salah satu versi barunya:

```
/project/ga4-lead-tracking    /project/course-site-lead-tracking/   301
/project/ga4-lead-tracking/   /project/course-site-lead-tracking/   301
```

Setiap slug ditulis dua kali, dengan dan tanpa garis miring, dan diulang untuk versi `/en/`. Total ada delapan baris untuk dua slug. Kelihatannya boros, tapi aku lebih suka menuliskan semua bentuk URL secara eksplisit daripada menebak bagaimana pencocokan garis miring bekerja.

## Kenapa satu slug lama gak dipecah ke dua tujuan

Redirect cuma bisa punya satu tujuan. Waktu satu halaman dipecah jadi dua, aku harus memilih mana yang paling dekat dengan isi lama. Di sini slug lama diarahkan ke versi situs kursus. Versi satunya tetap bisa ditemukan dari beranda dan dari daftar projek.

Pilihan lainnya, menghapus halaman lama dan membiarkannya 404, akan membuang tautan yang mungkin sudah tersebar, misalnya di CV atau pesan lama ke calon klien.

## Hal kecil yang aku temukan

- **Urutan baris.** Dokumentasi Pages menyarankan redirect statis ditulis sebelum redirect dinamis (yang memakai `*`). Di file ini, baris dinamis justru ada di atas. Sumbernya gak saling tumpang tindih, jadi hasilnya tetap benar, tapi lebih rapi kalau urutannya dibalik.
- **Canonical halaman 404.** Layout menghitung canonical dari path halaman, jadi halaman 404 menunjuk ke `/404/`. Waktu aku cek, `/404/` diarahkan 308 ke `/404`, dan `/404` dijawab dengan status 200. Dampaknya kecil karena halaman ini `noindex`, tapi sebaiknya halaman 404 gak memasang canonical sama sekali.
- **404 cuma satu bahasa.** Pengunjung versi Inggris yang salah ketik URL tetap melihat halaman berbahasa Indonesia. Pages mendukung `404.html` per folder, jadi `/en/404.html` bisa dibuat terpisah.

## Cara mengeceknya di situsmu

Jalankan `curl -sI https://domainmu/url-ngasal/` dan lihat baris pertama. Kalau yang keluar `HTTP/2 200`, situsmu punya soft 404. Lalu ambil beberapa URL lama dari Search Console atau dari arsip tautanmu, dan pastikan semuanya berakhir di halaman yang benar dengan satu kali redirect.

Kalau situsmu baru pindah platform atau ganti struktur URL dan trafiknya turun, bekas URL lama sering jadi penyebabnya. Aku bisa bantu memetakan URL lama ke yang baru dan memastikan redirect-nya benar sebelum dampaknya membesar.
