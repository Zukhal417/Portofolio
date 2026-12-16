---
title: "Tipografi Halaman Artikel di Situs Ini: Inter 16px, Line-height 1.75, dan Sekitar 70 Karakter per Baris"
seoTitle: "Tipografi Halaman Artikel: Inter 16px, Line-height 1.75"
description: "Ukuran huruf, jarak baris, lebar kolom, dan font cadangan di halaman artikel ini, langsung dari CSS-nya. Plus alasan tiap angka dan panjang baris terukur."
date: 2026-12-15
draft: false
tags:
  - Tipografi
  - UI Design
  - CSS
kategori:
  - design
---

Halaman artikel adalah tempat orang paling lama tinggal di situs ini. Kalau hurufnya terlalu kecil, barisnya terlalu panjang, atau teksnya sempat "loncat" waktu dimuat, pembaca merasakannya walaupun gak bisa menyebut apa yang salah.

Semua aturan tipografi artikel ada di dua tempat: `src/styles/global.css` untuk isi artikel (`.prose`) dan `src/pages/article/[slug].astro` untuk judul serta baris info di atasnya. Ini angkanya, dan alasan aku memilih angka itu.

## Satu keluarga huruf: Inter

Situs ini cuma memakai satu font, Inter, dalam versi variable dari paket `@fontsource-variable/inter`. Versi variable berarti semua ketebalan (dari tipis sampai 800 untuk judul) ada dalam satu file, gak perlu memuat file terpisah per ketebalan.

```css
font-family: 'Inter Variable', Inter, 'Inter Fallback', system-ui, -apple-system, 'Segoe UI', sans-serif;
```

Inter memang dirancang untuk teks di layar, dan huruf kecilnya relatif tinggi, jadi tetap terbaca di ukuran kecil seperti label 13px. Itu penting karena halaman di sini banyak memuat teks kecil: tanggal, chip tag, dan isi tabel.

Satu font untuk judul dan isi juga keputusan desain yang disengaja. Hierarki dibangun dari ukuran dan ketebalan, bukan dari kombinasi dua jenis huruf. Lebih sedikit yang harus dimuat, lebih sedikit yang bisa bertabrakan.

## Font cadangan yang ukurannya disamakan

Selama Inter belum selesai diunduh, browser menampilkan font cadangan. Masalahnya, Arial atau Helvetica punya ukuran dan proporsi yang beda dari Inter. Begitu Inter masuk, teks berubah ukuran dan paragraf bisa bergeser.

Di `global.css` ada font cadangan buatan yang metrik-nya disetel mendekati Inter:

```css
@font-face {
  font-family: 'Inter Fallback';
  src: local('Arial'), local('Helvetica Neue'), local('Helvetica');
  size-adjust: 105.5%;
  ascent-override: 90.44%;
  descent-override: 22.52%;
  line-gap-override: 0%;
}
```

`size-adjust` memperbesar Arial sedikit supaya lebarnya mirip Inter, dan tiga override lainnya menyamakan tinggi baris. Hasilnya, saat font asli menggantikan cadangannya, perubahan tata letaknya kecil.

Selain itu, layout memasang `preload` untuk file subset latin, karena file itu yang dipakai hampir semua teks:

```astro
<link rel="preload" href={interLatin} as="font" type="font/woff2" crossorigin />
```

## Isi artikel: 16px, line-height 1.75

```css
.prose { font-size: 16px; line-height: 1.75; color: var(--text-2); }
.prose > * + * { margin-top: 1em; }
```

**16px** adalah ukuran default browser, dan buat sebagian besar pembaca di HP itu ukuran yang nyaman tanpa perlu zoom. Aku gak mengecilkannya demi "kelihatan rapi".

**Line-height 1.75** lebih longgar dari teks lain di situs ini (body umum memakai 1.55). Artikel di sini cukup panjang dan padat istilah, jadi ruang ekstra antarbaris membantu mata gak salah pindah baris. Di 16px, itu berarti jarak 28px dari satu baris ke baris berikutnya.

**Warna isi** memakai `--text-2` (#334155), sedikit lebih lembut dari warna judul (#0f172a). Kontrasnya di atas putih tetap 10,35:1, jauh di atas ambang AAA. Tujuannya supaya judul dan subjudul lebih menonjol dari isi tanpa harus memperbesar ukurannya berlebihan.

**Jarak antarblok** 1em, sama dengan satu ukuran huruf. Paragraf, daftar, dan blok kode berjarak seragam, jadi ritmenya rata.

## Judul dan subjudul

| Elemen | Ukuran | Line-height | Lain-lain |
|---|---|---|---|
| H1 (judul artikel) | 30px | 1.2 | tebal 800, letter-spacing -0.03em |
| H2 | 22px | 1.3 | margin atas 1.8em, letter-spacing -0.01em |
| H3 | 18px | 1.35 | margin atas 1.5em |
| Info tanggal & menit baca | 14px | – | warna `--muted` |

Semakin besar hurufnya, semakin rapat line-height-nya. Judul yang memakai 1.75 seperti isi akan terlihat terpecah, karena jarak antarbaris jadi terlalu lebar untuk huruf sebesar itu. Alasan yang sama berlaku untuk letter-spacing negatif di judul: Inter di ukuran besar terlihat agak renggang, jadi sedikit dirapatkan.

Margin atas H2 (1.8em) sengaja jauh lebih besar dari jarak antarparagraf. Pembaca yang memindai halaman perlu melihat dengan jelas di mana satu bagian berakhir dan bagian berikutnya mulai.

## Lebar kolom dan panjang baris

Lebar kolom tengah diatur oleh token `--feed: 600px`, dan artikel punya padding 20px kiri-kanan. Jadi di desktop, teks artikel punya ruang sekitar 560px.

Berapa karakter per baris yang dihasilkan? Aku gak mau menebak, jadi aku ukur. Aku render paragraf dari empat artikel di situs ini dengan file Inter yang sama, 16px, di kotak selebar 560px, lalu menghitung jumlah karakter di setiap baris penuh (baris terakhir paragraf gak dihitung karena biasanya pendek). Dari 150 baris, mediannya 70 karakter, dan 80% baris berada di rentang 65 sampai 74 karakter.

Rentang itu sesuai dengan patokan yang umum dipakai di tipografi untuk teks panjang, yaitu sekitar 45 sampai 75 karakter per baris. Di HP, kolomnya mengikuti lebar layar dikurangi padding, jadi barisnya lebih pendek. Di layar selebar 375px, ruang teksnya 335px, kira-kira 60% dari versi desktop.

## Elemen pendukung

- **Kode inline** 0.9em dengan latar abu-abu muda, supaya nama file dan perintah kelihatan beda dari teks biasa tanpa terlalu mencolok.
- **Blok kode** berlatar gelap dan bisa digulir ke samping (`overflow-x: auto`), jadi baris kode panjang gak merusak lebar halaman di HP.
- **Tabel** 14px dengan garis bawah tipis per baris. Lebih kecil dari isi, karena tabel biasanya dibaca per sel, bukan per kalimat.
- **Link** memakai garis bawah dengan `text-underline-offset: 3px`, supaya garisnya gak menabrak huruf yang turun ke bawah seperti g dan y.

## Yang belum diatur

Ukuran isi artikel saat ini tetap 16px di semua layar. Belum ada penyesuaian untuk layar besar, karena kolomnya memang dibatasi 600px dan panjang barisnya sudah di rentang yang nyaman. Kalau nanti kolom artikel dilebarkan, ukuran huruf atau line-height perlu ikut dihitung ulang, bukan cuma lebarnya.

Kalau blog atau situs perusahaanmu terasa melelahkan dibaca tapi kamu gak yakin di mana masalahnya, biasanya jawabannya ada di beberapa angka seperti ini. Aku bisa bantu mengukur dan merapikannya.
