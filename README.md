# asazukhal.me

Portofolio Asa Zukhal. Dibangun pakai **Astro** (situs statis), artikel ditulis lewat **Pages CMS**,
di-hosting gratis di **Cloudflare Pages**. Desainnya dari file FigCraft `Design/CV - Asa Zukhal v2.figcraft`.

## Nulis artikel (harian)

1. Buka [app.pagescms.org](https://app.pagescms.org), login pakai GitHub, pilih repo `Portofolio`.
2. Menu **Artikel** → **Add an entry**. Isi judul, deskripsi, tanggal, tag, lalu isi artikelnya.
3. Klik **Save**. Pages CMS bikin commit ke GitHub, Cloudflare nge-build sendiri, dan 1–2 menit kemudian
   artikelnya tayang di `asazukhal.me/artikel/`.

Centang **draft** kalau belum mau tayang. Gambar yang di-upload masuk ke `public/images/`.

Profil, isi beranda, projek, dan pengalaman juga bisa diedit dari Pages CMS (menu Profil, Beranda, Projek,
Pengalaman). Semuanya disimpan di `src/data/*.json`.

## Jalan di laptop

```bash
npm install
npm run dev      # http://localhost:4321 (draft ikut tampil)
npm run build    # hasil di dist/
npm run check    # cek tipe
```

## Struktur

| Folder | Isi |
|---|---|
| `src/pages/` | Halaman: beranda, `/artikel/`, detail artikel, RSS, 404 |
| `src/content/artikel/` | File artikel `.md` |
| `src/data/` | Profil, beranda, projek, pengalaman (JSON) |
| `src/components/`, `src/layouts/` | Komponen tampilan |
| `public/images/` | Gambar upload (artikel, screenshot projek) |
| `.pages.yml` | Konfigurasi Pages CMS |

## Pasang di Cloudflare Pages (sekali aja)

1. **Push branch ini ke GitHub** (lewat GitHub Desktop).
2. Dashboard Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pilih repo `Portofolio`.
3. Setting build:
   - Production branch: `astro-rewrite` (atau `main` kalau branch ini udah di-merge)
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Versi Node dibaca otomatis dari file `.node-version`.
4. Tunggu build selesai, cek hasilnya di alamat `*.pages.dev`.
5. **Pindah domain**: di Cloudflare, **Add a site** → `asazukhal.me` → paket Free. Cloudflare kasih 2 nameserver.
   Di Namecheap: Domain List → asazukhal.me → Nameservers → **Custom DNS** → isi 2 nameserver tadi.
6. Setelah domain aktif di Cloudflare: project Pages → **Custom domains** → tambah `asazukhal.me`.
7. Kalau situs baru udah jalan, matikan GitHub Pages di repo (Settings → Pages) supaya gak dobel.

## Pasang Pages CMS (sekali aja)

1. Buka [app.pagescms.org](https://app.pagescms.org) → login GitHub → izinkan akses ke repo `Portofolio`.
2. Pilih branch yang sama dengan production branch di Cloudflare.
3. Menu Artikel, Profil, Beranda, Projek, dan Pengalaman otomatis muncul dari `.pages.yml`.
