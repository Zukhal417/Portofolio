// Bikin gambar pratinjau link (og:image) 1200×630 JPG untuk tiap halaman, ke public/og/.
//   default.jpg            → beranda, halaman daftar, 404
//   project/<slug>.jpg     → sampul projek dipotong 1200×630 (sampul potret diganti 01-cover studi kasus)
//   article/<slug>.jpg     → grafik SVG sampul artikel, atau kartu judul kalau artikel gak punya sampul
//
// Jalankan manual setelah nambah projek/artikel:  npm run og   (tambah --force buat bikin ulang semua)
// Butuh Google Chrome (buat merender kartu & SVG dengan font Inter). Hasilnya ikut di-commit,
// jadi build di Cloudflare gak perlu menjalankan skrip ini.
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import sharp from 'sharp';

const ROOT = resolve(import.meta.dirname, '..');
const OUT = join(ROOT, 'public/og');
const FORCE = process.argv.includes('--force');
const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const W = 1200;
const H = 630;
const TMP = join(tmpdir(), 'og-images');
mkdirSync(TMP, { recursive: true });
for (const d of ['', 'project', 'article']) mkdirSync(join(OUT, d), { recursive: true });

const fileUrl = (p) => 'file://' + join(ROOT, p);
const FONT = fileUrl('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2');
const FONT_EXT = fileUrl('node_modules/@fontsource-variable/inter/files/inter-latin-ext-wght-normal.woff2');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Frontmatter sederhana: cukup baca baris `kunci: nilai` dan daftar `- item`. */
function frontmatter(path) {
  const m = readFileSync(path, 'utf8').match(/^---\n([\s\S]*?)\n---/);
  const data = {};
  let list = null;
  for (const line of (m?.[1] ?? '').split('\n')) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && list) { data[list].push(unquote(item[1])); continue; }
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    list = kv[2] === '' ? kv[1] : null;
    data[kv[1]] = kv[2] === '' ? [] : unquote(kv[2]);
  }
  return data;
}
function unquote(v) {
  v = v.trim();
  if (v.startsWith('"')) return JSON.parse(v);
  if (v.startsWith("'")) return v.slice(1, -1).replace(/''/g, "'");
  return v;
}

const skip = (out) => !FORCE && existsSync(out);

async function crop(src, out) {
  await sharp(src).resize(W, H, { fit: 'cover', position: 'top' }).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
}

/** Render HTML 1200×630 pakai Chrome headless, lalu simpan jadi JPG. */
async function render(html, out) {
  const page = join(TMP, 'page.html');
  const png = join(TMP, 'shot.png');
  writeFileSync(page, html);
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
    `--window-size=${W},${H}`, `--screenshot=${png}`, '--virtual-time-budget=3000', 'file://' + page,
  ], { stdio: 'ignore' });
  await sharp(png).resize(W, H, { fit: 'cover', position: 'top' }).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
}

const base = (body, extraCss = '') => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Inter; src: url("${FONT}") format("woff2"); font-weight: 100 900; unicode-range: U+0000-00FF, U+2000-206F, U+2190-21FF, U+00D7; }
@font-face { font-family: Inter; src: url("${FONT_EXT}") format("woff2"); font-weight: 100 900; unicode-range: U+0100-024F, U+1E00-1EFF; }
* { box-sizing: border-box; margin: 0; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
body { font-family: Inter, sans-serif; color: #0f172a; background: #fff; position: relative; }
.bar { position: absolute; left: 0; right: 0; bottom: 0; height: 12px; background: #004b85; }
.brand { display: flex; align-items: center; gap: 12px; font-size: 26px; font-weight: 800; letter-spacing: -0.02em; }
.brand img { width: 40px; height: 40px; }
.brand b { color: #0081fb; }
${extraCss}
</style></head><body>${body}<div class="bar"></div></body></html>`;

const foto = 'data:image/png;base64,' + (await sharp(join(ROOT, 'src/assets/profile.png')).resize(320, 320).png().toBuffer()).toString('base64');
const logo = fileUrl('public/logo.svg');
const brand = `<div class="brand"><img src="${logo}" alt=""><span>asazukhal<b>.</b></span></div>`;

// ---------- default ----------
{
  const out = join(OUT, 'default.jpg');
  if (!skip(out)) {
    await render(base(`
      <div class="wrap">
        <div>
          ${brand}
          <h1>Asa Zukhal</h1>
          <p class="role">UI/UX · SEO · Frontend</p>
          <p class="lead">Websites that look good, work smoothly, and actually show up on Google.</p>
          <p class="status"><span></span>Open to remote roles</p>
        </div>
        <img class="foto" src="${foto}" alt="">
      </div>
      <p class="url">asazukhal.me</p>`, `
      .wrap { display: flex; justify-content: space-between; align-items: center; gap: 48px; padding: 72px 80px 0; }
      h1 { font-size: 88px; font-weight: 800; letter-spacing: -0.035em; line-height: 1; margin-top: 44px; }
      .role { font-size: 34px; font-weight: 600; color: #004b85; margin-top: 14px; }
      .lead { font-size: 26px; line-height: 1.4; color: #334155; margin-top: 20px; max-width: 640px; }
      .status { display: inline-flex; align-items: center; gap: 10px; margin-top: 26px; font-size: 22px; font-weight: 600; color: #166534; background: #f0fdf4; border: 2px solid #bbf7d0; padding: 8px 18px; border-radius: 999px; }
      .status span { width: 12px; height: 12px; border-radius: 50%; background: #16a34a; }
      .foto { width: 300px; height: 300px; border-radius: 50%; border: 1px solid #e2e8f0; flex: none; margin-top: 40px; }
      .url { position: absolute; left: 80px; bottom: 40px; font-size: 22px; font-weight: 600; color: #64748b; }`), out);
    console.log('default.jpg');
  }
}

// ---------- projek ----------
for (const f of readdirSync(join(ROOT, 'src/content/projek')).filter((f) => f.endsWith('.md'))) {
  const slug = f.replace(/\.md$/, '');
  const out = join(OUT, 'project', `${slug}.jpg`);
  if (skip(out)) continue;
  const d = frontmatter(join(ROOT, 'src/content/projek', f));
  let src = d.cover && join(ROOT, 'public', d.cover);
  if (src && existsSync(src)) {
    const { width, height } = await sharp(src).metadata();
    const alt = join(ROOT, 'public/images/case-study', slug, '01-cover.webp');
    if (width / height < 1.3 && existsSync(alt)) src = alt; // sampul potret (screenshot HP) gak cocok buat kartu lebar
  } else {
    const alt = join(ROOT, 'public/images/case-study', slug, '01-cover.webp');
    src = existsSync(alt) ? alt : null;
  }
  if (!src) { console.warn(`lewati project/${slug}: gak ada sampul`); continue; }
  await crop(src, out);
  console.log(`project/${slug}.jpg`);
}

// ---------- artikel ----------
const KAT = { seo: 'SEO', aplikasi: 'Aplikasi', design: 'Design' };
for (const f of readdirSync(join(ROOT, 'src/content/artikel')).filter((f) => f.endsWith('.md'))) {
  const slug = f.replace(/\.md$/, '');
  const out = join(OUT, 'article', `${slug}.jpg`);
  if (skip(out)) continue;
  const d = frontmatter(join(ROOT, 'src/content/artikel', f));
  const cover = d.cover && join(ROOT, 'public', d.cover);
  if (cover && existsSync(cover) && cover.endsWith('.svg')) {
    // SVG grafik sudah 1200×630; dirender di halaman HTML supaya font Inter-nya kepakai.
    const svg = readFileSync(cover, 'utf8').replace(/<\?xml[^>]*>/, '');
    await render(base(svg, 'svg { display: block; width: 1200px; height: 630px; } .bar { display: none; }'), out);
  } else if (cover && existsSync(cover)) {
    await crop(cover, out);
  } else {
    const title = d.title ?? slug;
    const size = title.length > 90 ? 50 : title.length > 65 ? 56 : 64;
    const kat = (Array.isArray(d.kategori) ? d.kategori : []).map((k) => KAT[k] ?? k).join(' · ');
    await render(base(`
      <div class="top">${brand}<span class="chip">Artikel${kat ? ' · ' + esc(kat) : ''}</span></div>
      <h1 style="font-size:${size}px">${esc(title)}</h1>
      <div class="by"><img src="${foto}" alt=""><div><b>Asa Zukhal</b><span>UI/UX · SEO · Frontend</span></div><p>asazukhal.me</p></div>`, `
      body { padding: 64px 80px 0; }
      .top { display: flex; justify-content: space-between; align-items: center; }
      .chip { font-size: 22px; font-weight: 600; color: #004b85; background: #e8f3ff; padding: 8px 18px; border-radius: 999px; }
      h1 { margin-top: 52px; font-weight: 800; line-height: 1.12; letter-spacing: -0.025em; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden; }
      .by { position: absolute; left: 80px; right: 80px; bottom: 52px; display: flex; align-items: center; gap: 16px; }
      .by img { width: 60px; height: 60px; border-radius: 50%; }
      .by b { display: block; font-size: 24px; }
      .by span { font-size: 19px; color: #64748b; }
      .by p { margin-left: auto; font-size: 22px; font-weight: 600; color: #64748b; }`), out);
  }
  console.log(`article/${slug}.jpg`);
}

rmSync(TMP, { recursive: true, force: true });
