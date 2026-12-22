---
title: "Pindah dari Hugo ke Astro: Apa yang Aku Bawa, Apa yang Aku Buang"
seoTitle: "Pindah dari Hugo ke Astro: Yang Dibawa dan Dibuang"
description: "Situs ini pindah dari Hugo ke Astro lewat satu commit: 52 file, +6.377 dan -1.652 baris. Mana yang ikut, mana yang dibuang, dan sisa Hugo yang masih di repo."
date: 2027-01-02
draft: true
terbit_otomatis: true
tags:
  - Astro
  - Situs Statis
  - Migrasi
kategori:
  - aplikasi
---

Versi pertama situs ini dibangun 29 Juni 2026 malam pakai Hugo. Riwayat Git-nya mencatat delapan commit antara pukul 21.01 dan 21.57 WIB. Setelah itu repo ini diam lima bulan.

Tanggal 1 Desember pukul 10.02, satu commit (`d6db824`) mengganti semuanya dengan Astro. Statistiknya kelihatan besar: 52 file berubah, 6.377 baris ditambah, 1.652 baris dihapus. Tapi 4.897 baris tambahan itu berasal dari satu file, `package-lock.json`. Kalau lockfile gak dihitung, commit itu menambah 1.480 baris dan menghapus 1.652. Jadi commit migrasi ini justru menghapus lebih banyak baris daripada yang ditambahkannya. Penyumbang terbesar baris yang terhapus adalah satu purwarupa 999 baris, yang nanti aku ceritakan.

Artikel ini catatan isi commit itu. Mana yang aku bawa dari Hugo, mana yang aku buang, dan apa yang ternyata masih tertinggal di repo sampai sekarang.

## Situs Hugo-nya seperti apa

Kalau dibuka lagi dengan `git ls-tree 8baa44e` (commit terakhir versi Hugo), isinya kecil.

Ada `hugo.toml` dengan `publishDir = "docs"`, artinya hasil build Hugo ditaruh di folder `docs/` dan ikut di-commit. GitHub Pages lalu menyajikan folder itu. Konten ada di 13 file Markdown yang tersebar di enam bagian: about, approach, education, experience, projects, dan services. Semuanya dirender oleh satu template, `layouts/index.html`, 220 baris. Jadi walaupun kontennya dipecah per bagian, situsnya cuma satu halaman.

CSS-nya 253 baris dengan `max-width: 402px`. Lebar itu kira-kira lebar layar HP, jadi di laptop situsnya tampil sebagai kolom sempit di tengah. JavaScript-nya 50 baris untuk tiga hal: tab, akordeon, dan geser horizontal pakai mouse di desktop.

Di akar repo juga ada `index.html` sepanjang 999 baris. Ini purwarupa statis terpisah, lebarnya juga 402px, dan judul halamannya masih memakai nama contoh, bukan namaku. Di sebelahnya ada tangkapan layar bernama "Mobile View" dengan tanda centang di nama filenya. Kelihatannya aku menyusun desain HP dulu di HTML polos, baru memindahkannya ke template Hugo.

Bagian projects berisi dua entri yang sama-sama berjudul "Fitness Tracker Pro", dengan deskripsi bahasa Inggris yang masih berupa teks contoh. Bagian projek di situs portofolio, isinya placeholder.

## Kenapa pindah

Alasan pindahnya gak aku tulis di mana pun waktu itu. Yang tercatat cuma pesan commit, dan isinya daftar kebutuhan versi baru:

- tampilan baru dari file desain "v2" di FigCraft, dengan tab All, Articles, Work, About, rel navigasi di desktop, dan sidebar
- bagian artikel di `/artikel/` dengan pencarian, halaman per artikel, RSS, sitemap, JSON-LD, dan halaman 404, plus draf yang cuma tampil di mode pengembangan
- isi yang bisa diedit dipindah ke `src/data/*.json`, ditambah `.pages.yml` supaya bisa diedit lewat Pages CMS
- hosting di Cloudflare Pages

Kalau dibaca sekarang, hampir semua butir itu butuh banyak halaman dan koleksi konten yang punya schema. Hugo sebenarnya sanggup melakukan semua itu, jadi aku gak akan bilang Hugo kurang mampu. Yang bisa aku pastikan dari catatan cuma hasilnya: semua butir di atas ditulis di Astro dalam satu commit, dan versi Hugo gak disentuh lagi sejak Juni.

## Yang aku bawa

Yang paling jelas ikut adalah empat tab di atas. Di versi Hugo sudah ada tombol All, Articles, Work, dan About, dengan nama yang sama persis. Di Astro, konsepnya dipertahankan tapi cara kerjanya diganti. Setiap postingan di beranda tahu dirinya milik tab mana, dan CSS yang mengatur apa yang tampil. Penjelasan lengkapnya ada di [artikel soal beranda bertab](/article/beranda-tab-filter-tanpa-framework/).

Ada cerita kecil soal tab Articles. Di versi Hugo, fungsi tab menyembunyikan semua bagian yang atribut `data-section`-nya gak cocok dengan tab yang diklik. Masalahnya, gak ada satu pun bagian di template yang ditandai `articles`. Jadi kalau tab Articles diklik, halamannya kosong. Tab itu ada sejak Juni, tapi isinya baru datang di Astro, lima bulan kemudian.

Font juga ikut, dengan cara muat yang beda. Inter di Hugo dimuat dari Google Fonts (ketebalan 300 sampai 700 plus satu italic). Di Astro diganti paket `@fontsource-variable/inter`, jadi file font ikut di-host bersama situs.

Foto profil ikut tanpa diubah. File `profile-image.png` dipindah ke `src/assets/profile.png`, dan Git mencatatnya sebagai rename, bukan file baru. Lima file di `content/experience/` digabung jadi satu `src/data/pengalaman.json`, isinya disesuaikan dengan LinkedIn. Email dan akun Instagram tetap sama.

Domainnya tentu ikut, tapi cara menyambungkannya beda. Itu cerita di bagian akhir.

## Yang aku buang

`hugo.toml`, `archetypes/`, `layouts/`, `static/css/`, `static/js/`, ke-13 file konten, purwarupa 999 baris, dan dua file `CNAME` (satu di akar repo, satu di `static/`). Semuanya dihapus di commit yang sama.

Teks profil juga ditulis ulang. Versi Hugo membuka dengan paragraf jualan yang panjang, lengkap dengan janji bahwa situs klien bakal konsisten muncul di halaman pertama pencarian. Jabatannya "Web Developer & UI/UX Designer". Di Astro jadi "UI · SEO · Frontend", dengan bio satu kalimat: "UI, SEO, dan frontend. Aku suka bikin website yang enak dilihat, lancar dipakai, dan beneran muncul di Google." Masih ada unsur janji di situ, tapi jauh lebih pendek. Menurutku sekarang, janji halaman pertama memang gak pantas ditulis di profil. Gak ada yang bisa memastikannya untuk situs siapa pun.

Dua projek placeholder ikut dibuang. Projek di versi pertama Astro diisi dari file JSON, lalu di hari yang sama dipindah jadi koleksi Markdown, satu file per projek.

Akordeon dan geser pakai mouse dari JavaScript lama gak aku port. Sebagian perilakunya diganti bentuk lain, misalnya daftar projek yang bisa digeser ke samping, tapi kodenya ditulis ulang dari nol.

## Yang ditambahkan, dan yang ditambahkan lagi hari itu juga

Commit `d6db824` bukan akhir dari hari itu. Masih ada 14 commit lagi tanggal 1 Desember. Dua di antaranya mengubah struktur URL.

Pukul 13.55, URL berbahasa Indonesia diganti ke bahasa Inggris: `/projek/` jadi `/project/`, `/artikel/` jadi `/article/`. Itu sebabnya `public/_redirects` sekarang dibuka dengan empat baris pengalihan dari URL lama. Cara kerja file itu dan hasil cek status kodenya sudah aku tulis di [catatan 404 dan redirect di Cloudflare Pages](/article/halaman-404-redirect-cloudflare-pages/). Pukul 14.35, versi Inggris di bawah `/en/` ditambahkan. Cara aku menyusunnya tanpa plugin i18n ada di [artikel situs dua bahasa](/article/situs-dua-bahasa-astro/).

Perlu dicatat, redirect di `_redirects` itu bukan untuk URL Hugo. Pengalihan itu menangani URL Astro sendiri yang cuma hidup beberapa jam. Untuk URL Hugo gak ada yang perlu dialihkan. Situs Hugo cuma punya satu halaman HTML, yaitu beranda. Folder bagian seperti `docs/about/` cuma berisi file RSS `index.xml`, gak ada `index.html`-nya.

Sitemap Hugo-nya juga gak berguna dari awal. Di `docs/sitemap.xml` ada 22 URL, dan semuanya diawali `http://localhost:1313/`. Dugaanku, isi `docs/` terakhir ditulis waktu server pengembangan Hugo jalan (1313 adalah port bawaannya), jadi alamat yang tercatat alamat laptop, bukan alamat situs. Aku cek 22 Desember: `/about/`, `/projects/`, `/index.xml`, dan `/sitemap.xml` di domain ini semuanya 404. Wajar, karena gak ada yang perlu dipertahankan.

Untuk mengedit konten, situs baru memakai Pages CMS. File `.pages.yml` yang ikut di commit itu 160 baris. Konfigurasi yang sekarang ada di [catatan Pages CMS](/article/kelola-konten-pages-cms/).

## Yang tertinggal di repo

Commit migrasi menghapus banyak hal, tapi gak menyentuh folder `docs/`. Sampai hari ini folder itu masih ada di repo dengan 21 file: `index.html` hasil build Hugo, CSS dan JavaScript lama, foto profil, satu gambar yang nama filenya menunjukkan hasil ChatGPT, sitemap berisi localhost tadi, file RSS per bagian, `CNAME` berisi `asazukhal.me`, dan konfigurasi `.obsidian/` karena folder itu pernah aku buka sebagai vault Obsidian.

Yang lebih menarik ada di luar repo. Aku cek pengaturan GitHub Pages lewat API GitHub:

```bash
gh api repos/<pemilik>/<repo>/pages
```

Hasilnya, per 22 Desember, GitHub Pages masih aktif dengan sumber branch `main` folder `/docs`, status `built`. Daftar build-nya mencatat 77 build sejauh ini, 69 di antaranya sejak 1 Desember, dan satu gagal tanggal 1 Desember. Artinya setiap push ke `main`, termasuk commit harian bot yang menerbitkan artikel terjadwal, ikut memicu build ulang situs Hugo lama.

Apakah ada yang melihat hasilnya? Dari yang bisa aku cek, gak ada. Nameserver domain ini sudah di Cloudflare, dan header respons situsnya menunjukkan `server: cloudflare`. Alamat bawaan GitHub Pages untuk repo ini menjawab dengan 301 ke `asazukhal.me`, yang disajikan Cloudflare Pages dari hasil build Astro. Jadi GitHub terus membangun situs yang gak dikunjungi siapa pun.

Gak berbahaya, tapi berisik. Di tab Actions, setiap push menghasilkan run "pages build and deployment" yang gak ada hubungannya dengan situs yang live. Waktu aku tarik daftar run terbaru per 22 Desember, yang paling atas justru run itu, di atas run workflow penerbit artikel.

Beres-beresnya sebenarnya dua langkah: matikan GitHub Pages di pengaturan repo, lalu hapus `docs/`. Urutannya penting. Kalau `docs/` dihapus duluan sementara Pages masih aktif, kemungkinan besar build-nya malah gagal di setiap push. Lalu ada satu hal kecil: file konfigurasi Obsidian di dalam `docs/` masih berubah sampai 19 Desember. Jadi sebelum menghapus, aku perlu memastikan dulu apakah folder itu masih aku pakai sebagai catatan.

Pelajaran yang aku ambil dari sini: commit migrasi cuma bisa membersihkan isi repo. Pengaturan hosting lama ada di dashboard, dan gak ada `git rm` yang bisa mematikannya. Waktu memindah situs ke platform lain, daftar periksanya perlu satu baris tambahan: cek semua layanan yang masih menunjuk ke repo ini.

Kalau kamu punya situs lama di Hugo, Jekyll, atau WordPress dan mau pindah ke situs statis yang lebih gampang dirawat, aku bisa bantu memetakan isi lama, URL yang perlu dialihkan, dan sisa pengaturan hosting yang biasanya kelupaan.
