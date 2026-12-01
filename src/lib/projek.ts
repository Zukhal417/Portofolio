import { getCollection, type CollectionEntry } from 'astro:content';
import { dateLocale, type Lang } from '../i18n/ui';

type ProjekEntry = CollectionEntry<'projek'>;
type ProjekEnEntry = CollectionEntry<'projekEn'>;

/** Projek yang siap ditampilkan dalam satu bahasa. `entry` dipakai buat render isi cerita. */
export interface Projek {
  id: string;
  data: ProjekEntry['data'];
  entry: ProjekEntry | ProjekEnEntry;
  /** true kalau versi bahasa yang diminta memang ada (bukan jatuh ke bahasa Indonesia) */
  translated: boolean;
}

/**
 * Semua projek yang tayang: unggulan dulu, lalu urutan, lalu terbaru. Draft cuma muncul saat dev.
 * Untuk bahasa Inggris, judul/deskripsi/peran/cerita diambil dari src/content/projek-en/<slug yang sama>.md
 * kalau ada; kalau belum diterjemahin, pakai versi Indonesia.
 */
export async function getProjek(lang: Lang = 'id'): Promise<Projek[]> {
  const semua = await getCollection('projek', ({ data }) => import.meta.env.DEV || !data.draft);
  const en = lang === 'en' ? await getCollection('projekEn') : [];
  const enById = new Map(en.map((e) => [e.id, e]));

  return semua
    .map((p): Projek => {
      const tr = enById.get(p.id);
      if (!tr) return { id: p.id, data: p.data, entry: p, translated: lang === 'id' };
      return {
        id: p.id,
        data: {
          ...p.data,
          title: tr.data.title ?? p.data.title,
          description: tr.data.description ?? p.data.description,
          role: tr.data.role ?? p.data.role,
        },
        entry: tr,
        translated: true,
      };
    })
    .sort(
      (a, b) =>
        Number(b.data.featured) - Number(a.data.featured) ||
        a.data.order - b.data.order ||
        b.data.date.getTime() - a.data.date.getTime(),
    );
}

/** Projek untuk halaman awal: yang dicentang "unggulan", maksimal `jumlah`. Kalau kurang, diisi projek berikutnya. */
export async function getProjekBeranda(jumlah = 4, lang: Lang = 'id'): Promise<Projek[]> {
  return (await getProjek(lang)).slice(0, jumlah);
}

export const bulanTahun = (d: Date, lang: Lang = 'id') =>
  new Intl.DateTimeFormat(dateLocale[lang], { month: 'short', year: 'numeric' }).format(d);
