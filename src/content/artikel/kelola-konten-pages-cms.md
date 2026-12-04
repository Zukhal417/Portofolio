---
title: "Mengelola Konten Situs Astro Pakai Pages CMS: Konfigurasi di Situs Ini"
description: Situs ini statis, tapi isinya tetap bisa diedit dari browser lewat Pages CMS. Ini isi file .pages.yml-nya, cara field di CMS dicocokkan dengan schema Astro, dan beberapa hal yang sengaja gak lewat CMS.
date: 2026-12-12
draft: true
terbit_otomatis: true
tags:
  - Astro
  - Pages CMS
  - Situs Statis
kategori:
  - aplikasi
---

Situs statis punya satu kelemahan yang sering bikin klien ragu: buat mengganti satu kalimat, seseorang harus membuka editor kode, mengubah file, lalu commit. Buat developer itu biasa. Buat pemilik bisnis yang cuma mau mengganti nomor WhatsApp, itu penghalang.

Di situs ini aku pakai Pages CMS untuk menutup celah itu. Pages CMS membaca repo GitHub, menampilkan isinya sebagai form di browser, lalu menyimpan perubahan sebagai commit biasa. Gak ada database dan gak ada server tambahan. Situsnya tetap Astro yang dibangun Cloudflare Pages setiap ada commit baru.

Semua pengaturannya ada di satu file di root repo: `.pages.yml`.

## Tempat gambar: `media`

Bagian paling atas mengatur ke mana gambar yang di-upload disimpan:

```yaml
media:
  input: public/images
  output: /images
```

`input` adalah folder di repo, `output` adalah path yang ditulis ke file konten. Jadi gambar yang di-upload lewat CMS masuk ke `public/images/`, dan di frontmatter tertulis `/images/nama-file.webp`. Astro menyalin isi `public/` apa adanya ke hasil build, jadi path itu langsung valid di situs live.

## Koleksi artikel: field CMS harus cocok dengan schema

Artikel didefinisikan sebagai `collection` yang menunjuk ke folder yang sama dengan content collection Astro:

```yaml
- name: artikel
  label: Artikel
  type: collection
  path: src/content/artikel
  filename: "{primary}.md"
```

Field-nya (judul, deskripsi, tanggal, tag, kategori, cover, draft, isi) aku samakan satu per satu dengan schema di `src/content.config.ts`. Contohnya kategori. Di Astro, nilainya dibatasi:

```ts
kategori: z.array(z.enum(['seo', 'aplikasi', 'design'])).default([]),
```

Di CMS, field yang sama dibuat sebagai `select` dengan pilihan yang persis sama dan `multiple: true`. Kalau di CMS aku pakai teks bebas, cukup satu salah ketik ("desain" alih-alih "design") untuk membuat build gagal, karena Zod menolak nilai di luar daftar. Dengan pilihan tertutup, kesalahan itu gak bisa terjadi dari sisi editor.

Prinsip yang sama berlaku untuk tanggal (`type: date` di CMS, `z.coerce.date()` di Astro) dan draft (`type: boolean`, default `false` di kedua tempat).

## Nama file = URL

Baris `filename: "{primary}.md"` kelihatannya kecil, tapi menentukan URL artikel. Menurut dokumentasi Pages CMS, token `{primary}` diisi dari field utama (di sini `title`) yang sudah dijadikan slug. Halaman artikel di situs ini dibangun dari ID entri, yang berasal dari nama file:

```ts
return semua.map((artikel) => ({ params: { slug: artikel.id }, props: { artikel } }));
```

Akibatnya, judul yang panjang menghasilkan URL yang panjang juga. Itu sebabnya artikel yang aku siapkan di luar CMS memakai nama file pendek yang aku tentukan sendiri. Kalau lewat CMS, file-nya perlu diganti nama sebelum terbit, bukan sesudahnya. Mengganti nama setelah terbit berarti URL lama mati dan perlu redirect.

## Isi artikel tersimpan sebagai Markdown

Field isi artikel memakai `type: rich-text`. Editornya visual, tapi menurut dokumentasi Pages CMS, rich-text menyimpan Markdown secara default, dan untuk field `body` isinya ditulis di bawah frontmatter. Jadi file yang dihasilkan CMS bentuknya sama dengan file yang aku tulis manual. Astro gak perlu tahu sebuah artikel datang dari mana.

## Bukan cuma artikel: profil dan data JSON

Selain koleksi Markdown, `.pages.yml` juga mengatur file JSON tunggal dengan `type: file`:

```yaml
- name: profil
  label: Profil
  type: file
  path: src/data/profil.json
  format: json
```

Isi profil (nama, bio, email, link tombol konsultasi, daftar keahlian, teks kartu ajakan) diambil dari file ini oleh komponen tampilan dan juga oleh structured data. Ada juga versi Inggrisnya (`profil.en.json`) dan data pengalaman kerja. Artinya, mengganti teks tombol "Konsultasi" atau menambah satu keahlian gak perlu menyentuh kode sama sekali.

## Projek dua bahasa

Projek Indonesia dan Inggris ada di dua folder terpisah. Supaya pasangannya ketemu, nama file versi Inggris harus sama persis dengan versi Indonesia. Di CMS aku gak memakai judul sebagai nama file untuk koleksi ini, tapi field `slug` yang diisi manual:

```yaml
- name: projek-en
  filename: "{fields.slug}.md"
```

Label field-nya sengaja menulis aturannya langsung: samakan dengan nama file projek Indonesia. Kalau gak cocok, versi Inggris gak dipakai dan halaman `/en/` jatuh ke teks Indonesia. Gak error, cuma diam-diam gak diterjemahkan.

## Yang sengaja gak ada di CMS

Penerbitan terjadwal di situs ini memakai tanda `terbit_otomatis: true` di frontmatter, yang dibaca oleh skrip di GitHub Actions. Field itu gak aku daftarkan di `.pages.yml`, dan juga gak ada di schema Astro. Jadi artikel terjadwal masih aku siapkan langsung sebagai file.

Ada satu hal yang belum aku uji: apakah Pages CMS mempertahankan key frontmatter yang gak terdaftar (seperti `terbit_otomatis`) ketika artikel itu dibuka dan disimpan ulang dari CMS. Sampai aku cek, aturanku sederhana: artikel terjadwal gak diedit lewat CMS sebelum terbit.

Jujur juga soal pemakaiannya. Sejauh ini sebagian besar artikel di situs ini aku tulis langsung sebagai file `.md`, karena aku memang kerja di editor kode tiap hari. CMS-nya lebih berguna untuk perubahan kecil dari HP, atau kalau nanti ada orang lain yang ikut mengisi konten.

## Kenapa pilih ini daripada CMS dengan database

- Konten tetap berupa file di repo. Riwayat perubahan ada di Git, dan pindah ke alat lain gak butuh migrasi data.
- Gak ada server CMS yang harus diperbarui, diamankan, atau dibayar.
- Batasannya juga jelas: semua yang bisa diedit harus didefinisikan dulu di `.pages.yml`. Buat situs kecil, batasan ini justru membantu, karena editor gak bisa mengubah bagian yang gak dimaksudkan untuk diubah.

Kalau kamu punya situs statis dan pengin tim non-teknis bisa mengedit isinya tanpa takut merusak tampilan, setup seperti ini bisa aku bantu pasang dan sesuaikan dengan struktur kontenmu.
