---
title: "Satu Artikel per Hari di Empat Situs: Cara Aku Mengecek Stok Terjadwal dan Menambal Celahnya"
seoTitle: "Cek Stok Artikel Terjadwal di Empat Situs"
description: "Target satu artikel per hari jarang gagal karena kurang nulis. Biasanya stok terjadwalnya bolong dan gak ada yang lihat. Cara aku mengecek di empat situs."
date: 2026-12-30
draft: true
terbit_otomatis: true
tags:
  - Strategi Konten
  - Otomasi
  - GitHub Actions
kategori:
  - seo
---

Tanggal 3 Desember pagi, dua situs yang aku pegang gak menerbitkan artikel baru sama sekali. Waktu aku buka kalender Desember-nya, satu situs baru terisi 13 hari dan 16 hari sisanya kosong. Situs satunya lebih parah: 4 hari terisi, 25 kosong.

Sebagian bolong itu bisa ditambal hari itu juga. Ada artikel terjadwal yang tanggalnya bisa dimajukan, dan ada sepuluh kartu refresh yang sudah siap tapi tanggalnya kejauhan. Sisanya memang harus ditulis. Tapi yang bikin pagi itu kosong bukan kurang naskah. Gak ada yang melihat kalender ke depan dan bilang, "eh, tanggal 5 kosong."

Sejak hari itu aturannya jadi satu artikel per hari di empat situs. Artikel ini catatan cara aku mengecek stoknya, plus satu kejadian di situs ini sendiri yang bikin aku sadar bahwa "sudah dijadwalkan" belum tentu berarti "akan tayang".

Tiga di antaranya situs klien, jadi namanya aku samarkan.

## Empat situs, empat cara terbit

Masalah pertama: keempat situs ini gak terbit dengan cara yang sama. Jadi gak ada satu layar yang bisa menunjukkan semuanya.

Dua situs kursus bahasa Inggris berbasis WordPress. Di sini gampang: artikel diunggah dengan status `future` dan jam 07.00 WIB, lalu WordPress sendiri yang mengubahnya jadi terbit. Dua situs ini juga punya jatah refresh, yaitu artikel lama yang isinya ditimpa versi baru. Refresh punya jadwal sendiri, terpisah dari artikel baru.

Situs ketiga adalah situs aplikasi belajar yang memakai CMS lain. Drafnya aku siapkan sebagai file di laptop, masing-masing dengan tanggal tayang, lalu dijadwalkan manual satu per satu lewat panel CMS-nya. Situs ini gak pakai refresh.

Situs keempat ya portofolio ini. Situs statis, artikelnya file Markdown dengan `draft: true` dan tanda `terbit_otomatis: true`. Yang mengubah draf jadi terbit pada tanggalnya adalah workflow GitHub Actions. Cara kerjanya sudah aku tulis di [artikel soal terbit terjadwal pakai GitHub Actions](/article/terbit-terjadwal-github-actions/).

Empat mekanisme ini berarti empat tempat yang harus dicek. Dan masing-masing bisa bolong dengan caranya sendiri.

## Cara mengecek stok tiap jenis

### WordPress: hitung post berstatus `future`

Di WordPress, artikel terjadwal adalah post dengan status `future`. Tinggal minta daftarnya, urut tanggal.

Satu situs aku cek lewat WP-CLI di server-nya:

```bash
wp post list --post_type=post --post_status=future \
  --orderby=date --order=ASC --fields=ID,post_date,post_title
```

Situs satunya aku cek lewat REST API:

```
GET /wp-json/wp/v2/posts?status=future&context=edit&orderby=date&order=asc
```

Post `future` gak kelihatan publik, jadi permintaan REST ini butuh login (aku pakai application password). Ini perlu diingat kalau skrip cek dibuat sendiri: error karena belum login jangan sampai terbaca sebagai "stoknya nol".

Dua cara itu aku bungkus jadi satu perintah yang mengeluarkan JSON dengan bentuk yang sama: daftar post yang sudah terbit sejak tanggal tertentu, plus daftar post terjadwal. Jadi laporan harian gak perlu peduli situs mana yang pakai WP-CLI dan mana yang pakai REST.

### Refresh: kartu di file jadwal

Refresh gak tercatat sebagai post `future`, karena post-nya sudah terbit dari dulu. Jadwalnya berupa kartu di satu file JSON di server, satu tanggal bisa berisi satu kartu per situs. Tiap pagi ada skrip yang membaca kartu hari itu.

Refresh di file ini cuma untuk hari kerja. Akhir pekan dan tanggal merah ditangani beda: refresh-nya disiapkan di hari kerja sebelumnya lalu dijadwalkan langsung di WordPress. Artinya, kalau mau tahu stok refresh secara utuh, file jadwal saja belum cukup.

### CMS manual: draf bertanggal

Untuk situs aplikasi belajar, sumber kebenarannya dua. Pertama folder draf: tiap file punya baris `tanggal_tayang`, jadi satu `grep` sudah cukup untuk melihat tanggal terakhir yang tertutup. Kedua, panel CMS-nya sendiri, karena draf yang ada di laptop belum tentu sudah dijadwalkan di sana.

Celah di situs model begini biasanya bukan di jumlah draf. Celahnya di langkah manual antara "draf siap" dan "terjadwal".

### Portofolio ini: frontmatter

Di sini stoknya adalah file yang masih `draft: true` dan punya `terbit_otomatis: true`. Aku cek dengan loop kecil yang cuma membaca frontmatter:

```bash
for f in src/content/artikel/*.md; do
  awk '/^---$/{n++; next} n==1' "$f" | grep -q '^terbit_otomatis: true' &&
    echo "$(awk '/^---$/{n++; next} n==1 && /^date:/{print $2}' "$f") $f"
done | sort
```

Kenapa gak langsung `grep -l terbit_otomatis`? Karena artikel tentang workflow itu sendiri memuat contoh `terbit_otomatis: true` di dalam blok kode. Grep biasa ikut menghitungnya sebagai draf.

Tanda `terbit_otomatis` juga sengaja gak aku daftarkan di CMS situs ini (alasannya ada di [catatan konfigurasi Pages CMS](/article/kelola-konten-pages-cms/)). Jadi artikel terjadwal selalu aku cek dari file, bukan dari panel CMS.

## Stok per 22 Desember

Artikel ini aku tulis 22 Desember dan tayang 30 Desember. Angka di bawah adalah kondisi per 22 Des, bukan hari ini.

| Situs | Cara terbit | Stok per 22 Des | Hari kosong pertama |
|---|---|---|---|
| Situs kursus A (WordPress) | post `future` 07.00 | 9 post, tiap hari 23 sampai 31 Des | 1 Jan |
| Situs kursus B (WordPress) | post `future` 07.00 | 9 post, tiap hari 23 sampai 31 Des | 1 Jan |
| Refresh situs A dan B | kartu jadwal hari kerja | 22, 23, 24, 28, 29, 30, 31 Des, lalu 4 dan 5 Jan | Januari cuma 2 hari |
| Situs aplikasi belajar | draf, dijadwalkan manual di CMS | 9 draf bertanggal 23 sampai 31 Des | 1 Jan |
| Portofolio ini | draf + workflow | terjadwal sampai 25 Des | 26 Des, kecuali draf yang sedang ditulis selesai |

Baris terakhir butuh penjelasan. Pagi 22 Des, draf terjadwal di sini memang cuma sampai 25 Des. Artikel 26 sampai 30 Des aku tulis hari itu juga, termasuk artikel yang sedang kamu baca. Artikel 31 Des sengaja belum ditulis karena butuh data akhir bulan.

Untuk situs aplikasi belajar, angka 9 itu jumlah draf di folder. Apakah semuanya sudah masuk jadwal di CMS-nya, aku gak bisa memastikan dari perintah yang sama.

Polanya kelihatan jelas: semua situs tertutup sampai 31 Des, dan per 22 Des belum ada satu pun artikel baru terjadwal di bulan Januari. Situasinya mirip awal Desember, cuma kali ini ketahuan sembilan hari sebelumnya, bukan di pagi harinya.

## Kejadian 8 Desember: terjadwal, tapi gak jalan

Dari empat situs, yang paling sering bikin aku kaget justru situs ini sendiri.

Tanggal 7 Des, jadwal workflow sudah aku pindah ke menit ganjil: 06.53, 07.17, 07.41, plus satu cadangan 09.29 WIB. Alasannya, cron di menit bulat beberapa hari sebelumnya telat berjam-jam. Besok paginya, 8 Des, ketiga jam pagi itu lewat dan gak ada satu pun run yang muncul. Sampai jam 10.09 artikel hari itu masih draf, jadi aku jalankan workflow-nya manual.

Run yang dipicu jadwal hari itu baru tercatat mulai 15.40 WIB. Artikel yang terbit pagi itu (setelah aku jalankan manual) kebetulan artikel tentang workflow ini, [Terbit Artikel Terjadwal Pakai GitHub Actions](/article/terbit-terjadwal-github-actions/). Di bagian akhirnya aku menulis bahwa jalan atau tidaknya run terjadwal tiap pagi baru kelihatan setelah beberapa hari. Sekarang sudah kelihatan, dan jawabannya gak enak.

Tanggal 10 Des aku pasang pemicu kedua. Sebuah timer di server kecil yang sudah nyala untuk urusan lain, jam 06.55 WIB tiap hari, memanggil API GitHub untuk menjalankan workflow ini. Tokennya terpasang 11 Des, dan run 06.55 pertama tercatat 12 Des. Cron GitHub tetap aku biarkan sebagai cadangan. Penanda "hari ini sudah terbit" di skrip yang mencegah dobel.

Karena timer itu memanggil API, di riwayat GitHub run-nya tercatat sebagai `workflow_dispatch`, sama persis dengan run yang aku klik manual. Kalau cuma melihat kolom event, kelihatannya aku menjalankan workflow tiap pagi jam 06.55 dengan tangan. Bukan begitu.

## Riwayat run Desember: hijau semua, tapi bukan itu ukurannya

Aku tarik riwayatnya dengan `gh run list --workflow terbit-terjadwal.yml`. Dari 2 Des sampai sore 22 Des ada 86 run:

- 68 dipicu `schedule` (cron GitHub)
- 18 dipicu `workflow_dispatch`: 11 dari timer 06.55 (12 sampai 22 Des), 7 sisanya aku jalankan di luar timer, termasuk uji coba timer 11 Des

Semua 86 berstatus sukses. Gak ada yang gagal.

Tapi status sukses cuma berarti skripnya selesai tanpa error. Run yang menemukan "hari ini sudah terbit" lalu keluar tanpa melakukan apa-apa juga hijau. Yang benar-benar menerbitkan artikel cuma 20 run, satu per hari dari 3 sampai 22 Des. Jadi ukuran yang aku pakai sekarang adalah commit terbit dari bot, bukan warna run.

Angka yang lebih penting: dari 68 run terjadwal itu, nol yang mulai di antara 06.30 dan 08.00 WIB. Sejak 17 Des, run terjadwal pertama tiap hari baru muncul antara 09.26 dan 11.23 WIB.

Lalu siapa yang menerbitkan 20 artikel itu?

| Pemicu | Tanggal | Jam terbit (WIB) |
|---|---|---|
| Aku jalankan manual | 3, 4, 8, 10 Des | 09.52 sampai 15.30 |
| Cron GitHub, telat di hari yang sama | 5, 6, 7, 9 Des | 11.26 sampai 15.00 |
| Cron GitHub, lewat tengah malam | 11, 12, 13, 15, 16 Des | 00.00 sampai 01.25 |
| Timer 06.55 | 14 Des, 17 sampai 22 Des | 06.55 |

Baris ketiga yang paling aneh. Run terjadwal dari hari sebelumnya telat sampai lewat pukul 00.00 WIB. Skrip menghitung "hari ini" pakai jam WIB, jadi begitu tanggal berganti, run yang telat itu menerbitkan artikel hari berikutnya. Hasilnya lima artikel tayang lima setengah sampai tujuh jam lebih awal dari rencana.

Gak merugikan, sih. Tapi ini bukti bahwa cron GitHub di repo ini gak bisa diperlakukan sebagai jam. Lebih tepat disebut "akan jalan suatu saat hari ini, mungkin juga besok".

## Menambal celahnya

Yang aku ubah setelah Desember ini lebih ke kebiasaan daripada alat.

Pertama, yang aku lihat bukan jumlah stok, tapi tanggal kosong pertama per situs. "Ada 9 post terjadwal" terdengar aman. "Kosong mulai 1 Jan" langsung kelihatan sebagai tenggat. Tiap bikin laporan harian, aku sekarang ngecek tujuh hari ke depan untuk keempat situs, dan hari kosong ditulis paling atas.

Kedua, sumber stok harus dibaca dari tempat yang benar. Untuk WordPress, post `future` di situs itu sendiri, bukan rencana di catatanku. Untuk CMS manual, panel CMS-nya, bukan folder draf. Rencana tanggal di catatan sudah beberapa kali gak cocok dengan yang benar-benar terjadwal.

Ketiga, untuk mekanisme yang gak aku kendalikan penuh, pasang pemicu kedua yang gak bergantung pada antrean yang sama. Di situs ini bentuknya timer 06.55 tadi. Gak perlu server baru, karena servernya memang sudah ada.

Terakhir, celah yang ditambal buru-buru tetap harus lewat pemeriksaan yang sama. Artikel yang ditulis mepet untuk menutup tanggal kosong paling rawan salah judul, tautan mati, atau klaim tanpa sumber. Jadi semuanya tetap aku jalankan lewat [checklist on-page sebelum terbit](/article/checklist-on-page-sebelum-terbit/), termasuk artikel ini.

Satu hal yang belum beres: per 22 Des, belum ada artikel baru terjadwal di Januari untuk keempat situs. Waktu artikel ini tayang mungkin sebagian sudah terisi, mungkin juga belum. Bedanya dengan awal Desember, sekarang aku tahu dari sembilan hari sebelumnya.

Kalau kamu mengelola beberapa situs dengan cara terbit yang beda-beda dan sering baru sadar ada hari kosong di pagi harinya, alur cek stok seperti ini bisa aku bantu susun untuk situsmu.
