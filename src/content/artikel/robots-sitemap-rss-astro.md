---
title: "robots.txt, Sitemap, dan RSS di Astro: Konfigurasi Minimum yang Aku Pakai"
seoTitle: "robots.txt, Sitemap, dan RSS di Astro"
description: "Tiga file kecil yang menentukan apakah situs statis gampang ditemukan mesin pencari. Konfigurasinya di sini, termasuk hreflang dan redirect URL lama."
date: 2026-12-11
draft: false
tags:
  - Astro
  - SEO Teknis
  - Sitemap
kategori:
  - seo
  - aplikasi
---

Situs statis itu cepat dan murah, tapi gak otomatis "ramah SEO". Ada beberapa file kecil yang harus disiapkan sendiri supaya mesin pencari tahu halaman mana yang ada, mana yang baru, dan mana versi bahasa lainnya.

Di situs ini aku cuma memakai yang paling minimum: robots.txt, sitemap, RSS, canonical + hreflang, dan file redirect. Semuanya muat dalam beberapa puluh baris.

## 1. `site` dan `trailingSlash` di `astro.config.mjs`

Sebelum yang lain, dua baris ini harus benar:

```js
export default defineConfig({
  site: 'https://asazukhal.me',
  trailingSlash: 'always',
  integrations: [sitemap({ i18n: { defaultLocale: 'id', locales: { id: 'id', en: 'en' } } })],
});
```

- **`site`** dipakai Astro untuk membuat URL absolut di sitemap, RSS, dan canonical. Kalau kosong, sitemap gak bisa dibuat.
- **`trailingSlash: 'always'`** membuat semua URL berakhir `/`. Kelihatannya sepele, tapi kalau satu halaman bisa diakses dengan dan tanpa garis miring, mesin pencari melihatnya sebagai dua URL. Lebih aman pilih satu bentuk dan konsisten.

## 2. Sitemap dengan hreflang

Sitemap dibuat oleh integrasi resmi `@astrojs/sitemap`. Bagian yang menurutku paling berguna adalah opsi `i18n`. Situs ini punya beberapa halaman dalam dua bahasa (Indonesia di `/`, Inggris di `/en/`). Dengan opsi itu, halaman yang punya pasangan otomatis mendapat tag `hreflang` di sitemap.

Hasilnya `sitemap-index.xml` yang menunjuk ke file sitemap sebenarnya. Halaman yang masih draf gak ikut, karena draf memang gak dibangun.

## 3. robots.txt

Isinya cuma tiga baris:

```
User-agent: *
Allow: /

Sitemap: https://asazukhal.me/sitemap-index.xml
```

Gak ada yang diblokir. Situs portofolio memang ingin semua halamannya terbaca. Yang penting adalah baris `Sitemap`, supaya crawler yang baru datang langsung tahu daftar halamannya.

Satu hal yang perlu diingat: robots.txt bukan alat untuk menyembunyikan halaman dari indeks. Halaman yang diblokir di robots.txt masih bisa muncul di Google kalau ada yang menautkannya. Untuk itu pakai `noindex`, seperti yang aku pakai di halaman draf.

## 4. RSS

RSS dibuat lewat `@astrojs/rss` di `src/pages/rss.xml.ts`:

```ts
export async function GET(context) {
  const artikel = (await getArtikel()).filter((a) => !a.data.draft);
  return rss({
    title: `Artikel ${profil.nama}`,
    description: 'Catatan soal SEO, UI/UX, dan frontend.',
    site: context.site,
    items: artikel.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.date,
      link: `/article/${a.id}/`,
      categories: a.data.tags,
    })),
    customData: '<language>id-id</language>',
  });
}
```

Dua hal yang aku jaga:

- **Filter `draft`.** Tanpa baris ini, artikel yang belum terbit bisa bocor lewat RSS walaupun halamannya belum dibangun.
- **`link` pakai garis miring di akhir**, sama dengan `trailingSlash`. Kalau RSS menautkan versi tanpa garis miring, pembaca RSS akan mendarat di URL yang beda dengan canonical.

RSS bukan faktor ranking. Tapi buat situs yang terbit rutin, RSS memudahkan pembaca, pembaca feed, dan alat lain untuk tahu ada tulisan baru.

## 5. Canonical dan hreflang di `<head>`

Layout utama memasang canonical di tiap halaman, dihitung dari `site` + path halaman. Untuk halaman yang punya dua versi bahasa, layout juga memasang:

```html
<link rel="alternate" hreflang="id" href="https://asazukhal.me/..." />
<link rel="alternate" hreflang="en" href="https://asazukhal.me/en/..." />
<link rel="alternate" hreflang="x-default" href="https://asazukhal.me/..." />
```

Tag hreflang cuma dipasang kalau pasangannya memang ada. Halaman yang cuma satu bahasa gak diberi hreflang. Hreflang yang menunjuk ke halaman yang gak ada lebih buruk daripada gak ada hreflang sama sekali.

## 6. Redirect URL lama

Waktu struktur URL diganti dari bahasa Indonesia ke Inggris (`/projek/` jadi `/project/`, `/artikel/` jadi `/article/`), URL lama gak dibiarkan 404. Cloudflare Pages membaca file `public/_redirects`:

```
/projek     /project/          301
/projek/*   /project/:splat    301
/artikel    /article/          301
/artikel/*  /article/:splat    301
```

Redirect 301 memberi tahu mesin pencari bahwa halamannya pindah permanen. Tautan lama yang mungkin sudah tersebar tetap sampai ke halaman yang benar.

## Cara mengeceknya

- Buka `/robots.txt`, `/sitemap-index.xml`, dan `/rss.xml` di browser. Ketiganya harus terbuka tanpa error.
- Daftarkan sitemap di Google Search Console, lalu lihat apakah statusnya berhasil dibaca.
- Cek satu halaman dua bahasa: lihat source, pastikan canonical menunjuk ke dirinya sendiri dan hreflang menunjuk ke pasangannya.
- Buka satu URL lama (misalnya `/artikel/`) dan pastikan diarahkan dengan status 301.

## Ringkasnya

Gak ada yang rumit di sini. Yang bikin repot biasanya bukan konfigurasinya, tapi ketidakkonsistenan kecil: garis miring yang beda antara sitemap dan RSS, draf yang bocor ke feed, atau hreflang yang menunjuk ke halaman yang belum ada.

Kalau situs statismu sudah jalan tapi belum muncul di Google, atau muncul dengan URL yang dobel, biasanya sumber masalahnya ada di salah satu dari enam bagian di atas. Itu salah satu hal yang bisa aku bantu audit.
