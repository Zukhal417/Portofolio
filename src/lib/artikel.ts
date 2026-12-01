import { getCollection, type CollectionEntry } from 'astro:content';
import { dateLocale, type Lang } from '../i18n/ui';

export type Artikel = CollectionEntry<'artikel'>;

/** Semua artikel yang tayang, terbaru dulu. Draft cuma muncul saat `npm run dev`. */
export async function getArtikel(): Promise<Artikel[]> {
  const semua = await getCollection('artikel', ({ data }) => import.meta.env.DEV || !data.draft);
  return semua.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Perkiraan menit baca (±200 kata/menit). */
export function menitBaca(artikel: Artikel): number {
  const kata = (artikel.body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(kata / 200));
}

export const tanggal = (d: Date, lang: Lang = 'id') =>
  new Intl.DateTimeFormat(dateLocale[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(d);
