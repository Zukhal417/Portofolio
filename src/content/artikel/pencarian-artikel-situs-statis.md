---
title: "Pencarian di Situs Statis tanpa Server dan tanpa Pustaka: Cara Kerja Kolom Cari di Situs Ini"
seoTitle: "Pencarian di Situs Statis tanpa Server dan Pustaka"
description: "Kolom cari di situs ini cuma mencocokkan teks yang sudah ada di HTML, pakai skrip sekitar 500 karakter. Cara kerjanya, kenapa cukup, dan batasnya."
date: 2026-12-25
draft: true
terbit_otomatis: true
tags:
  - Frontend
  - JavaScript
  - UX
kategori:
  - aplikasi
  - design
---

Situs statis gak punya server yang bisa menjawab pertanyaan "artikel mana yang membahas X?". Biasanya ada tiga pilihan: pakai layanan pencarian pihak ketiga, pakai pustaka pencarian yang membuat indeks saat build, atau saring sendiri di browser.

Situs ini memakai pilihan terakhir, dalam bentuk paling sederhana. Untuk jumlah konten sekarang, itu sudah cukup. Tapi caranya punya batas yang jelas, dan aku tulis juga di sini.

## Dua pintu masuk

Pengunjung bisa sampai ke pencarian lewat dua jalan.

**Kolom cari di sidebar desktop.** Ini form biasa di layout:

```astro
<form class="search" action="/article/" method="get" role="search">
  <input id="cari-side" name="q" type="search" placeholder={t(lang, 'search.placeholder')} />
</form>
```

Menekan Enter mengirim pengunjung ke `/article/?q=kata-kunci`. Karena memakai form HTML biasa, bagian ini tetap jalan walaupun JavaScript di halaman asal belum selesai dimuat.

**Menu Cari di HP dan rel navigasi.** Link-nya menuju `/article/#cari`. Hash `#cari` adalah ID form pencarian di halaman artikel, dan skrip di halaman itu langsung menaruh kursor di kolom input.

## Data pencarian ditanam di HTML

Halaman `/article/` merender semua artikel yang sudah terbit sebagai daftar. Setiap item membawa atribut `data-cari` berisi judul, deskripsi, dan tag dalam huruf kecil:

```astro
<li data-cari={`${a.data.title} ${a.data.description} ${a.data.tags.join(' ')}`.toLowerCase()}>
```

Projek juga ikut dirender di daftar yang sama, dengan atribut `data-projek` dan `hidden`. Projek gak terlihat saat halaman dibuka biasa, dan baru muncul kalau ada kata yang dicari. Jadi halaman daftar artikel tetap berisi artikel, tapi pencarian menjangkau projek juga.

Gak ada file indeks terpisah. Data yang dicari adalah data yang sudah ada di HTML.

## Penyaringnya

Skripnya pendek. Setelah build, panjangnya sekitar 500 karakter:

```ts
function saring(q: string) {
  const kata = q.trim().toLowerCase();
  let tampil = 0;
  items.forEach((li) => {
    const cocok = kata ? (li.dataset.cari ?? '').includes(kata) : !('projek' in li.dataset);
    li.hidden = !cocok;
    if (cocok) tampil++;
  });
  ...
}
```

Setiap kali isi kolom berubah, semua item dicek dengan `includes`. Kalau kolom kosong, artikel tampil semua dan projek disembunyikan lagi. Kalau gak ada yang cocok, muncul pesan "Gak ada yang cocok sama pencarianmu."

Nilai awal kolom diambil dari `?q=` di URL, jadi pencarian dari sidebar langsung tersaring begitu halaman terbuka. Form di halaman ini sendiri memakai `onsubmit="return false"`, karena hasilnya sudah tampil sambil mengetik dan menekan Enter gak perlu memuat ulang halaman.

## Kenapa cara ini cukup untuk sekarang

Saat tulisan ini disiapkan di awal Desember 2026, situs ini punya 3 artikel terbit dan 17 projek, dengan jadwal terbit paling banyak satu artikel per hari. Bahkan kalau jumlahnya jadi ratusan, mencocokkan string di beberapa ratus elemen tetap terjadi dalam sekejap di browser modern.

Keuntungannya jelas: gak ada file tambahan yang diunduh, gak ada layanan luar yang menyimpan kata kunci pengunjung, dan gak ada langkah build ekstra yang bisa rusak.

## Batas yang perlu aku akui

**Yang dicari cuma judul, deskripsi, dan tag.** Isi artikel gak ikut. Kalau seseorang mencari istilah yang cuma muncul di badan tulisan, misalnya nama fungsi di potongan kode, hasilnya kosong.

**Pencocokan per frasa utuh.** `includes` mencari teks yang persis berurutan. Mencari "astro seo" gak akan menemukan artikel yang judulnya memuat "SEO" dan tag-nya "Astro", karena kedua kata itu gak berdampingan dengan urutan itu. Perbaikannya kecil: pecah kata kunci per spasi, lalu syaratkan setiap kata ditemukan di mana saja.

**Gak tahan salah ketik.** "tipografu" gak akan menemukan artikel tipografi. Untuk situs sekecil ini, aku rasa ini masih bisa diterima.

**Belum dua bahasa.** Kolom cari di versi Inggris juga mengirim ke `/article/`, halaman berbahasa Indonesia. Link projek di hasil pencarian menuju `/project/...`, bukan versi `/en/project/...`. Pengunjung versi Inggris yang mencari projek akan mendarat di halaman projek berbahasa Indonesia.

**Kata kunci gak terukur.** Karena pencarian terjadi sepenuhnya di browser, kata yang diketik pengunjung gak tercatat di mana pun. Kecuali yang datang lewat `?q=` dari sidebar: alamat itu ikut terekam sebagai URL halaman di Google Analytics. Pencarian yang diketik langsung di halaman artikel gak meninggalkan jejak.

## Kapan perlu ganti cara

Kalau isi artikel perlu ikut dicari, pilihan yang paling masuk akal untuk situs statis adalah pustaka seperti Pagefind. Pustaka itu membuat indeks dari HTML hasil build, lalu memuat potongan indeks yang dibutuhkan saja saat pengunjung mencari. Di situs ini, aku baru akan pindah kalau jumlah artikel sudah cukup banyak sehingga judul dan deskripsi gak lagi cukup untuk menemukan sesuatu.

Sampai saat itu, perbaikan yang paling berguna justru yang kecil: pencocokan per kata dan arah link yang sesuai bahasa.

## Ringkasnya

Pencarian gak selalu butuh server atau pustaka. Untuk situs dengan puluhan halaman, teks yang sudah ada di HTML ditambah satu `includes` sudah memberi hasil yang berguna. Yang penting adalah tahu batasnya, supaya kamu tahu kapan harus naik ke cara yang lebih serius.

Kalau situs atau katalog produkmu butuh fitur cari tapi kamu ragu harus mulai dari layanan berbayar atau dari yang sederhana, aku bisa bantu menimbang dan membuatkan versi yang sesuai ukuran kontenmu.
