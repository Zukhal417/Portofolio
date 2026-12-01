import { getCollection, type CollectionEntry } from 'astro:content';

export type Projek = CollectionEntry<'projek'>;

/** Semua projek yang tayang: unggulan dulu, lalu urutan, lalu terbaru. Draft cuma muncul saat dev. */
export async function getProjek(): Promise<Projek[]> {
  const semua = await getCollection('projek', ({ data }) => import.meta.env.DEV || !data.draft);
  return semua.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      a.data.order - b.data.order ||
      b.data.date.getTime() - a.data.date.getTime(),
  );
}

/** Projek untuk halaman awal: yang dicentang "unggulan", maksimal `jumlah`. Kalau kurang, diisi projek terbaru. */
export async function getProjekBeranda(jumlah = 4): Promise<Projek[]> {
  return (await getProjek()).slice(0, jumlah);
}

const fmt = new Intl.DateTimeFormat('id-ID', { month: 'short', year: 'numeric' });
export const bulanTahun = (d: Date) => fmt.format(d);
