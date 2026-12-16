---
title: "Schema Person, BlogPosting, dan CreativeWork di Situs Portofolio: Apa yang Aku Pasang dan Kenapa"
seoTitle: "Schema Person, BlogPosting, CreativeWork di Portofolio"
description: Tiga jenis structured data yang dipasang di situs portofolio ini, isi field-nya, dan alasan memilih field itu. Plus cara mengeceknya sendiri.
date: 2026-12-10
draft: false
tags:
  - SEO Teknis
  - Schema
  - Astro
kategori:
  - seo
---

Situs portofolio punya tiga jenis halaman yang beda tujuannya: halaman profil, halaman artikel, dan halaman proyek. Supaya mesin pencari paham bedanya, tiap jenis halaman di situs ini membawa structured data (JSON-LD) sendiri.

Ini bukan trik ranking. Google sendiri bilang structured data membantu mereka memahami isi halaman, dan sebagian bisa memunculkan tampilan khusus di hasil pencarian. Tapi gak ada jaminan tampil. Buatku alasannya lebih sederhana: kalau mesin pencari dan alat AI membaca halaman ini, aku pengin mereka gak salah tangkap siapa penulisnya dan halaman ini tentang apa.

## Halaman profil: `Person`

Beranda adalah halaman tentang aku, jadi tipenya `Person`:

```js
{
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profil.nama,
  url: 'https://asazukhal.me/',
  jobTitle: 'UI Designer, SEO Specialist & Frontend Developer',
  email: `mailto:${profil.email}`,
  knowsAbout: profil.keahlian,
  sameAs: [linkedin, instagram],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'University of Muhammadiyah Malang' },
}
```

Beberapa catatan soal pilihan field-nya:

- **`sameAs`** berisi profil LinkedIn dan Instagram. Ini cara bilang "orang yang sama juga ada di sini". Aku cuma memasukkan akun yang memang aku kelola, bukan semua akun yang pernah dibuat.
- **`knowsAbout`** diambil dari daftar keahlian yang sama dengan yang tampil di halaman. Jadi isinya gak beda dengan yang dibaca pengunjung.
- **`jobTitle`** ditulis sesuai yang tampil di profil. Structured data yang isinya beda dengan konten halaman justru melanggar pedoman Google.

Semua nilai diambil dari satu file data (`profil.json`) yang juga dipakai untuk menampilkan halaman. Jadi kalau aku ganti jabatan atau tambah keahlian, tampilan dan schema berubah bersamaan. Gak ada dua sumber yang bisa saling beda.

## Halaman artikel: `BlogPosting`

Tiap artikel membawa `BlogPosting`:

```js
{
  '@type': 'BlogPosting',
  headline: d.title,
  description: d.description,
  datePublished: d.date.toISOString(),
  inLanguage: 'id-ID',
  mainEntityOfPage: url,
  image: cover,          // hanya kalau artikel punya cover
  author: { '@type': 'Person', name: profil.nama, url: 'https://asazukhal.me/' },
  keywords: d.tags.join(', '),
}
```

Yang penting di sini:

- **`author`** menunjuk ke `Person` yang sama dengan beranda, lengkap dengan URL-nya. Jadi tiap artikel tersambung ke halaman profil.
- **`image`** cuma dimasukkan kalau artikelnya memang punya gambar sampul. Aku gak mau mengisi gambar placeholder hanya supaya field-nya terisi.
- **`datePublished`** dari tanggal di frontmatter, yaitu tanggal yang sama dengan yang tampil di halaman.

Yang belum ada: `dateModified`. Untuk artikel yang nanti diperbarui, field ini perlu ditambahkan, dan nilainya harus jujur, yaitu tanggal isi benar-benar berubah, bukan tanggal build.

## Halaman proyek: `CreativeWork`

Halaman proyek berisi studi kasus pekerjaan. Tipe yang paling pas menurutku `CreativeWork`:

```js
{
  '@type': 'CreativeWork',
  name: d.title,
  description: d.description,
  dateCreated: d.date.toISOString(),
  url,
  image: [cover, ...gallery],
  sameAs: d.url,        // hanya kalau proyeknya punya URL publik
  keywords: d.tags.join(', '),
  creator: { '@type': 'Person', name: profil.nama, url },
}
```

`creator` lagi-lagi menunjuk ke orang yang sama. `sameAs` cuma diisi kalau proyeknya memang punya alamat publik. Proyek yang gak publik tetap tampil, tapi tanpa tautan keluar.

## Kenapa semuanya menunjuk ke satu `Person`

Kalau dilihat bareng, polanya sama: profil, artikel, dan proyek semuanya bilang "dibuat oleh orang ini, yang URL-nya asazukhal.me". Itu yang aku kejar. Buat situs portofolio, pertanyaan paling penting dari pengunjung (dan mesin) adalah "siapa yang mengerjakan ini, dan bisa dipercaya gak?". Structured data gak menjawab "bisa dipercaya", tapi setidaknya menjawab "siapa" dengan konsisten.

## Cara mengeceknya sendiri

Tiga cara yang bisa dipakai siapa saja:

1. **Lihat source halaman.** Cari `application/ld+json`. Pastikan isinya JSON yang valid dan nilainya sama dengan yang tampil di halaman.
2. **Rich Results Test** dari Google (search.google.com/test/rich-results). Tempel URL halaman, lihat tipe apa yang terdeteksi dan apakah ada error atau peringatan.
3. **Schema Markup Validator** (validator.schema.org) untuk mengecek kecocokan dengan kosakata schema.org secara umum, bukan cuma yang didukung Google.

Satu hal yang sering terlewat: halaman draf. Di situs ini, halaman yang masih draf diberi `noindex`, jadi walaupun schema-nya terpasang, halaman itu gak masuk indeks sampai benar-benar terbit.

## Ringkasnya

- Satu jenis halaman, satu tipe schema yang sesuai isinya.
- Semua nilai diambil dari data yang sama dengan yang tampil, supaya gak ada perbedaan.
- Semua halaman menunjuk ke satu `Person`.
- Field opsional cuma diisi kalau datanya memang ada.

Kalau situs perusahaan atau portofoliomu belum punya structured data, atau punya tapi isinya gak sinkron dengan halaman, aku bisa bantu mengecek dan merapikannya.
