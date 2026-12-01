// Teks tampilan (menu, tombol, judul bagian) dalam dua bahasa.
// Bahasa Indonesia = default di root (/), bahasa Inggris di /en/.

export type Lang = 'id' | 'en';
export const LANGS: Lang[] = ['id', 'en'];

export const ui = {
  id: {
    'nav.home': 'Beranda',
    'nav.search': 'Cari',
    'nav.project': 'Projek',
    'nav.article': 'Artikel',
    'nav.about': 'Tentang',
    'nav.contact': 'Konsultasi',
    'nav.menu': 'Buka menu',
    'search.placeholder': 'Cari artikel atau projek',
    'skills': 'Keahlian',
    'footer.contact': 'Kontak',
    'skip': 'Langsung ke konten',
    'tabs.label': 'Saring postingan',
    'tab.all': 'All',
    'tab.articles': 'Articles',
    'tab.work': 'Work',
    'tab.about': 'About',
    'about.title': 'Tentang Saya',
    'project.all': 'Lihat semua projek',
    'project.view': 'Lihat projek',
    'project.back': 'Semua projek',
    'project.more': 'Projek lainnya',
    'project.seeAll': 'Lihat semua',
    'project.open': 'Buka projek',
    'project.role': 'Peran',
    'project.start': 'Mulai',
    'project.tools': 'Tools & bidang',
    'project.cta': 'Mau dibikinin yang kayak gini?',
    'project.cover': 'Sampul',
    'project.screen': 'Tampilan',
    'project.filter': 'Saring projek',
    'project.filterAll': 'Semua',
    'project.empty': 'Projek lagi disiapkan. Mampir lagi nanti, ya.',
    'project.draft': 'DRAFT · halaman ini gak tayang di situs live',
    'project.study': 'Studi kasus',
    'project.zoomHint': 'Klik gambar buat lihat lebih besar',
    'lb.close': 'Tutup',
    'lb.prev': 'Sebelumnya',
    'lb.next': 'Berikutnya',
    'lb.zoom': 'Perbesar / perkecil',
    'projects.title': 'Projek',
    'projects.intro': 'Desain, SEO, dan frontend yang udah aku kerjakan.',
    'projects.desc': 'Kumpulan projek UI, SEO, dan frontend yang dikerjakan Asa Zukhal.',
    'article.all': 'Lihat semua artikel',
    'article.read': 'Baca artikel',
    'article.minutes': 'menit baca',
    'article.empty': 'Artikel pertama lagi ditulis. Mampir lagi nanti, ya.',
    'article.title': 'Artikel',
    'article.langNote': '',
    'photo': 'Foto',
    'pinned': 'Disematkan',
    'sec.about': 'Tentang',
    'sec.projects': 'Projek',
    'sec.articles': 'Artikel',
    'sec.experience': 'Pengalaman',
    'sec.education': 'Pendidikan',
    'showAll': 'Lihat semua',
    'showAll.projects': 'Lihat semua projek',
    'showAll.articles': 'Lihat semua artikel',
    'showAll.experience': 'Lihat semua pengalaman',
    'showAll.about': 'Selengkapnya',
    'on': 'di',
  },
  en: {
    'nav.home': 'Home',
    'nav.search': 'Search',
    'nav.project': 'Projects',
    'nav.article': 'Articles',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.menu': 'Open menu',
    'search.placeholder': 'Search the site',
    'skills': 'Skills',
    'footer.contact': 'Contact',
    'skip': 'Skip to content',
    'tabs.label': 'Filter posts',
    'tab.all': 'All',
    'tab.articles': 'Articles',
    'tab.work': 'Work',
    'tab.about': 'About',
    'about.title': 'About Me',
    'project.all': 'See all projects',
    'project.view': 'View project',
    'project.back': 'All projects',
    'project.more': 'More projects',
    'project.seeAll': 'See all',
    'project.open': 'Open project',
    'project.role': 'Role',
    'project.start': 'Started',
    'project.tools': 'Tools & fields',
    'project.cta': 'Want something like this?',
    'project.cover': 'Cover',
    'project.screen': 'Screen',
    'project.filter': 'Filter projects',
    'project.filterAll': 'All',
    'project.empty': 'Projects are on the way. Check back soon.',
    'project.draft': 'DRAFT · this page is not published on the live site',
    'project.study': 'Case study',
    'project.zoomHint': 'Click an image to see it larger',
    'lb.close': 'Close',
    'lb.prev': 'Previous',
    'lb.next': 'Next',
    'lb.zoom': 'Zoom in / out',
    'projects.title': 'Projects',
    'projects.intro': 'Design, SEO, and frontend work I have done.',
    'projects.desc': 'UI, SEO, and frontend projects by Asa Zukhal.',
    'article.all': 'See all articles',
    'article.read': 'Read article',
    'article.minutes': 'min read',
    'article.empty': 'The first article is being written. Check back soon.',
    'article.title': 'Articles',
    'article.langNote': 'In Indonesian',
    'photo': 'Photo of',
    'pinned': 'Pinned',
    'sec.about': 'About',
    'sec.projects': 'Projects',
    'sec.articles': 'Articles',
    'sec.experience': 'Experience',
    'sec.education': 'Education',
    'showAll': 'Show all',
    'showAll.projects': 'Show all projects',
    'showAll.articles': 'Show all articles',
    'showAll.experience': 'Show all experiences',
    'showAll.about': 'Read more',
    'on': 'on',
  },
} as const;

export type UiKey = keyof (typeof ui)['id'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key] ?? ui.id[key];
}

/** Path untuk bahasa tertentu: '/project/' → '/en/project/' kalau lang = en. */
export function localePath(lang: Lang, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === 'en' ? `/en${clean === '/' ? '/' : clean}` : clean;
}

/** Kebalikan localePath: '/en/project/x/' → '/project/x/'. */
export function basePath(pathname: string): string {
  return pathname.replace(/^\/en(?=\/|$)/, '') || '/';
}

export const htmlLang: Record<Lang, string> = { id: 'id', en: 'en' };
export const ogLocale: Record<Lang, string> = { id: 'id_ID', en: 'en_US' };
export const dateLocale: Record<Lang, string> = { id: 'id-ID', en: 'en-US' };
