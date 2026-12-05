---
title: "Memasang Google Analytics 4 di Situs Astro tanpa Plugin: 9 Baris dan Tiga Catatan"
description: GA4 di situs ini dipasang langsung di layout dengan tag gtag.js, tanpa integrasi tambahan. Ini kodenya, alasan pakai is:inline, dan tiga hal yang belum beres, termasuk kunjungan dari laptop sendiri yang ikut terhitung.
date: 2026-12-20
draft: true
terbit_otomatis: true
tags:
  - Google Analytics 4
  - Astro
  - Pengukuran
kategori:
  - seo
  - aplikasi
---

Versi Astro situs ini sempat jalan beberapa hari tanpa analytics, jadi aku gak tahu halaman mana yang dibuka orang dan dari mana mereka datang. GA4 baru dipasang pada 4 Desember 2026, dalam satu commit yang menambah 9 baris ke satu file.

Tulisan ini isinya cara pasangnya, kenapa aku gak memakai plugin, dan catatan yang muncul waktu aku membaca ulang kodenya. Gak ada angka trafik di sini. Datanya masih terlalu sedikit untuk disimpulkan apa pun.

## Kenapa di layout

Semua halaman di situs ini, dari beranda sampai halaman 404, dirender lewat satu file: `src/layouts/Layout.astro`. Jadi tag GA4 cukup ditaruh di `<head>` file itu dan otomatis ikut ke 43 halaman hasil build. Gak perlu menyentuh halaman satu per satu.

Ini kodenya, dengan ID pengukuran aku samarkan:

```astro
<script is:inline async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script is:inline>
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag("js", new Date());
  gtag("config", "G-XXXXXXXXXX");
</script>
```

Bentuknya sama dengan potongan yang diberikan GA4 saat membuat aliran data web. Bedanya cuma atribut `is:inline`.

## Kenapa harus `is:inline`

Secara default, Astro memproses setiap tag `<script>` di komponen: dibundel, diperkecil, dan dijadikan modul JavaScript. Untuk skrip buatan sendiri itu bagus. Untuk potongan gtag, itu justru masalah.

Di dalam modul, fungsi `gtag` yang dideklarasikan gak lagi jadi fungsi global. Padahal pustaka gtag.js dan potongan kode lain mengandalkan `window.dataLayer` dan pola fungsi global itu. `is:inline` memberi tahu Astro untuk menaruh skrip apa adanya, tanpa diproses.

Ada satu efek samping yang perlu diingat. Skrip `is:inline` disalin ke setiap halaman. Di sini ukurannya kecil, sekitar 175 karakter per halaman, jadi gak masalah.

## Kenapa gak pakai plugin

Ada beberapa pilihan lain. Astro punya integrasi Partytown yang memindahkan skrip pihak ketiga ke web worker supaya gak membebani thread utama. Ada juga Google Tag Manager, yang memudahkan menambah tag tanpa mengubah kode.

Untuk situs sekecil ini aku belum butuh keduanya. Satu-satunya skrip pihak ketiga di situs ini adalah gtag.js itu sendiri, dan atribut `async` sudah membuatnya gak menahan tampilan halaman. GTM baru masuk akal kalau tag-nya mulai banyak atau ada orang lain yang perlu mengubah tag tanpa menyentuh repo. Partytown menambah lapisan yang perlu dipahami saat ada data yang gak masuk, dan aku lebih memilih setup yang gampang di-debug.

## Catatan 1: kunjungan dari laptop sendiri ikut terhitung

Tag GA4 di layout gak punya syarat apa pun. Artinya, waktu aku menjalankan `npm run dev` dan membuka situs di `localhost`, tag yang sama ikut jalan dan mengirim data ke properti yang sama. Begitu juga saat aku membuka pratinjau artikel draf.

Untuk situs yang kunjungannya masih sedikit, ini bisa membuat angka melenceng cukup jauh. Ada dua cara menanganinya:

- **Di kode**: bungkus tag dengan `{import.meta.env.PROD && (...)}`, supaya cuma ikut di hasil build produksi.
- **Di GA4**: pasang filter data untuk lalu lintas internal atau developer.

Cara pertama lebih bersih karena datanya gak pernah terkirim. Ini belum aku terapkan.

## Catatan 2: yang terukur baru tampilan halaman

Perintah `gtag("config", ...)` mengirim event `page_view` di setiap halaman. Selain itu, GA4 punya enhanced measurement yang bisa mencatat scroll, klik keluar, dan beberapa interaksi lain secara otomatis, tergantung pengaturan di admin GA4.

Yang belum ada adalah event untuk hal yang paling penting di situs portofolio: orang yang mau menghubungi aku. Tombol "Konsultasi" di situs ini adalah link `mailto:`. Di kode gak ada event khusus untuk klik tombol itu. Apakah enhanced measurement mencatat klik `mailto:` sebagai klik keluar, aku belum memastikannya. Itu harus dicek di DebugView sebelum aku menganggapnya terukur.

Kalau ternyata gak tercatat, solusinya kecil: tambah `gtag('event', ...)` saat tombol diklik, lalu tandai event itu sebagai key event di GA4.

## Catatan 3: belum ada mode persetujuan

Situs ini gak punya banner persetujuan cookie dan gak memakai Consent Mode. GA4 langsung jalan begitu halaman dibuka.

Aku gak mau menulis kesimpulan hukum di sini, karena aturannya tergantung negara pengunjung dan aku bukan ahli hukum. Yang bisa aku bilang: untuk situs klien yang menyasar pengunjung dari wilayah dengan aturan privasi ketat seperti Eropa, urusan persetujuan biasanya perlu dibahas sejak awal, bukan setelah tag terpasang.

## Cara mengecek pemasangannya

Tanpa perlu menunggu laporan:

1. Buka situs, lalu buka laporan Realtime di GA4. Kunjunganmu seharusnya muncul dalam beberapa detik.
2. Di DevTools, tab Network, saring dengan kata `collect`. Setiap tampilan halaman seharusnya memicu satu permintaan ke server Google.
3. Pasang ekstensi Tag Assistant atau aktifkan debug mode, lalu lihat event apa saja yang terkirim di DebugView.

Langkah kedua juga berguna untuk mengecek catatan pertama: jalankan situs di lokal, dan lihat apakah permintaan `collect` tetap terkirim.

## Yang aku pegang

Untuk situs statis kecil, cara paling sederhana sering kali cukup. Satu tag di layout, `is:inline` supaya gak diubah Astro, `async` supaya gak menahan halaman. Bagian yang lebih butuh dipikirkan justru apa yang mau diukur dan data siapa yang ikut masuk.

Kalau GA4 di situsmu sudah terpasang tapi kamu gak yakin angka konversinya bisa dipercaya, aku bisa bantu mengecek pemasangannya dan menyusun event yang memang penting untuk bisnismu.
