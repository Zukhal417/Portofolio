---
title: VidOps
description: Workspace video pendek dalam satu kanvas. Dari brief, storyboard, klip AI, motion, sampai timeline siap di CapCut, tanpa pindah-pindah aplikasi.
date: 2026-12-12
role: Product Design & Fullstack
kategori:
  - aplikasi
  - design
tags:
  - Product Design
  - React
  - AI Workflow
cover: /images/case-study/vidops/01-cover.webp
featured: true
order: 0
caseStudy:
  - /images/case-study/vidops/01-cover.webp
  - /images/case-study/vidops/02-overview.webp
  - /images/case-study/vidops/03-empathize-persona.webp
  - /images/case-study/vidops/04-define-problem.webp
  - /images/case-study/vidops/05-ideate-principles.webp
  - /images/case-study/vidops/06-prototype-canvas.webp
  - /images/case-study/vidops/07-prototype-screens.webp
  - /images/case-study/vidops/08-outcome-thanks.webp
---

Bikin satu video pendek 15 detik dulu butuh 4 sampai 6 aplikasi: satu buat storyboard, satu buat klip AI, satu buat motion, satu buat suara, terus dirakit di CapCut. Filenya berserakan, dan tiap mau bikin video baru semuanya diulang dari nol.

VidOps nyatuin semua langkah itu di satu kanvas. Tiap langkah jadi satu kotak (node) yang disambung pakai kabel. Agent AI yang ngerjain langkah-langkahnya, aku yang ngarahin dan nyetujuin. Desain dan kodenya aku kerjain sendiri.

## Penjelasan gambar

### 1. Sampul
Dua layar utama: import storyboard dari gambar, dan kanvas produksi video "Bored vs boring".

### 2. Ringkasan
Tool internal yang jalan di laptop sendiri, bukan di cloud. Kerjanya empat tahap: Empathize, Define, Ideate, Prototype.

### 3. Persona
Penggunanya aku sendiri, kreator video pendek belajar bahasa Inggris (15–60 detik). Kerjanya sendirian, pakai MacBook Air 2020 Intel.

Yang dimau: semua langkah ada di satu tempat, kelihatan mana yang udah jadi atau gagal, dan format video bisa dipakai ulang. Yang bikin capek: 4–6 aplikasi per video, file di mana-mana, dan durasi sama gaya harus disamain manual.

### 4. Masalah
AI udah bisa bikin tiap bagiannya. Masalahnya, gak ada yang nyambungin bagian-bagian itu. Klip, motion, dan suara gak pas satu sama lain, dan gak ada satu layar buat lihat progresnya.

Pertanyaannya: gimana caranya satu orang bisa bikin video dari brief sampai export di satu tempat, AI ngerjain bagian yang repetitif, tapi gak pernah makai kredit tanpa nanya dulu?

### 5. Aturan desain
Ada empat aturan. Semua jalan di laptop, dan login akun tetap dipegang pengguna. AI yang ngerjain, tapi storyboard harus disetujui dulu sebelum produksi. Langkah yang makan kredit, download, atau hapus file selalu nunggu tombol izin. File asli gak pernah ditimpa, hasil edit selalu jadi file baru.

Karena target utamanya laptop Intel lama, proses berat jalan satu per satu, ada perkiraan waktu, dan bisa dibatalin.

### 6. Kanvas
Tiap node mewakili satu langkah: brief, storyboard, klip AI, motion graphic, subtitle, sampai CapCut dan export. Kabelnya dibedain warna sesuai jenis data (teks, video, audio, timeline), dan cuma bisa nyambung ke jenis yang sama. Jadi gak mungkin salah sambung. Di kanan ada panel agent, termasuk kartu izin sebelum pakai kredit.

### 7. Storyboard dan block
Storyboard bisa dimulai dari gambar sketsa. Panelnya dibaca, diubah jadi scene, dan panel yang kurang jelas ditandai biar dicek dulu. Block-nya dikelompokin per tahap (input, audio, generate, motion, edit, rakit), tinggal diseret ke kanvas kayak page builder. Tiap node punya panel pengaturan sendiri, dengan langkah konfirmasi sebelum generate.

### 8. Hasil
Didesain dan dibangun 6–12 Desember 2026: 24 layar didesain sebelum mulai ngoding, 102 commit di minggu pertama, dan 50 file tes otomatis. Sekarang udah ada 81 project video di dalamnya, dan aku pakai sendiri buat bikin konten belajar bahasa Inggris.
