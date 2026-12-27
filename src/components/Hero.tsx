import React from 'react';
import { ArrowUpRight, Send, MapPin, Linkedin, Github, Mail, ShieldCheck, Server, Code2, Clock, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { RevealOnScroll } from './common/RevealOnScroll';

interface HeroProps {
  onOpenResume: () => void;
  onNavigateToSchedule?: () => void;
  onNavigateToMatkul?: () => void;
  onNavigateToAbout?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenResume,
  onNavigateToSchedule,
  onNavigateToMatkul,
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-14 md:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[320px] w-[560px] -translate-x-1/2 rounded-full bg-gradient-to-br from-rose-200/30 via-rose-100/10 to-transparent blur-3xl dark:from-rose-500/10 dark:via-rose-900/10"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up" delayMs={50}>
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-slate-600 dark:text-neutral-400">
                <span className="inline-flex items-center gap-2 font-medium text-slate-800 dark:text-neutral-200">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Terbuka untuk magang & junior software engineer
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-neutral-700">/</span>
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                  <span className="truncate">Tangerang, Banten</span>
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-neutral-700">/</span>
                <button
                  type="button"
                  onClick={() => scrollToSection('jadwal')}
                  className="inline-flex items-center gap-1.5 font-medium text-rose-700 underline decoration-rose-300 underline-offset-4 transition-colors hover:text-rose-600 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-rose-300 dark:decoration-rose-800 dark:hover:text-rose-200"
                >
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  <span>Lihat status & jadwal</span>
                </button>
              </div>

              <p className="mb-3 text-sm font-medium tracking-wide text-slate-500 dark:text-neutral-400">
                {PERSONAL_INFO.shortGreeting}, saya
              </p>
              <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                Azzahra
                <span className="text-rose-500">.</span>
                <span className="mt-3 block text-[0.58em] font-semibold leading-[1.3] tracking-normal text-slate-700 dark:text-neutral-200 sm:text-[0.52em]">
                  Software Engineering Student, Web Developer, dan IT Administrator.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-[15px] leading-7 text-slate-600 dark:text-neutral-300 sm:text-base">
                Mahasiswi semester 5 di Universitas Insan Pembangunan Indonesia yang membangun web responsif dengan React, Laravel, dan PHP; mengelola infrastruktur server multi-domain; serta menerapkan praktik keamanan siber secara praktis.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('proyek')}
                  className="inline-flex min-w-0 items-center justify-center gap-2 rounded-lg bg-rose-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0c0f17]"
                >
                  <span>Lihat proyek</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('kontak')}
                  className="inline-flex min-w-0 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-rose-300 hover:text-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 dark:border-neutral-700 dark:bg-transparent dark:text-neutral-100 dark:hover:border-rose-700 dark:hover:text-rose-300 dark:focus-visible:ring-offset-[#0c0f17]"
                >
                  <Send className="h-4 w-4 shrink-0 text-rose-500" />
                  <span>Hubungi saya</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-neutral-300 dark:decoration-neutral-700 dark:hover:text-rose-300"
                >
                  <span>Lihat ringkasan CV</span>
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-200/80 pt-6 dark:border-neutral-800">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400 dark:text-neutral-500">
                  Terhubung
                </span>
                <div className="flex items-center gap-1">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md p-2 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-rose-300"
                    aria-label="LinkedIn Azzahra"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md p-2 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-rose-300"
                    aria-label="GitHub Azzahra"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="rounded-md p-2 text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-rose-300"
                    aria-label="Kirim Email"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
                <div className="flex min-w-0 flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-neutral-400">
                  {onNavigateToSchedule && (
                    <button type="button" onClick={onNavigateToSchedule} className="inline-flex items-center gap-1.5 hover:text-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:hover:text-rose-300">
                      <Clock className="h-3.5 w-3.5 text-rose-500" />
                      <span>Jam kerja & kuliah</span>
                    </button>
                  )}
                  {onNavigateToMatkul && (
                    <button type="button" onClick={onNavigateToMatkul} className="inline-flex items-center gap-1.5 hover:text-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:hover:text-rose-300">
                      <BookOpen className="h-3.5 w-3.5 text-rose-500" />
                      <span>Dokumentasi 8 matkul</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5 lg:pt-4">
              <div className="mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
                <figure className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                  <div className="aspect-[4/4.6] overflow-hidden bg-slate-100 dark:bg-neutral-800">
                    <img
                      src={PERSONAL_INFO.avatar}
                      alt="Azzahra - Software Engineering Student & IT Administrator"
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <figcaption className="border-t border-slate-200 px-4 py-4 dark:border-neutral-800">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-rose-600 dark:text-rose-400">
                      Universitas Insan Pembangunan Indonesia
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      BTech Software Engineering
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-neutral-400">2024–2028</p>
                  </figcaption>
                </figure>

                <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200/80 pt-5 text-sm dark:border-neutral-800 sm:grid-cols-3 sm:gap-4">
                  <div className="min-w-0">
                    <div className="mb-2 flex items-center gap-2 text-slate-500 dark:text-neutral-400">
                      <Code2 className="h-4 w-4 shrink-0 text-rose-500" />
                      <span className="text-[11px] font-semibold uppercase tracking-wide">Web</span>
                    </div>
                    <p className="font-medium leading-5 text-slate-800 dark:text-neutral-100">React & Laravel</p>
                  </div>
                  <div className="min-w-0 sm:border-l sm:border-slate-200 sm:pl-4 dark:sm:border-neutral-800">
                    <div className="mb-2 flex items-center gap-2 text-slate-500 dark:text-neutral-400">
                      <Server className="h-4 w-4 shrink-0 text-rose-500" />
                      <span className="text-[11px] font-semibold uppercase tracking-wide">IT Admin</span>
                    </div>
                    <p className="font-medium leading-5 text-slate-800 dark:text-neutral-100">PT. Arai Rubber Seal</p>
                  </div>
                  <div className="min-w-0 sm:border-l sm:border-slate-200 sm:pl-4 dark:sm:border-neutral-800">
                    <div className="mb-2 flex items-center gap-2 text-slate-500 dark:text-neutral-400">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-rose-500" />
                      <span className="text-[11px] font-semibold uppercase tracking-wide">Security</span>
                    </div>
                    <p className="font-medium leading-5 text-slate-800 dark:text-neutral-100">SOC & Burp Suite</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        <RevealOnScroll direction="up" delayMs={150}>
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-slate-200/80 pt-8 dark:border-neutral-800 sm:grid-cols-4">
            {PERSONAL_INFO.keyStats.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-[13px] font-medium text-slate-500 dark:text-neutral-400">{item.label}</dt>
                <dd className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {item.value}
                </dd>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-neutral-500">{item.desc}</p>
              </div>
            ))}
          </dl>
        </RevealOnScroll>
      </div>
    </section>
  );
};
