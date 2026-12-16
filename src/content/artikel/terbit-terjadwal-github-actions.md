---
title: "Terbit Artikel Terjadwal di Situs Statis Pakai GitHub Actions, Tanpa Dobel Terbit"
seoTitle: "Terbit Artikel Terjadwal Pakai GitHub Actions"
description: "Cron GitHub Actions jam 00.00 UTC di situs ini gak pernah jalan sendiri. Cara aku bikin terbit harian yang tetap jalan walau telat, tetap 1 artikel per hari."
date: 2026-12-08
draft: false
tags:
  - Astro
  - GitHub Actions
  - Situs Statis
  - Otomasi
kategori:
  - aplikasi
---

Situs ini statis. Dibangun pakai Astro, disimpan di GitHub, dan tiap ada commit baru, Cloudflare Pages membangun ulang lalu menayangkannya. Gak ada server, gak ada database, gak ada tombol "jadwalkan" kayak di WordPress.

Masalahnya, aku pengin satu artikel tayang tiap pagi jam 07.00 WIB tanpa harus buka laptop. Jadi tugas "jadwalkan" itu harus dikerjakan sesuatu yang lain. Pilihanku GitHub Actions, karena repo-nya memang sudah di sana.

Di atas kertas gampang. Prakteknya ada dua jebakan yang baru kelihatan setelah jalan beberapa hari.

## Cara kerjanya

Tiap artikel adalah satu file Markdown. Artikel yang mau diterbitkan nanti ditandai di bagian atasnya:

```yaml
date: 2026-12-08
draft: true
terbit_otomatis: true
```

Selama `draft: true`, Astro gak ikut membangun halaman itu, jadi artikelnya gak kelihatan di situs.

Lalu ada satu skrip Python kecil. Tugasnya cuma tiga:

1. Cari file yang punya `terbit_otomatis: true`, masih `draft: true`, dan tanggalnya sudah jatuh tempo (dihitung pakai jam WIB, bukan UTC).
2. Ambil satu, yang tanggalnya paling awal.
3. Ubah `draft: true` jadi `draft: false`, buang tanda `terbit_otomatis`, lalu cetak judulnya.

Workflow GitHub Actions menjalankan skrip itu. Kalau skrip mencetak judul, workflow membuat commit dan push. Commit itu yang memicu Cloudflare Pages membangun ulang situs, dan artikelnya tayang.

Kenapa cuma satu per jalan? Supaya kalau ada beberapa draf yang tanggalnya sudah lewat, mereka tetap keluar satu per hari, bukan tumpah sekaligus.

## Jebakan 1: cron jam 00.00 UTC bisa gak jalan sama sekali

Jadwal awalnya begini:

```yaml
on:
  schedule:
    - cron: "0 0 * * *"   # 00.00 UTC = 07.00 WIB
  workflow_dispatch:
```

Di dokumentasi GitHub sudah ada peringatan bahwa jadwal bisa telat saat antrean sedang ramai, dan awal jam (menit ke-0) termasuk waktu paling ramai. Aku kira paling cuma telat beberapa menit.

Kenyataannya, beberapa hari pertama aku cek riwayat run-nya, dan semua run di sana dipicu manual (`workflow_dispatch`). Gak ada satu pun yang dipicu jadwal. Pagi itu artikel yang harusnya tayang jam 07.00 masih berstatus draf sampai aku jalankan manual menjelang jam 10.

Aku gak tahu persis kenapa run terjadwalnya hilang, apakah karena antrean, atau karena workflow-nya baru diaktifkan ulang. Yang jelas, aku gak bisa bergantung pada satu jadwal saja.

Solusinya sederhana: tambah jadwal cadangan di menit yang gak bulat.

```yaml
on:
  schedule:
    - cron: "0 0 * * *"    # 07.00 WIB
    - cron: "20 0 * * *"   # 07.20 WIB, cadangan
    - cron: "45 0 * * *"   # 07.45 WIB, cadangan
  workflow_dispatch:
```

Kalau run 07.00 hilang, run 07.20 atau 07.45 yang menerbitkan.

## Jebakan 2: jadwal cadangan bisa bikin dobel terbit

Begitu cadangan dipasang, muncul masalah baru. Skripnya memang cuma menerbitkan satu artikel per jalan. Tapi sekarang ada tiga jalan per pagi.

Selama tiap hari cuma ada satu draf yang jatuh tempo, aman. Run 07.00 menerbitkannya, dan run berikutnya gak menemukan apa-apa. Tapi kalau ada tumpukan, misalnya karena dua hari sebelumnya gagal, ketiga run akan menerbitkan masing-masing satu. Tiga artikel di hari yang sama. Persis yang mau aku hindari.

Jadi skripnya butuh ingatan: "hari ini sudah ada yang terbit belum?"

Karena situsnya statis dan Actions gak punya penyimpanan tetap antar-run, ingatan itu paling gampang ditaruh di repo sendiri. Satu file teks kecil berisi tanggal terbit terakhir:

```python
PENANDA = pathlib.Path(".github/terbit-terakhir.txt")
if PENANDA.exists() and PENANDA.read_text(encoding="utf-8").strip() == hari_ini.isoformat():
    sys.exit(0)  # hari ini sudah ada yang terbit
```

Setelah satu artikel diterbitkan, skrip menulis tanggal hari ini ke file itu. Workflow ikut meng-commit file penanda bersama artikelnya:

```yaml
git add src/content/artikel .github/terbit-terakhir.txt
```

Run berikutnya di hari yang sama membaca penanda, melihat tanggalnya sama, lalu keluar tanpa mencetak apa pun. Langkah commit di workflow cuma jalan kalau ada judul yang dicetak, jadi gak ada commit kosong.

Aku sengaja gak pakai cara "cek apakah ada artikel bertanggal hari ini". Artikel susulan dari hari yang terlewat membawa tanggal lama, jadi cek berdasarkan tanggal artikel bakal meleset. Penanda gak peduli tanggal artikelnya. Dia cuma mencatat kapan terakhir kali ada yang terbit.

Penandanya juga sengaja ditaruh di `.github/`, bukan di folder konten, supaya gak ikut terbaca Astro sebagai halaman.

## Cara mengujinya tanpa menunggu besok pagi

Aku gak mau menunggu tiga pagi buat tahu ini benar. Jadi aku bikin folder uji berisi tiga draf palsu: satu bertanggal kemarin, satu hari ini, satu besok. Lalu skripnya aku jalankan tiga kali berturut-turut.

Hasilnya:

| Run | Yang diterbitkan |
|---|---|
| 1 | artikel bertanggal kemarin |
| 2 | (tidak ada) |
| 3 | (tidak ada) |

Setelah itu isi penandanya aku ganti jadi tanggal kemarin, untuk meniru "besok pagi", lalu jalankan sekali lagi. Kali ini artikel bertanggal hari ini yang terbit. Artikel bertanggal besok tetap draf.

Itu perilaku yang aku mau: maksimal satu per hari, tumpukan keluar pelan-pelan, dan artikel masa depan gak bocor.

## Yang masih belum terbukti

Uji di laptop cuma membuktikan logika skripnya. Apakah run terjadwal di GitHub benar-benar jalan dalam rentang 07.00–07.45 tiap pagi, itu baru kelihatan setelah beberapa hari dari riwayat run-nya. Kalau ketiga jadwal itu hilang di pagi yang sama, artikel hari itu tetap telat, dan aku harus menjalankan workflow manual.

Satu lagi: semua ini bergantung pada build Cloudflare Pages yang terpicu oleh commit. Kalau build-nya gagal, artikel sudah berstatus terbit di repo tapi belum tayang di situs. Itu perlu dicek terpisah.

## Ringkasnya

- Situs statis gak punya penjadwal, jadi tugas itu dipindah ke GitHub Actions.
- Jangan andalkan cron di menit ke-0. Tambahkan jadwal cadangan di menit yang gak bulat.
- Begitu ada jadwal cadangan, skrip butuh penanda "hari ini sudah terbit" supaya gak dobel.
- Uji logikanya dengan draf palsu dan penanda yang diubah manual, gak perlu menunggu berhari-hari.

Kalau kamu punya blog atau situs perusahaan dan pengin artikelnya tayang otomatis sesuai jadwal tanpa harus pindah ke CMS yang berat, setup seperti ini bisa aku bantu pasang.
