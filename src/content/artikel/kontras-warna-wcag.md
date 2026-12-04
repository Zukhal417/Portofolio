---
title: "Kontras Warna Situs Ini Menurut Rumus WCAG: Angka per Token dan yang Masih Gagal"
description: Token warna situs ini aku hitung satu per satu dengan rumus rasio kontras WCAG 2. Sebagian besar lolos AAA, tapi ada satu kombinasi teks di desktop yang gagal AA dan beberapa warna grafik yang terlalu pucat.
date: 2026-12-14
draft: true
terbit_otomatis: true
tags:
  - Aksesibilitas
  - WCAG
  - Warna
kategori:
  - design
---

Warna di situs ini diambil dari file desain dan disimpan sebagai token di `src/styles/global.css`. Waktu menyusunnya, aku memilih berdasarkan mata. Kali ini aku mau tahu angkanya, jadi aku tulis skrip kecil untuk menghitung rasio kontras setiap pasangan teks dan latar yang benar-benar dipakai.

Hasilnya mayoritas aman, tapi ada temuan yang gak akan ketahuan kalau cuma dilihat sekilas.

## Ambang yang dipakai

WCAG 2 menghitung rasio kontras dari luminans relatif dua warna, dengan nilai dari 1:1 (sama persis) sampai 21:1 (hitam di atas putih). Ambangnya:

| Jenis | AA | AAA |
|---|---|---|
| Teks biasa | 4,5:1 | 7:1 |
| Teks besar (±24px, atau ±18,7px tebal) | 3:1 | 4,5:1 |
| Komponen UI dan grafik (non-teks) | 3:1 | – |

Rumus luminans di skripnya mengikuti definisi WCAG: tiap kanal sRGB dilinearkan dulu, lalu ditimbang.

```python
def lin(c):
    c = c / 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

def lum(h):
    r, g, b = (int(h[i:i+2], 16) for i in (1, 3, 5))
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

def ratio(a, b):
    la, lb = sorted((lum(a), lum(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)
```

## Token yang diuji

Ini token warna di `:root`:

```css
--text: #0f172a;
--text-2: #334155;
--muted: #64748b;
--primary: #004b85;
--accent: #0081fb;
--border: #e2e8f0;
--chip: #e8f3ff;
--surface: #ffffff;
--page: #f5f5f5;
```

Aku gak menghitung semua kemungkinan pasangan, cuma yang memang muncul di CSS. Misalnya `.prose` memakai `--text-2` di atas putih, `.chip` memakai `--primary` di atas `--chip`, dan tombol utama memakai putih di atas `--primary`.

## Hasil: teks utama

| Pasangan | Dipakai di | Rasio | AA | AAA |
|---|---|---|---|---|
| `--text` di putih | judul, teks umum | 17,85:1 | lolos | lolos |
| `--text-2` di putih | isi artikel | 10,35:1 | lolos | lolos |
| `--primary` di putih | link di artikel | 8,95:1 | lolos | lolos |
| putih di `--primary` | tombol utama | 8,95:1 | lolos | lolos |
| putih di `--primary-hover` | tombol saat hover | 11,63:1 | lolos | lolos |
| `--primary` di `--chip` | chip tag | 7,97:1 | lolos | lolos |
| `--text-2` di `--chip` | teks kartu ajakan | 9,22:1 | lolos | lolos |
| `#e2e8f0` di `#0f172a` | blok kode | 14,48:1 | lolos | lolos |
| `#92400e` di `#fef3c7` | label DRAFT | 6,37:1 | lolos | gagal |

Isi artikel, link, tombol, dan chip semuanya di atas 7:1. Bagian yang paling lama dibaca orang aman di level tertinggi.

## Temuan 1: teks abu-abu di latar abu-abu

`--muted` (#64748b) dipakai untuk teks sekunder seperti tanggal, tombol "Semua artikel", dan footer. Di atas putih, rasionya 4,76:1. Lolos AA, walaupun tipis.

Masalahnya di desktop. Di lebar 1220px ke atas, latar halaman berubah jadi `--page` (#f5f5f5), dan menu navigasi di kiri serta tautan footer di kolom kanan berada langsung di atas latar itu. Kombinasinya:

| Pasangan | Rasio | AA teks biasa |
|---|---|---|
| `--muted` di `--page` | 4,36:1 | gagal |

Menu itu ditulis 15px dan tautan footernya 13px, jadi keduanya dihitung teks biasa dengan ambang 4,5:1. Selisihnya kecil dan secara visual hampir gak terlihat, tapi menurut angka tetap gagal. Item menu yang aktif atau sedang di-hover gak kena masalah ini, karena latarnya berubah jadi putih.

Perbaikannya cukup menggelapkan sedikit warna teksnya di area itu. Dari hitungan yang sama, `#5e6d82` mendapat 4,83:1 di atas `#f5f5f5` dan 5,27:1 di atas putih, dan tampilannya nyaris gak berubah. Ini masuk daftar perbaikan berikutnya.

## Temuan 2: warna aksen cuma aman untuk non-teks

`--accent` (#0081fb) di atas putih mendapat 3,80:1. Itu di bawah 4,5:1, jadi gak boleh dipakai untuk teks ukuran biasa. Di situs ini, aksen memang cuma dipakai untuk garis fokus keyboard, garis kutipan, dan titik di logo. Garis fokus termasuk non-teks dengan ambang 3:1, jadi masih lolos.

Yang perlu dijaga ke depan: jangan tergoda memakai biru terang ini untuk teks link karena terlihat lebih "segar". Untuk teks, `--primary` yang lebih gelap sudah dipakai, dan itu pilihan yang benar.

## Temuan 3: warna di grafik artikel

Beberapa artikel studi kasus punya grafik SVG. Warnanya ikut token yang sama, ditambah dua warna lain. Untuk grafik, ambangnya 3:1 terhadap latar:

| Warna | Dipakai untuk | Rasio di putih |
|---|---|---|
| `#0081fb` | batang/titik utama | 3,80:1 |
| `#94a3b8` | titik pembanding | 2,56:1 |
| `#f59e0b` | sorotan oranye | 2,15:1 |

Abu-abu dan oranye di bawah 3:1. Di grafik batang, ini gak terlalu masalah karena angkanya juga ditulis sebagai label teks. Di grafik sebaran lain ceritanya: misalnya grafik CTR, di mana titik biru berarti artikel yang dapat klik dan titik abu-abu berarti artikel tanpa klik. Bedanya cuma warna plus legenda. Titik abu-abu di atas putih dengan rasio 2,56:1 gampang tenggelam, terutama di layar HP yang terang. Untuk grafik berikutnya, warna pembanding perlu digelapkan, atau bentuk titiknya dibedakan.

## Catatan soal sampul tipografi

Projek tanpa gambar sampul mendapat sampul gradasi biru dengan teks putih. Gradasi gak punya satu warna latar, jadi aku menghitungnya di titik tengah gradasi, kira-kira tempat teksnya berada. Judulnya (teks besar dan tebal) lolos di keempat variasi warna, terendah 4,98:1. Label kecil di atasnya, yang punya latar putih transparan, turun sampai sekitar 3,61:1 di variasi paling terang. Saat ini semua projek punya gambar sampul, jadi sampul ini belum tampil di mana pun, tapi variasi paling terang perlu digelapkan sebelum dipakai.

## Batas dari hitungan ini

- Rasio kontras cuma satu bagian dari aksesibilitas. Ukuran huruf, ketebalan, dan jarak baris juga memengaruhi keterbacaan.
- WCAG 2 punya kritik soal akurasi rumusnya untuk warna tertentu, terutama di mode gelap. Situs ini belum punya mode gelap, jadi untuk sekarang rumus ini sudah cukup sebagai patokan.
- Hitungan latar gradasi dan transparan di atas adalah perkiraan, bukan pengukuran piksel di layar.

Kalau situsmu punya palet warna yang dipilih berdasarkan rasa, ada baiknya dihitung sekali. Biasanya sebagian besar aman, dan yang gagal cuma satu dua pasangan yang gampang diperbaiki. Aku bisa bantu mengaudit dan menyiapkan versi token yang lolos.
