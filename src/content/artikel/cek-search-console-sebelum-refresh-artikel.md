---
title: "Sebelum Menimpa Artikel Lama: Aturan Cek Search Console yang Aku Pakai"
seoTitle: "Cek Search Console Sebelum Refresh Artikel Lama"
description: "Refresh gak selalu menolong. Halaman yang lagi naik bisa ikut ketimpa. Ini aturan cek Search Console sebelum refresh, angka ambangnya, dan kelemahannya."
date: 2026-12-28
draft: true
terbit_otomatis: true
tags:
  - Search Console
  - Strategi Konten
  - Otomasi
kategori:
  - seo
cover: /images/artikel/cek-search-console-sebelum-refresh-artikel/01-alur-cek-gsc.svg
---

Senin pagi, 7 Desember, dua kartu refresh di dua situs klien gak jadi dijalankan. Dua-duanya ditahan oleh cek yang aku pasang tiga hari sebelumnya. Alasannya tertulis di log: posisi query utama halaman pertama membaik dari #73,8 ke #40,5, dan halaman kedua dari #36,4 ke #17,2.

Kalau cek itu belum ada, dua halaman yang sedang naik itu bakal ditimpa isinya pagi itu juga.

Refresh artikel sering dianggap obat serba guna. Halaman lama, trafik turun, tulis ulang, beres. Masalahnya, kartu refresh di sistemku disusun dari data beberapa minggu sebelumnya. Waktu tanggal eksekusinya tiba, kondisi halamannya bisa sudah berubah. Aku gak punya bukti bahwa menimpa halaman yang lagi naik pasti bikin dia jatuh. Tapi aku juga gak lihat alasan buat ambil risiko itu, apalagi kalau masih ada kandidat lain yang jelas-jelas turun.

Jadi aturannya sederhana: sebelum menimpa, cek Search Console dulu.

## Konteksnya: dua situs, satu refresh per hari

Aku mengurus konten dua situs kursus bahasa Inggris. Nama situsnya aku samarkan karena ini situs klien. Di hari kerja, masing-masing situs dapat jatah satu refresh: satu artikel lama yang isinya ditulis ulang lalu ditimpakan ke URL yang sama.

Naskah refresh-nya disiapkan jauh hari dan diperiksa dulu. Cara aku memeriksa naskah yang dibantu AI pernah aku tulis di [proses cek fakta menulis dengan AI](/article/menulis-dengan-ai-cek-fakta/). Setelah lolos, naskah itu jadi "kartu" yang terpasang di satu tanggal. Normalnya, pada tanggal itu kartu dikirim ke grup chat tim, dan penimpaan baru terjadi kalau aku menekan tombol setuju lalu tombol konfirmasi kedua.

Sejak 5 Desember, untuk sementara, aku gak bisa memegang tombol itu, jadi tombolnya dilewati. Timer di server menjalankan kartu hari itu jam 06.30 WIB seolah-olah tombolnya sudah ditekan. Prinsipnya mirip [terbit terjadwal pakai GitHub Actions](/article/terbit-terjadwal-github-actions/) di situs ini: ada penjadwal, ada penanda supaya gak dobel. Bedanya, di sini yang dijalankan adalah penimpaan halaman yang sudah punya trafik. Salah langkahnya lebih mahal.

Karena gak ada manusia yang menekan tombol, cek Search Console jadi satu-satunya rem.

## Aturannya, dengan angka dari kode

![Alur cek Search Console sebelum menimpa artikel lama](/images/artikel/cek-search-console-sebelum-refresh-artikel/01-alur-cek-gsc.svg)

Aturan ini disepakati di rapat 4 Desember, lalu dipasang malam itu juga. Semua angka di bawah aku ambil dari kodenya, bukan dari ingatan. Versi di laptop dan di server sudah aku cocokkan, hash-nya sama.

**Query utama.** Cek ini gak menilai halaman secara keseluruhan. Dia memilih satu query: query dengan impresi terbanyak di halaman itu, dihitung dari dua rentang di bawah. Kata kunci yang dipakai saat menulis naskah cuma dipakai kalau impresinya minimal separuh query teratas. Alasannya tertulis di komentar kode: kata kunci naskah sering ekornya sempit, jadi datanya hampir selalu kurang.

**Dua rentang waktu.** Rentang "sesudah" dimulai 17 November dan berakhir kemarin, atau di tanggal data terakhir kalau datanya belum sampai kemarin (data Search Console yang tersimpan di server telat sekitar 3 hari). Rentang "sebelum" panjangnya sama persis, tepat sebelum 17 November. Contoh: kalau data terakhir 7 Desember, rentang sesudah = 17 November sampai 7 Desember (21 hari), dan rentang sebelum = 27 Oktober sampai 16 November.

Tanggal 17 November itu patokan tetap dari rapat. Konsekuensinya, makin lama kalender berjalan, makin panjang dua rentangnya.

**Kapan boleh ditimpa.** Hanya kalau query utama itu turun. Definisi turun di kodenya:

```python
MIN_IMPRESI = 30
CTR_TURUN_RELATIF = 0.10   # CTR turun 10% relatif atau lebih
POSISI_TURUN = 0.5         # angka posisi naik 0,5 atau lebih (makin bawah)

ctr_turun = ctr_sebelum and ctr_sesudah < ctr_sebelum * (1 - CTR_TURUN_RELATIF)
pos_turun = posisi_sesudah - posisi_sebelum >= POSISI_TURUN
if ctr_turun or pos_turun:
    return "boleh"
return "tahan"
```

Jadi cukup salah satu yang turun. CTR dari 4,0% ke 3,5% sudah dihitung turun. Ke 3,6% belum, karena syaratnya harus lebih kecil dari 90% CTR sebelumnya. Posisi dari #9,0 ke #9,5 juga. Ada satu detail kecil: kalau CTR rentang sebelumnya nol, CTR gak mungkin "turun", jadi penilaiannya cuma bergantung pada posisi.

Aturan rapat juga menyebut halaman di posisi 5 atau lebih atas yang CTR-nya gak turun "dilarang ditimpa". Di kode, cabang ini ujungnya sama dengan tahan biasa. Bedanya cuma pesan alasannya lebih keras.

**Kalau datanya kurang.** Kalau impresi query utama di bawah 30 di salah satu rentang, hasilnya bukan boleh atau tahan, tapi "data kurang". Di mode tombol, kartunya tetap punya tombol timpa, cuma diberi peringatan supaya aku memutuskan sendiri.

Di mode otomatis gak ada yang memutuskan. Jadi waktu mode itu aku setujui 5 Desember, aku minta satu syarat tambahan:

```python
naik = (keputusan == "data_kurang"
        and posisi_sesudah <= posisi_sebelum - 0.5)
if tahan or naik:
    lewati_kartu_ini()
```

Data kurang tapi posisinya membaik minimal 0,5 = tahan. Data kurang dengan posisi memburuk atau datar tetap ditimpa. Ini sengaja. Kalau semua kartu "data kurang" ditahan, sebagian besar kartu di halaman berimpresi kecil gak akan pernah jalan.

## Dua kartu, dua hasil

Dua contoh ini dari uji kering 7 Desember, yaitu cek yang dijalankan tanpa menimpa apa pun, ke kartu yang terpasang di awal Januari.

Kartu pertama lolos. Posisi query utamanya memburuk dari #9,4 ke #11,6. Selisihnya 2,2, jauh di atas ambang 0,5. Halaman itu turun dari halaman pertama Google ke halaman kedua. Di [studi kasus CTR dan posisi](/article/studi-kasus-ctr-posisi-artikel/) aku menemukan klik sudah jauh lebih jarang begitu posisi lewat 20. Posisi #11,6 memang belum separah itu, tapi arahnya jelas. Ini tipe halaman yang memang perlu ditulis ulang.

Kartu kedua ditahan. Impresi query utamanya di bawah 30, jadi masuk "data kurang". Tapi posisinya membaik dari #51 ke #41. Di mode tombol, kartu ini cuma diberi peringatan. Di mode otomatis, syarat tambahan tadi yang menahannya. Aku memutuskan kartu itu dibiarkan dulu.

Satu kasus lagi menunjukkan bahwa cek ini rem, bukan hakim terakhir. Ada halaman bertema musiman yang puncaknya Januari. Cek menahannya: posisi #5,5 ke #5,8, CTR 0 ke 0. Selisih posisi 0,3, di bawah ambang. Aku tetap memilih menimpanya pada 14 Desember, supaya isi barunya sudah terbaca Google sebelum musimnya datang. Keputusan itu diambil manusia, lewat jalur manual, dengan alasan yang gak bisa dibaca cek mana pun.

## Kelemahannya: satu query, banyak yang tertahan

Di rapat Senin 7 Desember, cek ini diuji ulang ke semua kartu yang terpasang dari 8 sampai 31 Desember. Temuannya: karena yang dinilai cuma satu query, dan query itu sering berimpresi kecil, sekitar 40% kartu Desember diprediksi berstatus data kurang atau tahan.

Satu query berimpresi kecil itu sinyal yang rapuh. Halaman yang trafik totalnya turun bisa saja punya query utama yang posisinya kebetulan naik sedikit, lalu kartunya tertahan. Sebaliknya juga bisa terjadi. Rapat itu juga mencatat contoh betapa rapuhnya: satu kartu cadangan selisih posisinya tepat 0,50, persis di garis ambang.

Penggantinya belum dibuat. Rapat memutuskan pengaman tingkat halaman belum masuk kode minggu itu. Sebagai gantinya ada pra-saring manual tiap Senin: cek dijalankan ke kartu tujuh hari ke depan, dan kartu yang ditahan ditukar.

Prediksi 40% itu lalu aku bandingkan dengan log timer di server. Dari 7 sampai 22 Desember, ada 28 kartu berbeda yang sampai ke jalur otomatis. 10 di antaranya ditahan, dan gak satu pun yang akhirnya ditimpa lewat jalur ini sampai 22 Desember. 18 sisanya ditimpa. Jadi yang benar-benar tertahan sekitar 36%. Angkanya gak bisa dibandingkan apel ke apel dengan prediksi rapat, karena sebagian kartu yang diprediksi tahan sudah ditukar lewat pra-saring sebelum sampai ke timer, dan "data kurang" tanpa posisi membaik tetap ditimpa di mode otomatis.

## Aturan 7 Desember: yang ditahan gak mengisi jatah

Masalah berikutnya muncul di hari pertama mode otomatis. Tanggal 7 Desember, dua kartu itu ditahan, dan dua situs sama sekali gak dapat refresh hari itu. Rapat Senin itu menyisakan satu pertanyaan buatku: apakah hari yang refresh-nya ditahan tetap dihitung memenuhi jatah satu refresh per hari? Jawabanku gak. Kalau ditahan, ya lanjut ke refresh yang lain.

Malamnya, skrip timer diubah. Kalau kartu hari itu ditahan, atau ternyata halamannya sudah ditimpa sebelumnya, skrip mencoba kandidat berikutnya untuk situs yang sama:

```python
LANJUT = {"ditahan_gsc", "sudah_ditimpa"}
MAKS_COBA = 4

calon = [kartu_hari_ini] + kartu_cadangan
calon += kartu_situs_ini_sesudah_hari_ini   # urut tanggal, dimajukan
for kartu in calon[:MAKS_COBA]:
    status = jalankan(kartu)
    if status not in LANJUT:
        break
```

Urutannya: kartu hari itu, lalu cadangan yang tertulis di kartu, lalu kartu situs yang sama yang terjadwal sesudah hari ini. Maksimal empat kartu per situs per pagi. Kartu yang dimajukan dan berhasil ditimpa, di tanggal aslinya nanti berstatus "sudah ditimpa", jadi skrip langsung lanjut ke kandidat berikutnya.

Status "belum siap" sengaja gak ada di daftar lanjut. Itu tanda kartunya rusak, dan harus kelihatan sebagai gagal, bukan diam-diam diganti.

Hasilnya di log, dari 7 sampai 22 Desember: ada 23 slot harian per situs yang lewat jalur otomatis. 18 terisi refresh. 5 kosong. Dua di antaranya tanggal 7 Desember, sebelum aturan ini ada. Tiga lainnya terjadi sesudahnya, pada 15, 17, dan 22 Desember, waktu keempat kandidat ditahan atau sudah ditimpa semua.

Tiga hari kosong itu efek samping yang wajar. Ada efek samping lain yang lebih pelan. Karena kartu sesudah hari ini dimajukan, stok refresh habis lebih cepat dari jadwal aslinya. Rapat sudah memperkirakan ini sejak awal.

## Yang belum bisa aku pastikan

Angka 36% di atas aku hitung dari log timer di server. Log itu cuma mencatat jalur otomatis di hari kerja. Refresh akhir pekan dan penimpaan manual gak masuk hitungan.

Aku juga belum bisa bilang apakah halaman yang ditahan memang lebih baik dibiarkan. Untuk menjawabnya, butuh perbandingan beberapa minggu sesudahnya: halaman yang ditahan dan halaman yang ditimpa, dengan data per query, bukan cuma satu query utama. Datanya belum cukup umur.

Yang sudah jelas buatku: refresh itu tindakan yang mengubah halaman yang sudah punya trafik. Keputusan seperti itu pantas punya satu pertanyaan sebelum dijalankan, yaitu apakah halaman ini memang sedang turun. Kalau jawabannya gak jelas, kartu berikutnya biasanya lebih layak dikerjakan.

Kalau kamu punya situs dengan ratusan artikel lama dan bingung mana yang perlu ditulis ulang duluan, aku bisa bantu menyusun aturan seleksinya dari data Search Console situsmu sendiri.
