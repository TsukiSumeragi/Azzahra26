# AGENTS.md — Aturan Kerja Repo Portofolio Zara

## Tech Stack (Aktual)
- React 19 + TypeScript (`.tsx/.ts`)
- Vite 8 (`@vitejs/plugin-react`), build static (`npm run build`)
- Tailwind CSS v4 (`@tailwindcss/vite`) + `src/index.css`
- Icons: `lucide-react`; animasi: `motion` + CSS
- Font: Plus Jakarta Sans / Space Grotesk (Google Fonts)

## Struktur Utama
- `index.html` — entry HTML, metadata SEO/OG.
- `src/main.tsx` — entry React; `src/App.tsx` — komposisi single-page.
- `src/components/` — section UI (`Hero`, `About`, `ExperienceSkills`, `Projects`, `Contact`, dll.) + `common/`, `pages/`.
- `src/data/portfolioData.ts` — sumber konten utama (profil, pengalaman, proyek, skill, jadwal).
- `src/assets/images.ts` + `src/assets/images/` — import/export aset gambar (wajib via modul Vite).
- `src/context/ThemeContext.tsx`, `src/hooks/` — theme & utilitas UI.

## Aturan Ketat
- **Jangan merusak logic/fungsi utama.** Jangan hapus fitur yang sudah jalan.
- **Jangan tambah dependency baru** kecuali benar-benar diperlukan (cek `package.json` dulu).
- **Jangan hapus/rename/memutus aset** di `src/assets/images/` atau import/export di `src/assets/images.ts`.
- Edit konten di `src/data/portfolioData.ts` dulu; jaga bahasa Indonesia profesional (istilah teknis Inggris boleh).
- Styling pakai Tailwind utility; pertahankan aksen rose/pink dan dukungan dark/light (`dark:`).
- Jaga responsif (mobile/desktop), tidak overflow (`min-w-0`, `truncate`, `break-words`, `flex-wrap`), dan aksesibilitas dasar (`aria-label`, focus-visible).
- Jangan commit kecuali diminta.

## Perintah
- Dev: `npm run dev`
- Lint/typecheck: `npm run lint` (`tsc --noEmit`)
- Build: `npm run build`
- Preview: `npm run preview`
