---
title: "Beranda Bertab ala Threads tanpa Framework: Satu Daftar Elemen, Empat Tampilan"
description: Tab All, Work, Articles, dan About di beranda situs ini memakai elemen yang sama tanpa konten dobel. Isinya diatur lewat atribut data dan CSS, plus sedikit JavaScript untuk urutan dan filter. Begini caranya, dan bagian aksesibilitas yang masih kurang.
date: 2026-12-23
draft: true
terbit_otomatis: true
tags:
  - UI Design
  - CSS
  - JavaScript
kategori:
  - design
  - aplikasi
---

Beranda situs ini meniru profil Threads: foto dan bio di atas, lalu deretan tab, lalu daftar postingan. Tab All menampilkan ringkasan, sedangkan Work, Articles, dan About menampilkan isi lengkap masing-masing.

Cara paling gampang membuatnya adalah merender empat daftar terpisah. Tapi itu berarti projek yang sama ditulis dua kali di HTML, sekali di All dan sekali di Work. Aku memilih cara lain: semua postingan dirender sekali, dan setiap postingan membawa daftar tab tempat dia boleh muncul.

## Setiap postingan tahu tab-nya sendiri

Komponen `Post.astro` menerima properti `tab` berisi nama tab yang dipisah spasi, lalu menaruhnya di atribut `data-tab`:

```astro
<article class="post" data-tab={tab} id={id} data-date={date?.toISOString()} ...>
```

Di `Home.astro`, ada fungsi kecil yang menentukan apakah sebuah postingan ikut tampil di tab All:

```ts
const RINGKAS = { projek: 3, artikel: 2, pengalaman: 3 };
const di = (i: number, batas: number, tab: string) => (i < batas ? `all ${tab}` : tab);
```

Tiga projek pertama mendapat `data-tab="all work"`, sisanya cuma `"work"`. Dua artikel pertama mendapat `"all articles"`. Postingan perkenalan yang disematkan mendapat `"all about"`, jadi di tab All dia tampil sebagai pin, dan di tab About dia jadi bagian "Tentang".

## Yang tampil diatur oleh CSS

Wadah daftar postingan punya atribut `data-active` berisi nama tab yang sedang dipilih. Sisanya urusan CSS:

```css
#posts[data-active='all'] > :not([data-tab~='all']),
#posts[data-active='work'] > :not([data-tab~='work']),
#posts[data-active='articles'] > :not([data-tab~='articles']),
#posts[data-active='about'] > :not([data-tab~='about']) { display: none; }
```

Selektor `~=` mencocokkan satu kata di dalam daftar yang dipisah spasi. Jadi `[data-tab~='work']` cocok dengan `"work"` maupun `"all work"`.

JavaScript-nya cuma perlu mengganti satu atribut saat tab diklik:

```ts
wadah.dataset.active = filter;
tombol.forEach((b) => b.setAttribute('aria-selected', String(b.dataset.filter === filter)));
```

## "Lihat semua" yang gak pindah halaman

Di bawah tiga projek di tab All ada baris "Lihat semua projek (17)". Kalau diklik, sisa projek muncul di tempat tanpa pindah tab. Caranya, setiap postingan yang tersembunyi diberi tambahan kata `all` di `data-tab`-nya, lalu baris "Lihat semua" disembunyikan.

Baris itu tetap sebuah link biasa dengan `href`. Kalau JavaScript gagal jalan, link masih bisa diklik.

## Link langsung ke tab

Menu Projek, Artikel, dan Tentang di navigasi menuju `/#work`, `/#artikel`, dan `/#about`. ID itu dipasang di postingan pertama setiap bagian. Skrip membaca hash, mencari elemen dengan ID tersebut, melihat `data-tab`-nya, lalu membuka tab pertama selain `all` yang ada di daftar itu.

Ada satu jebakan kecil. Kalau pengunjung sudah berada di `/#work` dan mengklik menu Projek lagi, hash-nya gak berubah, jadi event `hashchange` gak terpicu. Skrip menangani kasus ini dengan mendengarkan klik pada link yang hash-nya sama dengan hash saat ini.

## Urutan dan filter tanpa memindahkan elemen

Tab Work dan Articles punya bilah urutan (Pilihan, Terbaru, Terlama) dan tombol Filter untuk rentang bulan dan kategori. Kalau aku memindahkan elemen di DOM untuk mengurutkan, tab All ikut berubah karena memakai elemen yang sama. Jadi urutan diatur lewat properti CSS `order`:

```ts
urut.forEach((el, i) => el.style.setProperty('--o', String(i)));
```

Wadahnya `display: flex` dengan arah kolom, dan setiap postingan di tab aktif memakai `order: var(--o, 0)`. Postingan yang di luar filter diberi atribut `data-out` dan disembunyikan lewat CSS.

Panel filter bisa ditutup dengan tombol Esc atau klik di luar panel. Setelah ditutup dengan Esc, fokus dikembalikan ke tombol Filter, supaya pengguna keyboard gak kehilangan posisinya.

## Kenapa gak pakai framework

Semua perilaku di atas ada dalam satu skrip di `Home.astro`. Setelah build, skrip itu ditanam langsung di HTML dan panjangnya sekitar 3.400 karakter. Gak ada file JavaScript tambahan yang perlu diunduh.

Dengan React atau Vue, logika yang sama tentu bisa ditulis lebih rapi dengan state. Tapi seluruh daftar postingan juga harus dihidrasi di browser, padahal isinya statis dan cuma perlu disembunyikan atau ditampilkan.

## Kekurangan yang masih ada

Ini bagian yang perlu aku perbaiki, dan aku tulis terang-terangan:

**Pola tab ARIA belum lengkap.** Tombol tab sudah memakai `role="tab"` dan `aria-selected`, dan wadahnya `role="tablist"`. Tapi belum ada `role="tabpanel"`, belum ada `aria-controls`, dan tombol panah kiri-kanan belum berpindah antar tab seperti yang diharapkan pengguna keyboard dan pembaca layar. Pilihannya dua: lengkapi polanya, atau lepas `role="tab"` dan perlakukan tombolnya sebagai tombol filter biasa dengan `aria-pressed`, seperti yang sudah dipakai di bilah urutan.

**Urutan visual bisa beda dengan urutan DOM.** Karena pengurutan memakai CSS `order`, saat pengunjung memilih "Terlama", yang terlihat di layar sudah terbalik, tapi urutan baca pembaca layar dan urutan tombol Tab masih mengikuti DOM. Untuk daftar postingan ini dampaknya terbatas, tapi tetap bertentangan dengan prinsip bahwa urutan baca harus masuk akal.

**Tanpa JavaScript, cuma tab All yang terlihat.** Atribut awal `data-active="all"` ditulis di HTML, jadi isi tab lain tersembunyi sejak awal. Halaman daftar projek dan daftar artikel tetap bisa dibuka lewat URL-nya sendiri, tapi tombol tab di beranda gak berfungsi.

## Ringkasnya

Atribut data untuk menandai tempat, CSS untuk menampilkan, dan sedikit JavaScript untuk mengganti satu atribut. Pola ini cocok untuk halaman yang isinya statis tapi perlu beberapa sudut pandang. Kalau isinya mulai ratusan item atau butuh data dari server, baru framework layak dipertimbangkan.

Kalau kamu punya halaman profil, katalog, atau portofolio yang ingin dibuat lebih interaktif tanpa membuatnya berat, aku bisa bantu merancang tampilan dan kodenya sekaligus.
