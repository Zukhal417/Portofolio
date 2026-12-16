import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Artikel ditulis lewat Pages CMS (atau manual) sebagai file .md di src/content/artikel/
const artikel = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artikel' }),
  schema: z.object({
    title: z.string(),
    /** judul pendek khusus tab browser & Google (maks ±55 karakter); kosong = pakai title */
    seoTitle: z.string().optional(),
    description: z.string().default(''),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    /** kategori buat filter di beranda: seo, aplikasi, design (boleh lebih dari satu) */
    kategori: z.array(z.enum(['seo', 'aplikasi', 'design'])).default([]),
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

// Satu file .md per projek di src/content/projek/. Isi file = cerita/studi kasus (opsional).
const projek = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projek' }),
  schema: z.object({
    title: z.string(),
    description: z.string().default(''),
    date: z.coerce.date(),
    /** peran kamu di projek ini, mis. "UI Design & Frontend" */
    role: z.string().default(''),
    /** teknologi / jenis pekerjaan, tampil sebagai chip */
    tags: z.array(z.string()).default([]),
    /** kategori buat filter di beranda: seo, aplikasi, design (boleh lebih dari satu) */
    kategori: z.array(z.enum(['seo', 'aplikasi', 'design'])).default([]),
    /** screenshot utama, path dari folder public, mis. /images/projek/repeat.png */
    cover: z.string().optional(),
    /** gambar tambahan, tampil besar berurutan di halaman projek (ala Behance) */
    gallery: z.array(z.string()).default([]),
    /** modul studi kasus (gambar panjang 1400px), ditumpuk rapat ala Behance; kalau diisi, menggantikan sampul + galeri di halaman projek */
    caseStudy: z.array(z.string()).default([]),
    /** link ke situs/aplikasi kalau boleh dibuka publik */
    url: z.string().optional(),
    /** tampilkan di halaman awal */
    featured: z.boolean().default(false),
    /** urutan di halaman awal, angka kecil tampil duluan */
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

// Terjemahan Inggris projek: nama file HARUS sama dengan file di src/content/projek/.
// Cuma isi teks yang beda bahasa; tanggal, gambar, tag, dll tetap dari versi Indonesia.
const projekEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projek-en' }),
  schema: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    role: z.string().optional(),
  }),
});

export const collections = { artikel, projek, projekEn };
