---
title: "Situs Dua Bahasa di Astro tanpa Plugin i18n: Cara Situs Ini Menyusun /id dan /en"
seoTitle: "Situs Dua Bahasa di Astro tanpa Plugin i18n"
description: "Kamus teks antarmuka, dua fungsi path, terjemahan projek yang jatuh ke bahasa Indonesia, dan tombol bahasa berupa link biasa. Plus yang masih satu bahasa."
date: 2026-12-19
draft: true
terbit_otomatis: true
tags:
  - Astro
  - Multibahasa
  - SEO Teknis
kategori:
  - aplikasi
  - seo
---

Sebagian calon klienku gak membaca bahasa Indonesia, jadi portofolio ini perlu versi Inggris. Tapi aku juga gak mau mengurus dua situs. Solusinya: bahasa Indonesia tetap di root (`/`), bahasa Inggris di bawah `/en/`, dan keduanya dibangun dari kode yang sama.

Astro punya fitur routing i18n bawaan. Di situs ini aku gak memakainya. Kebutuhannya kecil, dan beberapa fungsi pendek ternyata cukup. Ini susunannya.

## Halaman mana saja yang punya versi Inggris

Gak semua. Dari 43 halaman HTML di hasil build terakhir, yang punya pasangan `/en/` adalah beranda, daftar projek, dan 17 halaman projek. Artikel, halaman daftar artikel, dan halaman 404 cuma ada dalam bahasa Indonesia.

Keputusan ini disengaja. Halaman projek adalah yang paling sering dibuka calon klien dari luar negeri, jadi itu yang diterjemahkan dulu. Artikel ditulis untuk pembaca Indonesia, dan menerjemahkannya berarti dua kali kerja untuk setiap tulisan baru.

Secara file, halaman Inggris cuma pembungkus tipis. Isi `src/pages/en/index.astro`:

```astro
---
import Home from '../../views/Home.astro';
---
<Home lang="en" />
```

Semua logika tampilan ada di `src/views/`, dan halaman di `src/pages/` dan `src/pages/en/` cuma mengirim `lang` yang berbeda.

## Teks antarmuka dalam satu kamus

Label menu, tombol, dan judul bagian disimpan di `src/i18n/ui.ts` sebagai objek dengan dua kunci, `id` dan `en`. Komponen mengambilnya lewat fungsi `t()`:

```ts
export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key] ?? ui.id[key];
}
```

`UiKey` diturunkan dari kamus bahasa Indonesia. Jadi kalau aku salah ketik nama kunci di komponen, `astro check` langsung protes. Kalau satu kunci belum ada di versi Inggris, teksnya jatuh ke bahasa Indonesia, bukan kosong.

## Dua fungsi kecil untuk path

Ada dua fungsi yang dipakai hampir di semua komponen:

```ts
export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === 'en' ? `/en${clean === '/' ? '/' : clean}` : clean;
}

export function basePath(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}
```

`localePath` mengubah `/project/x/` jadi `/en/project/x/` kalau bahasanya Inggris. `basePath` melakukan kebalikannya. Dengan dua fungsi ini, komponen gak perlu tahu sedang berada di bahasa apa. Cukup tulis path versi Indonesia, lalu bungkus dengan `localePath`.

## Data profil: Inggris menimpa Indonesia

Profil (bio, teks ajakan, label tombol) ada di `src/data/profil.json` dan `profil.en.json`. File Inggris cuma berisi kolom yang memang beda bahasa. Nama, link media sosial, email, dan daftar keahlian gak ditulis ulang:

```ts
export function getProfil(lang: Lang = 'id') {
  if (lang === 'id') return profilId;
  return { ...profilId, ...profilEn, cta: { ...profilId.cta, ...profilEn.cta } };
}
```

Objek `cta` digabung terpisah karena bentuknya bersarang. Tanpa baris itu, satu kolom `cta` yang belum diterjemahkan akan membuat seluruh objek `cta` versi Indonesia hilang.

## Projek: satu file terjemahan per projek

Terjemahan projek ada di `src/content/projek-en/` dengan nama file yang sama persis dengan versi Indonesia. Schema-nya sengaja sempit: cuma `title`, `description`, `role`, dan isi cerita. Tanggal, gambar, tag, urutan, dan status draf tetap diambil dari file Indonesia, jadi gak mungkin dua versi punya tanggal yang beda.

Di `src/lib/projek.ts`, kalau file Inggris belum ada, halaman `/en/project/...` tetap dibangun dengan teks Indonesia. Saat ini ke-17 projek sudah punya terjemahan, jadi cadangan ini belum pernah kepakai di situs live.

## Tombol bahasa berupa link biasa

Tombol ID/EN di `LangSwitch.astro` adalah dua elemen `<a>`, tanpa JavaScript. Komentar di komponennya menyebut alasannya: supaya Google bisa membaca dua versi. Setiap link juga diberi `hreflang` dan `lang`.

Tujuan link ditentukan di layout:

```ts
const switchHref = {
  id: alternates.id ?? (lang === 'id' ? base : '/'),
  en: alternates.en ?? (lang === 'en' ? Astro.url.pathname : '/en/'),
};
```

Kalau halaman punya pasangan, tombol menuju pasangannya. Kalau gak punya, misalnya di halaman artikel, tombol EN membawa ke beranda Inggris. Ini lebih baik daripada link ke `/en/article/...` yang gak ada dan berakhir di 404.

Tag `hreflang` di `<head>` mengikuti aturan yang sama: cuma dipasang kalau halaman mengirim pasangan `id` dan `en` sekaligus. Bagian itu sudah aku bahas di artikel soal robots.txt dan sitemap, jadi gak aku ulang di sini.

## Yang masih satu bahasa, dan perlu diputuskan

Waktu menelusuri kodenya untuk tulisan ini, aku menemukan beberapa hal yang belum rapi:

- **Artikel di beranda Inggris menuju halaman berbahasa Indonesia.** Awalnya tanpa keterangan: kamus sudah punya kunci `article.langNote` berisi "In Indonesian", tapi belum dipakai di komponen mana pun. Sejak 16 Desember 2026 label itu tampil di kartu artikel versi Inggris, misalnya "Articles · December 24, 2026 · In Indonesian".
- **Menu "Search" di versi Inggris menuju `/article/#cari`**, halaman bahasa Indonesia. Hasil pencarian projeknya pun menautkan ke `/project/...`, bukan `/en/project/...`.
- **Halaman 404 cuma bahasa Indonesia.** Aku cek dengan `curl` pada 5 Desember 2026: URL ngasal di bawah `/en/` tetap mengembalikan halaman dengan `<html lang="id">`.
- **Label tab beranda** (All, Work, Articles, About) memakai bahasa Inggris di kedua versi. Ini tertulis begitu di kamus versi Indonesia, jadi kelihatannya pilihan gaya, tapi tetap perlu aku pastikan konsisten dengan label lain.

Gak ada yang merusak, tapi pengunjung yang memilih bahasa Inggris bisa tiba-tiba mendarat di halaman Indonesia tanpa diberi tahu. Yang paling murah diperbaiki, label `article.langNote` di kartu artikel, sudah terpasang. Sisanya masih antre.

## Kenapa gak pakai fitur i18n bawaan Astro

Fitur routing i18n Astro berguna kalau semua halaman ada di semua bahasa dan butuh deteksi bahasa atau aturan fallback yang lebih lengkap. Di sini seluruh bagian artikel cuma satu bahasa, dan aturan fallback-nya sederhana: kalau gak ada, pakai bahasa Indonesia. Kode untuk itu muat dalam satu file 179 baris, dan sebagian besar isinya kamus.

Kalau suatu saat artikel ikut diterjemahkan, struktur ini masih bisa dipakai. Tinggal tambah koleksi `artikel-en` dengan pola yang sama seperti `projek-en`.

Kalau bisnismu butuh situs dua bahasa tapi gak mau mengurus dua situs terpisah, aku bisa bantu menyusun strukturnya dari awal, termasuk memutuskan halaman mana yang memang perlu diterjemahkan.
