import React, { useEffect, useState } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckCircle2,
  Calendar,
  Tag,
  Layers,
  Check,
  Copy,
  UserCheck,
  Key,
  ShieldAlert,
  Cpu,
  Sparkles
} from 'lucide-react';
import { Project } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-[#121620] text-left"
      >
        {/* Sticky Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup Detail Proyek"
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/85 dark:bg-neutral-800/85 backdrop-blur-md text-slate-600 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-200/80 dark:border-neutral-700 shadow-none transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image Thumbnail */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-neutral-800 rounded-t-2xl">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
          <div className="absolute bottom-4 left-6 right-6 text-white">
            <div className="flex items-center gap-2 text-xs font-semibold text-rose-300 mb-1">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.period}</span>
            </div>
            <h2 id="modal-title" className="text-xl font-bold tracking-tight sm:text-2xl text-white">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Metadata & Key Metrics Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-slate-50 p-3 dark:bg-neutral-900/50 border border-slate-200/80 dark:border-neutral-800 text-xs">
            <div>
              <span className="text-slate-400">Posisi: </span>
              <span className="font-bold text-slate-900 dark:text-white">{project.role}</span>
            </div>
            {project.metrics && (
              <div className="font-semibold text-rose-600 dark:text-rose-400">
                ★ {project.metrics}
              </div>
            )}
          </div>

          {/* HR Rubric 4: Spesifik Kontribusi Peran */}
          <div className="rounded-lg border border-rose-200/70 bg-rose-50/50 p-4 dark:border-rose-900/40 dark:bg-rose-950/20">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 flex items-center gap-1.5 mb-1.5">
              <UserCheck className="w-4 h-4 text-rose-500" />
              <span>Transparansi Kontribusi Peran (Role Contribution)</span>
            </h3>
            <p className="text-sm leading-7 text-slate-800 dark:text-neutral-200">
              {project.roleContribution}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
              <h3 className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-700 dark:text-amber-400">
                <ShieldAlert className="h-4 w-4 text-amber-500" />
                <span>Masalah</span>
              </h3>
              <p className="text-sm leading-6 text-slate-700 dark:text-neutral-300">
                {project.problemSolved}
              </p>
            </div>

            <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
              <h3 className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-400">
                <Cpu className="h-4 w-4 text-emerald-500" />
                <span>Pendekatan Teknis</span>
              </h3>
              <p className="text-sm leading-6 text-slate-700 dark:text-neutral-300">
                {project.architectureApproach}
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-neutral-400">
              Ringkasan Studi Kasus
            </h3>
            <p className="text-sm leading-7 text-slate-600 dark:text-neutral-300">
              {project.longDescription}
            </p>
          </div>

          {/* HR Rubric 3: Kemudahan Uji Coba bagi Recruiter (Akun Demo) */}
          {project.demoCredentials && (
            <div className="rounded-lg border border-slate-800 bg-slate-900 p-4 text-white dark:border-neutral-700 dark:bg-neutral-950">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Akses Cepat Penguji / HR (Akun Demo)
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">
                  Tanpa perlu daftar akun baru
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-800/80 p-2 dark:bg-neutral-800/80">
                  <span className="min-w-0 truncate text-slate-300">Email: {project.demoCredentials.email}</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(project.demoCredentials!.email, 'email')}
                    className="p-1 rounded text-slate-400 hover:text-white transition-colors"
                    title="Salin Email"
                  >
                    {copiedField === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-700 bg-slate-800/80 p-2 dark:bg-neutral-800/80">
                  <span className="min-w-0 truncate text-slate-300">Pass: {project.demoCredentials.password}</span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(project.demoCredentials!.password, 'pass')}
                    className="p-1 rounded text-slate-400 hover:text-white transition-colors"
                    title="Salin Password"
                  >
                    {copiedField === 'pass' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {project.demoCredentials.notes && (
                <p className="mt-2 text-[11px] text-slate-400 font-sans">
                  💡 {project.demoCredentials.notes}
                </p>
              )}
            </div>
          )}

          {/* Key Features */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500 mb-3">
              Fitur & Fungsionalitas Inti
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs leading-6 text-slate-700 dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-300"
                >
                  <CheckCircle2 className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-neutral-500 mb-2">
              Tech Stack & Tools
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-rose-100 bg-rose-50 px-2.5 py-1 text-[11px] font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action buttons (Live Demo & GitHub Repo) */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
                >
                  <Github className="w-4 h-4" />
                  <span>Repositori & README.md</span>
                </a>
              )}
            </div>

            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500"
              >
                <span>Buka Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};



