import React from 'react';
import { ArrowUp, Heart, Linkedin, Github, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#0c0f17] py-12 text-slate-600 dark:text-slate-400">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Dedication */}
          <div className="text-center md:text-left">
            <a
              href="#beranda"
              className="text-lg font-bold tracking-tight text-slate-900 dark:text-white"
            >
              Azzahra <span className="text-rose-500 font-extrabold">.</span>
            </a>
            <p className="text-xs text-slate-500 dark:text-neutral-500 mt-1">
              Web Developer & IT Administrator · Tangerang, Indonesia
            </p>
          </div>

          {/* Quick Section Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
            <a href="#beranda" className="hover:text-rose-700 dark:hover:text-rose-300 transition-colors">
              Beranda
            </a>
            <a href="#tentang" className="hover:text-rose-700 dark:hover:text-rose-300 transition-colors">
              Tentang
            </a>
            <a href="#pengalaman" className="hover:text-rose-700 dark:hover:text-rose-300 transition-colors">
              Pengalaman
            </a>
            <a href="#proyek" className="hover:text-rose-700 dark:hover:text-rose-300 transition-colors">
              Proyek
            </a>
            <a href="#kontak" className="hover:text-rose-700 dark:hover:text-rose-300 transition-colors">
              Kontak
            </a>
          </div>

          {/* Back to top & Socials */}
          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-rose-700 dark:hover:text-rose-300 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-400 hover:text-rose-700 dark:hover:text-rose-300 hover:bg-slate-100 dark:hover:bg-neutral-900 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              className="p-2 rounded-lg text-neutral-500 hover:text-rose-700 dark:hover:text-rose-300 hover:bg-slate-100 dark:hover:bg-neutral-900 border border-slate-200 dark:border-neutral-800 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <p>© {new Date().getFullYear()} Azzahra (Zara). Seluruh hak cipta dilindungi.</p>
          <p className="flex items-center gap-1">
            <span>Dibangun dengan React, TypeScript, dan Tailwind CSS.</span>
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 inline-block" />
          </p>
        </div>
      </div>
    </footer>
  );
};

