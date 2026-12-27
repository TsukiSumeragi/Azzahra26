# PRD — Portofolio Zara (Azzahra)

## 1. Ringkasan Produk
Portofolio web personal untuk **Azzahra (Zara)** yang memposisikan profil sebagai **Software Engineering Student, Web Developer, dan IT Administrator**. Situs ini berfungsi sebagai landing page profesional untuk recruiter IT yang ingin menilai kompetensi teknis, pengalaman kerja, proyek, dan ketersediaan kandidat secara cepat.

## 2. Tujuan Produk
- Menampilkan value proposition Zara dalam 1 halaman yang mudah dipindai recruiter.
- Membuktikan kredibilitas melalui pengalaman nyata, proyek, sertifikasi, dan dokumentasi coursework.
- Mempermudah recruiter menghubungi Zara (WhatsApp/email/LinkedIn/GitHub) dan melihat CV.
- Menyediakan pengalaman baca nyaman di desktop & mobile dengan **dark/light mode** dan aksen warna **pink/rose**.

## 3. Target Pengguna
### Primary
- **Recruiter / HR IT** (internship/junior role: Web Developer, Software Engineer, IT Admin/Support).
- **Hiring manager teknis** yang butuh ringkasan cepat skill, stack, dan bukti proyek.

### Secondary
- Klien/organisasi yang mencari kolaborator web/IT.
- Rekan profesional untuk networking.

## 4. Positioning & Pesan Utama
- Headline: mahasiswa Software Engineering semester 5 dengan pengalaman industri nyata (IT Admin + Web Dev + Security exposure).
- Differentiator: kombinasi **web development (React/Laravel/PHP)**, **IT administration (server/DNS/tracking)**, dan **defensive security awareness (SOC/Burp/OWASP)**.
- Tone: profesional, rapi, percaya diri, mudah dipindai.

## 5. Ruang Lingkup Fitur (Blueprint)

### 5.1 Navigasi & Struktur Halaman (Single Page)
- **Top navbar** sticky (desktop): brand, live status pill, menu section, toggle tema, tombol CV, tombol Hubungi.
- **Bottom mobile app-style nav** untuk akses cepat section di layar kecil.
- **Scroll progress bar** di bagian atas.
- **Side scroll tracker** (desktop) untuk navigasi section.
- Section utama: `Beranda`, `Tentang`, `Pengalaman`, `Proyek`, `Jadwal/Aktivitas`, `Kontak`, `Footer`.

### 5.2 Hero / Beranda
- Sapaan personal, headline peran, ringkasan singkat value.
- CTA utama: lihat proyek/kontak/CV (sesuai komponen).
- Statistik kunci (jumlah website dikelola, pengalaman, security challenges, komitmen kualitas).
- Avatar/foto hero dari aset lokal (import Vite).

### 5.3 Marquee Keahlian
- Infinite marquee berisi highlight stack/skill/domain untuk memberi kesan dinamis dan cepat dipindai.

### 5.4 Tentang Saya
- Narasi profil, latar pendidikan (Universitas Insan Pembangunan Indonesia - S1 Software Engineering; SMKS Yarsi Medika - Farmasi Klinis).
- Penekanan transisi skill: ketelitian farmasi -> kualitas engineering/IT.
- Slot foto/profil pendukung dari aset lokal.

### 5.5 Pengalaman & Skills
- Timeline/card pengalaman kerja/magang/organisasi dengan periode, lokasi, kategori, highlight, dan bullet tanggung jawab.
- Lampiran pendukung pengalaman (sertifikat/surat/laporan) via modal/attachment viewer.
- Kelompok skill: Web Development, IT Administration & Infrastructure, Cyber Security, Manajemen & Bahasa.
- Sertifikasi relevan ditampilkan sebagai trust signal.

### 5.6 Proyek
- Galeri proyek berbasis data (`portfolioData.ts`) dengan kategori: web, it-system, security.
- Tiap proyek memuat: role, kontribusi, periode, problem solved, arsitektur/pendekatan, fitur, metrics, tags, link live/github.
- **Project modal/detail view** untuk membaca studi kasus tanpa meninggalkan halaman.
- Kredensial demo (jika ada) ditampilkan secara informatif untuk evaluator.

### 5.7 Dokumentasi Coursework / Learning
- Section/page pendukung untuk dokumentasi mata kuliah semester 5 (AI, VVPL, Arsitek Enterprise, Kapita Selekta, PKPL, Etika Profesi RPL, M.Program, PPPL).
- Menampilkan topik, project title, deskripsi, tech stack, dan tipe demo.

### 5.8 Status Aktivitas & Jadwal
- **Live status Zara** (berdasarkan waktu WIB/Asia-Jakarta): kerja, kuliah, online/free, istirahat.
- Menampilkan jam kerja PT Arai Rubber Seal dan jadwal kuliah semester 5.
- Tujuan: memberi ekspektasi respon yang jelas ke recruiter.

### 5.9 Kontak & Konversi
- Kanal kontak: WhatsApp, email, LinkedIn, GitHub.
- CTA jelas untuk rekrut/diskusi peluang.
- Copy singkat yang memudahkan recruiter mengambil tindakan.

### 5.10 Resume/CV Modal
- Akses cepat melihat/ringkasan CV dari navbar/hero tanpa pindah konteks.

### 5.11 Tema (Dark/Light) dengan Aksen Pink
- Toggle dark/light mode tersedia di navbar.
- Preferensi tema disimpan di `localStorage` (`zara_portfolio_theme`); fallback ke `prefers-color-scheme`.
- Aksen visual utama: **pink/rose** (Tailwind rose/pink) untuk CTA, highlight, progress, active state, hover, dan badge.
- Dark mode mempertahankan kontras baca tinggi (background gelap `#0c0f17`/neutral, teks terang).

## 6. Konten & Data yang Harus Akurat
- Data personal, kontak, dan tautan sosial dari `src/data/portfolioData.ts`.
- Pengalaman, proyek, skill, jadwal kuliah, coursework, sertifikasi dikelola terpusat di data file.
- Aset gambar di-import lewat `src/assets/images.ts` (Vite asset pipeline); jangan diputus.

## 7. Kebutuhan Non-Fungsional
- **Responsif**: mobile-first, nyaman di Android/iOS/desktop.
- **Performa**: animasi ringan (marquee/reveal), scroll handler efisien (passive + rAF pada scroll spy).
- **Aksesibilitas dasar**: kontras cukup, tombol memiliki label/aria-label, fokus terlihat.
- **SEO dasar**: metadata, OG/Twitter card, canonical, JSON-LD Person/ProfilePage di `index.html`.
- **Maintainability**: konten dipisah ke data layer; komponen presentasional modular.

## 8. Indikator Sukses (Sederhana)
- Recruiter dapat menemukan: peran, stack, pengalaman, proyek, dan kontak dalam < 30 detik.
- CTA kontak/CV mudah ditemukan di atas fold.
- Tidak ada aset gambar rusak/import hilang.
- Build/lint/typecheck lulus.

## 9. Di Luar Ruang Lingkup (Saat Ini)
- Backend/CMS dinamis untuk edit konten.
- Auth/user account.
- Form submission backend kompleks (kecuali link kontak langsung).
- Tracking analytics lanjutan selain metadata/tag yang sudah disiapkan.

## 10. Catatan Implementasi
- Stack aktual: React 19 + Vite 8 + TypeScript + Tailwind CSS v4 + Motion + Lucide React.
- Deploy target umum: static build Vite (kompatibel Vercel).
- Bahasa konten utama: Indonesia (dengan istilah teknis Inggris seperlunya).
