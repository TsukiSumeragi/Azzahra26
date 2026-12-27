import React, { useState } from 'react';
import {
  ShieldCheck,
  Code,
  Globe2,
  Award,
  CheckCircle2,
  Terminal
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { courseworkLearningHub, smkYarsiMedika } from '../assets/images';
import { RevealOnScroll } from './common/RevealOnScroll';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'narrative' | 'education' | 'certs'>('education');

  return (
    <section id="tentang" className="relative border-y border-slate-200/80 bg-white py-20 dark:border-neutral-800 dark:bg-[#0c0f17] md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        <RevealOnScroll direction="up">
          {/* Section Header */}
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
              01. Mengenal Profil & Pendidikan
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Tentang Saya
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-neutral-300 sm:text-base">
              Perjalanan eksplorasi teknologi yang memadukan kedisiplinan analitis dari Farmasi Klinis, perancangan web modern, keandalan administrasi sistem IT, hingga pengujian keamanan siber.
            </p>
          </div>
        </RevealOnScroll>

        {/* Tab Navigation Controls */}
        <div className="mb-10 flex w-full flex-wrap gap-x-6 gap-y-2 border-b border-slate-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={() => setActiveTab('education')}
            className={`-mb-px border-b-2 px-1 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'education'
                ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            Latar Belakang Pendidikan & Foto
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('narrative')}
            className={`-mb-px border-b-2 px-1 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'narrative'
                ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            Evolusi & Eksplorasi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('certs')}
            className={`-mb-px border-b-2 px-1 py-3 text-sm font-medium transition-colors whitespace-nowrap ${
              activeTab === 'certs'
                ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            Sertifikasi & Bahasa
          </button>
        </div>

        {/* Tab 1: Education */}
        {activeTab === 'education' && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            {/* Card 1: Universitas Insan Pembangunan Indonesia */}
            <div className="flex min-w-0 flex-col justify-between">
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-neutral-800">
                  <img
                    src={courseworkLearningHub}
                    alt="Universitas Insan Pembangunan Indonesia"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute left-3 top-3 rounded-md bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-rose-200 backdrop-blur-xs">
                    Pendidikan Tinggi (Semester 5)
                  </div>
                </div>

                <div className="mt-4 text-xs text-slate-500 dark:text-neutral-400">
                  September 2024 - Agustus 2028 (Aktif)
                </div>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                  Universitas Insan Pembangunan Indonesia
                </h3>
                <p className="mt-1 text-sm font-medium text-rose-700 dark:text-rose-300">
                  Bachelor of Technology - BTech, Software Engineering
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-neutral-300">
                  Fokus perkuliahan pada Rekayasa Perangkat Lunak, Struktur Data & Algoritma, Basis Data Relasional, Kecerdasan Buatan, Verifikasi & Validasi Perangkat Lunak (VVPL), Arsitektur Enterprise, dan Praktikum Coding.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[11px] text-slate-500 dark:border-neutral-800 dark:text-neutral-400">
                <span>Lokasi: Tangerang, Banten</span>
                <span className="font-medium text-rose-700 dark:text-rose-300">Kelas Sore / Malam</span>
              </div>
            </div>

            {/* Card 2: SMKS Yarsi Medika */}
            <div className="flex min-w-0 flex-col justify-between">
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-neutral-800">
                  <img
                    src={smkYarsiMedika}
                    alt="SMKS Yarsi Medika"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute left-3 top-3 rounded-md bg-slate-950/75 px-2.5 py-1 text-[11px] font-semibold text-rose-200 backdrop-blur-xs">
                    Fondasi Kejuruan (2021 - 2024)
                  </div>
                </div>

                <div className="mt-4 text-xs text-slate-500 dark:text-neutral-400">
                  2021 - 2024 (Lulus)
                </div>
                <h3 className="mt-1 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
                  SMKS Yarsi Medika
                </h3>
                <p className="mt-1 text-sm font-medium text-rose-700 dark:text-rose-300">
                  Farmasi Klinis (Clinical Pharmacy)
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-neutral-300">
                  Pendidikan di Farmasi Klinis membentuk fondasi etos kerja yang teliti, presisi tinggi dalam penanganan data, kepatuhan SOP ketat, serta akurasi tanpa kompromi yang kini memperkaya ketajaman analisis dalam debugging dan administrasi IT.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 text-[11px] text-slate-500 dark:border-neutral-800 dark:text-neutral-400">
                <span>Lokasi: Tangerang, Banten</span>
                <span className="font-medium text-rose-700 dark:text-rose-300">Lulus 2024 ? Farmasi Klinis</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Narrative & Exploration */}
        {activeTab === 'narrative' && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="space-y-5 text-sm leading-7 text-slate-600 dark:text-neutral-300 sm:text-base lg:col-span-7">
              <p>
                Saya adalah mahasiswi semester 5 program studi <strong className="font-semibold text-slate-900 dark:text-white">Software Engineering</strong> di Universitas Insan Pembangunan Indonesia. Berawal dari latar belakang pendidikan Farmasi Klinis yang menanamkan ketelitian mendalam terhadap prosedur, dosis, dan keakuratan data tanpa kompromi, saya mentransformasikan dedikasi tersebut ke dunia rekayasa perangkat lunak.
              </p>
              <p>
                Di bidang <strong className="font-medium text-rose-700 dark:text-rose-300">Web Development</strong>, saya telah berkontribusi aktif dalam membangun dan merawat aplikasi berbasis <span className="font-medium text-slate-900 dark:text-white">React, Laravel (PHP), HTML, CSS, JavaScript, dan Bootstrap</span>. Mulai dari mengelola 20+ website korporat di PT Frantinco Indah Makmur hingga memimpin sistem digital organisasi di Suara Kita.
              </p>
              <p>
                Eksplorasi saya meluas ke bidang <strong className="font-medium text-rose-700 dark:text-rose-300">Cyber Security</strong> melalui program intensif Wo-Men In Tech Security. Saya mendalami operasi Security Operations Center (SOC), Cyber Threat Intelligence (CTI), pengujian penetrasi aplikasi web dengan <span className="font-medium text-slate-900 dark:text-white">Burp Suite</span>, serta pengerasan keamanan jaringan menggunakan <span className="font-medium text-slate-900 dark:text-white">Cisco Packet Tracer</span>.
              </p>
            </div>

            {/* Right Cards: Pillars of Value */}
            <div className="grid grid-cols-1 gap-6 lg:col-span-5">
              <div className="border-t border-slate-200 pt-5 first:border-t-0 first:pt-0 dark:border-neutral-800">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-rose-600 dark:text-rose-400">
                    <Code className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Clean & Scalable Code</h3>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">React · Laravel · PHP · REST API</p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-neutral-300">
                  Merancang komponen frontend yang modular dan integrasi backend yang terstruktur dengan efisiensi tinggi.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-5 first:border-t-0 first:pt-0 dark:border-neutral-800">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-rose-600 dark:text-rose-400">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Infrastruktur & Server</h3>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">Centralized Server · DNS · GTM</p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-neutral-300">
                  Pemeliharaan puluhan domain, konfigurasi routing domain, optimasi Google Ads conversion tracking.
                </p>
              </div>

              <div className="border-t border-slate-200 pt-5 first:border-t-0 first:pt-0 dark:border-neutral-800">
                <div className="flex items-center gap-3 mb-2">
                  <div className="text-rose-600 dark:text-rose-400">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Security-First Mindset</h3>
                    <p className="text-xs text-slate-500 dark:text-neutral-400">SOC Ops · Burp Suite · Packet Tracer</p>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-neutral-300">
                  Identifikasi kerentanan web sejak tahap perancangan serta pemahaman alur deteksi ancaman cyber.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Certifications & Languages */}
        {activeTab === 'certs' && (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Certifications column */}
            <div className="space-y-5 lg:col-span-8">
              <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
                <Award className="w-4 h-4 text-pink-500" />
                <span>Sertifikasi & Pelatihan Resmi</span>
              </h3>
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.name}
                    className="min-w-0 border-t border-slate-200 pt-4 dark:border-neutral-800"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-neutral-400">
                      <span>{cert.issuer}</span>
                      <span className="font-semibold text-rose-700 dark:text-rose-300">{cert.year}</span>
                    </div>
                    <h4 className="mt-1 text-sm font-semibold leading-6 text-slate-900 dark:text-white">
                      {cert.name}
                    </h4>
                    <p className="mt-1 text-[12px] leading-6 text-slate-600 dark:text-neutral-300">
                      {cert.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages column */}
            <div className="min-w-0 lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8 dark:lg:border-neutral-800">
              <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-white">
                <Globe2 className="w-4 h-4 text-pink-500" />
                <span>Kemahiran Bahasa</span>
              </h3>
              <div className="mt-5 space-y-5 text-sm">
                <div className="pb-4 border-b border-slate-200 dark:border-neutral-800">
                  <div className="mb-2 flex items-center justify-between gap-3 font-medium text-slate-700 dark:text-neutral-200">
                    <span>Bahasa Indonesia</span>
                    <span className="text-rose-700 dark:text-rose-300">Native / Bilingual</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-neutral-800">
                    <div className="h-full rounded-full bg-rose-500 w-full rounded-full" />
                  </div>
                </div>

                <div className="pb-4 border-b border-slate-200 dark:border-neutral-800">
                  <div className="mb-2 flex items-center justify-between gap-3 font-medium text-slate-700 dark:text-neutral-200">
                    <span>Bahasa Jepang</span>
                    <span className="text-rose-700 dark:text-rose-300">Elementary (JLPT N5)</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-neutral-800">
                    <div className="h-full rounded-full bg-rose-500 w-2/5 rounded-full" />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between gap-3 font-medium text-slate-700 dark:text-neutral-200">
                    <span>Bahasa Inggris</span>
                    <span className="text-rose-700 dark:text-rose-300">Elementary</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-neutral-800">
                    <div className="h-full rounded-full bg-rose-500 w-1/2 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
