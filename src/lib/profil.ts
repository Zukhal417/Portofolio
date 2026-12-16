import profilId from '../data/profil.json';
import profilEn from '../data/profil.en.json';
import type { Lang } from '../i18n/ui';

/** Data profil dalam bahasa yang diminta. Kolom yang gak diterjemahin (nama, link, keahlian) diambil dari versi Indonesia. */
export function getProfil(lang: Lang = 'id') {
  if (lang === 'id') return profilId;
  return { ...profilId, ...profilEn, cta: { ...profilId.cta, ...profilEn.cta }, kerja: { ...profilId.kerja, ...profilEn.kerja } };
}

export type Profil = ReturnType<typeof getProfil>;
