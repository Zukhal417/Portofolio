"""Terbitkan artikel terjadwal (dipanggil GitHub Action .github/workflows/terbit-terjadwal.yml tiap 07.00 WIB).

Hanya artikel yang frontmatter-nya punya `terbit_otomatis: true` + `draft: true` + `date` <= hari ini (WIB).
MAKSIMAL 1 ARTIKEL PER JALAN (user 2 Des: "harus per hari 1"): yang tanggalnya paling awal; sisanya antre ke hari
berikutnya, jadi walau tanggal-tanggal sudah lewat, tetap terbit satu per hari.
Ubah `draft: true` -> `draft: false` dan buang baris `terbit_otomatis`. Draf lain (tanpa tanda) tidak disentuh.
Cetak judul artikel yang diterbitkan (satu per baris). Keputusan user 2 Des 2026: studi kasus SEO 1/hari, 07.00 WIB.
4 Des 2026 (user: "Ya, pasang"): workflow jalan 3x pagi (07.00/07.20/07.45). Supaya tetap MAKS 1 PER HARI, tanggal
terbit terakhir dicatat di PENANDA; kalau isinya sudah hari ini, skrip keluar tanpa menerbitkan apa pun.
"""
import datetime as dt
import pathlib
import re
import sys

WIB = dt.timezone(dt.timedelta(hours=7))
hari_ini = dt.datetime.now(WIB).date()
akar = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "src/content/artikel")
PENANDA = pathlib.Path(".github/terbit-terakhir.txt")
if PENANDA.exists() and PENANDA.read_text(encoding="utf-8").strip() == hari_ini.isoformat():
    sys.exit(0)  # hari ini sudah ada yang terbit
calon = []
for p in sorted(akar.glob("**/*.md")):
    teks = p.read_text(encoding="utf-8")
    m = re.match(r"^---\n(.*?)\n---\n", teks, re.S)
    if not m:
        continue
    fm = m.group(1)
    if not re.search(r"^terbit_otomatis:\s*true\s*$", fm, re.M) or not re.search(r"^draft:\s*true\s*$", fm, re.M):
        continue
    d = re.search(r"^date:\s*['\"]?(\d{4}-\d{2}-\d{2})", fm, re.M)
    if not d or dt.date.fromisoformat(d.group(1)) > hari_ini:
        continue
    calon.append((d.group(1), p.name, p, teks, fm))

for _, _, p, teks, fm in sorted(calon)[:1]:
    fm2 = re.sub(r"^draft:\s*true\s*$", "draft: false", fm, flags=re.M)
    fm2 = re.sub(r"^terbit_otomatis:\s*true\s*\n?", "", fm2, flags=re.M).rstrip("\n")
    p.write_text(teks.replace(fm, fm2, 1), encoding="utf-8")
    judul = re.search(r"^title:\s*['\"]?(.*?)['\"]?\s*$", fm, re.M)
    print(judul.group(1) if judul else p.stem)
    PENANDA.write_text(hari_ini.isoformat() + "\n", encoding="utf-8")
