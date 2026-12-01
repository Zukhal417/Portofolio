import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getArtikel } from '../lib/artikel';
import profil from '../data/profil.json';

export async function GET(context: APIContext) {
  const artikel = (await getArtikel()).filter((a) => !a.data.draft);
  return rss({
    title: `Artikel ${profil.nama}`,
    description: 'Catatan soal SEO, UI/UX, dan frontend.',
    site: context.site!,
    items: artikel.map((a) => ({
      title: a.data.title,
      description: a.data.description,
      pubDate: a.data.date,
      link: `/article/${a.id}/`,
      categories: a.data.tags,
    })),
    customData: '<language>id-id</language>',
  });
}
