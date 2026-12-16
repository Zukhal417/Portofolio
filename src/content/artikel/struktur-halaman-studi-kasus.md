---
title: "Struktur Halaman Studi Kasus di Portofolio Ini: Dari Frontmatter sampai Lightbox"
seoTitle: "Struktur Halaman Studi Kasus di Portofolio Ini"
description: "Satu file Markdown per projek, dua tata letak tergantung ada modul studi kasus atau tidak, dan gambar 1400px dengan versi 2x untuk zoom. Begini susunannya."
date: 2026-12-13
draft: false
tags:
  - Portofolio
  - Studi Kasus
  - Astro
kategori:
  - design
  - aplikasi
---

Calon klien yang membuka halaman projek biasanya cuma punya beberapa pertanyaan: ini projek apa, dia mengerjakan bagian mana, hasilnya seperti apa, dan bagaimana cara menghubunginya. Halaman projek di situs ini aku susun supaya keempat jawaban itu ketemu tanpa harus menggulir jauh.

Ini bedah strukturnya, dari data sampai tampilan.

## Satu projek, satu file

Setiap projek adalah satu file Markdown di `src/content/projek/`. Frontmatter-nya memuat data yang tampil di halaman:

```yaml
title: Kos Design System
role: UI Design
kategori:
  - design
tags:
  - UI Design
  - Design System
order: 2
cover: /images/case-study/kos-design-system/01-cover.webp
caseStudy:
  - /images/case-study/kos-design-system/01-cover.webp
  - /images/case-study/kos-design-system/02-overview.webp
```

Isi di bawah frontmatter adalah cerita projeknya. Di projek yang punya modul gambar, ceritanya biasanya berbentuk "penjelasan gambar": satu subjudul per modul, supaya orang yang gak sempat memperbesar gambar tetap tahu isinya.

Urutan projek di daftar diatur di `src/lib/projek.ts`: projek unggulan dulu, lalu angka `order`, lalu tanggal terbaru.

```ts
.sort(
  (a, b) =>
    Number(b.data.featured) - Number(a.data.featured) ||
    a.data.order - b.data.order ||
    b.data.date.getTime() - a.data.date.getTime(),
);
```

Aku sengaja gak cuma mengandalkan tanggal. Projek terbaru belum tentu yang paling relevan untuk calon klien, jadi urutannya perlu bisa diatur manual.

## Dua tata letak dalam satu komponen

Halaman projek dirender oleh `src/views/ProjectDetail.astro`. Komponen ini punya dua cabang:

```astro
{studi.length > 0 ? (
  <div class="cs__flow"> ... </div>
) : (
  <div class="cs__grid"> ... </div>
)}
```

**Kalau `caseStudy` diisi**, urutannya: judul dan deskripsi, kotak info (peran, bulan mulai, tools), cerita singkat, lalu tumpukan gambar studi kasus. Gambar ditumpuk rapat tanpa jarak, mirip presentasi di Behance, jadi terbaca seperti satu dokumen panjang.

**Kalau gak ada**, halaman memakai sampul, galeri screenshot, cerita, dan kotak info di samping.

Saat ini semua 17 projek di situs ini memakai modul studi kasus, jadi tata letak kedua lebih berfungsi sebagai cadangan. Aku tetap mempertahankannya karena projek kecil gak selalu butuh presentasi lengkap. Kadang tiga screenshot sudah cukup.

## Gambar modul: 1400px, plus versi 2x

Modul studi kasus disimpan sebagai WebP selebar 1400px di `public/images/case-study/<projek>/`. Di sebelahnya ada folder `2x/` berisi versi 2800px. Dari hitunganku di folder itu, ada 123 file modul, rata-rata sekitar 42 KB per file, dan versi 2x-nya rata-rata sekitar 90 KB.

Versi 2x gak dimuat di halaman biasa. Komponen cuma mengecek apakah filenya ada:

```ts
const versi2x = (src: string) => {
  const p = src.replace(/\/([^/]+)$/, '/2x/$1');
  return imageSize(p) ? p : undefined;
};
```

Kalau ada, path-nya dititipkan di atribut `data-full`, dan baru dipakai saat gambar diperbesar.

## Ukuran gambar dibaca saat build

Supaya halaman gak loncat waktu gambar selesai dimuat, setiap `<img>` butuh `width` dan `height` yang benar. Gambar di `public/` gak diproses Astro, jadi aku menulis pembaca ukuran kecil di `src/lib/imageSize.ts`. Fungsi ini membuka file saat build dan membaca header PNG, JPEG, atau WebP untuk mendapatkan lebar dan tingginya.

Gambar pertama dimuat lebih dulu, sisanya belakangan:

```astro
loading={i === 0 ? 'eager' : 'lazy'}
fetchpriority={i === 0 ? 'high' : undefined}
```

Gambar pertama hampir selalu yang terlihat duluan di layar, jadi itu yang diprioritaskan. Sisanya baru diambil ketika pembaca menggulir mendekatinya.

## Lightbox: semua modul dalam satu layar gelap

Klik salah satu gambar membuka `<dialog>` layar penuh dari komponen `Lightbox.astro`. Isinya bukan satu gambar saja, tapi semua modul ditempel jadi satu dokumen panjang, langsung di posisi gambar yang diklik. Klik dokumennya untuk memperbesar di titik itu, klik lagi untuk kembali. Tombol Esc, tombol X, atau klik area gelap untuk menutup.

Di lightbox, setiap gambar diberi `srcset` dengan dua ukuran, 1400w dan 2800w. Browser yang memilih: versi besar cuma diambil kalau layar atau zoom memang membutuhkannya.

Kenapa gak digabung jadi satu file gambar panjang saja? Komentar di komponennya menjelaskan alasannya: WebP punya batas dimensi 16383px, dan gambar sangat panjang gampang membuat Safari di iPhone crash. Jadi filenya tetap dipotong per bagian, dan penyatuannya dilakukan di tampilan.

## Info, ajakan, dan projek lain

Kotak info memakai `<dl>`: Peran, Mulai, dan Tools & bidang. Ini bagian yang paling sering dicari orang yang sedang menilai siapa mengerjakan apa, jadi letaknya langsung di bawah judul, sebelum cerita dan tumpukan gambar. Awalnya kotak ini ada sesudah cerita, sekitar 2.250 piksel dari atas di layar desktop. Pada 16 Desember 2026 aku naikkan, karena orang yang menilai portofolio jarang menggulir sejauh itu.

Di bawah gambar ada tombol "Buka projek" (hanya kalau projeknya punya URL publik) dan kartu ajakan dengan teks "Mau dibikinin yang kayak gini?". Paling bawah ada dua projek lain sebagai bacaan berikutnya.

## Dua bahasa tanpa duplikasi data

Versi Inggris ada di `src/content/projek-en/` dengan nama file yang sama. File itu cuma berisi judul, deskripsi, peran, dan cerita. Tanggal, gambar, tag, dan urutan tetap diambil dari versi Indonesia. Kalau terjemahannya belum ada, halaman `/en/project/...` memakai teks Indonesia, dan layout memasang `hreflang` berdasarkan pasangan path yang dikirim halaman projek.

## Yang aku pegang dari struktur ini

- Data projek dan tampilannya terpisah. Menambah projek cukup dengan menambah satu file dan satu folder gambar.
- Gambar besar ada, tapi cuma dimuat saat diminta.
- Teks penjelasan selalu ada di samping gambar. Gambar studi kasus enak dilihat, tapi gak bisa dibaca mesin pencari maupun pembaca layar sebaik teks.

Kalau portofolio atau halaman studi kasus perusahaanmu masih berupa kumpulan screenshot tanpa cerita, aku bisa bantu menyusun ulang strukturnya supaya lebih mudah dinilai calon klien.
