import React, { useState } from 'react';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, Code, Server, ShieldCheck, Award, ArrowRight, FileText } from 'lucide-react';
import { EXPERIENCES, SKILL_GROUPS, Experience, ExperienceAttachment } from '../data/portfolioData';
import { RevealOnScroll } from './common/RevealOnScroll';
import { AttachmentModal } from './common/AttachmentModal';

interface ExperienceSkillsProps {
  onNavigateToExperiencePage?: () => void;
}

export const ExperienceSkills: React.FC<ExperienceSkillsProps> = ({ onNavigateToExperiencePage }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'it-admin' | 'web-dev' | 'security' | 'leadership' | 'pharmacy'>('all');
  const [expandedId, setExpandedId] = useState<string | null>('arai-rubber');
  const [selectedAttachment, setSelectedAttachment] = useState<{
    attachment: ExperienceAttachment;
    company: string;
  } | null>(null);

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (activeFilter === 'all') return true;
    return exp.badgeType === activeFilter;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="pengalaman" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up">
          {/* Section Header */}
          <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
                02. Rekam Jejak & Kompetensi
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Pengalaman Kerja, Magang & Klinis
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-neutral-300 sm:text-base">
                Pengalaman komprehensif mulai dari IT Administrator industri manufaktur, pengembangan aplikasi web lintas domain, pertahanan siber, hingga kedisiplinan verifikasi resep & rekam medis di Farmasi Klinis.
              </p>
            </div>

            {onNavigateToExperiencePage && (
              <button
                type="button"
                onClick={onNavigateToExperiencePage}
                className="inline-flex items-center gap-1.5 self-start whitespace-nowrap rounded-lg border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-50 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:border-rose-900/60 dark:text-rose-300 dark:hover:bg-rose-950/30 sm:self-auto"
              >
                <span>Buka Halaman Khusus & Unduh File Berkas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </RevealOnScroll>

        {/* Part 1: Interactive Experience Timeline / Cards */}
        <div className="mb-20">
          <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-neutral-800 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-white">
              <Briefcase className="h-5 w-5 text-rose-500" />
              <span>Riwayat Pengalaman ({filteredExperiences.length} Ditampilkan)</span>
            </h3>

            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                  activeFilter === 'all'
                    ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                     : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Semua ({EXPERIENCES.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('it-admin')}
                className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                  activeFilter === 'it-admin'
                    ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                     : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                IT Admin
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('web-dev')}
                className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                  activeFilter === 'web-dev'
                    ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                     : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Web Dev
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('security')}
                className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                  activeFilter === 'security'
                    ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                     : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Cyber Sec
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('pharmacy')}
                className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                  activeFilter === 'pharmacy'
                    ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                     : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Farmasi Klinis (3)
              </button>
              <button
                type="button"
                onClick={() => setActiveFilter('leadership')}
                className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                  activeFilter === 'leadership'
                    ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                     : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                Leadership
              </button>
            </div>
          </div>

          {/* Timeline Cards Container */}
          <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-neutral-800 dark:border-neutral-800">
            {filteredExperiences.map((exp: Experience) => {
              const isExpanded = expandedId === exp.id;
              return (
                <div
                  key={exp.id}
                  className={`transition-colors ${
                    isExpanded
                      ? 'bg-rose-50/30 dark:bg-neutral-900/40'
                      : 'bg-transparent'
                  }`}
                >
                  {/* Card Header (clickable) */}
                  <div
                    onClick={() => toggleExpand(exp.id)}
                    className="flex cursor-pointer flex-col gap-4 px-1 py-5 select-none sm:flex-row sm:items-start sm:justify-between sm:px-2 sm:py-6"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleExpand(exp.id);
                      }
                    }}
                  >
                    <div className="min-w-0 space-y-1.5">
                      {/* Clean metadata (no static pills) */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-rose-700 dark:text-rose-300">
                          {exp.categoryLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>

                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {exp.role}{' '}
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          — {exp.company}
                        </span>
                      </h4>

                      {exp.highlight && (
                        <p className="text-xs text-rose-700 dark:text-rose-300 font-medium">
                          ★ {exp.highlight}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-medium text-rose-700 dark:text-rose-300 hidden sm:inline">
                        {isExpanded ? 'Tutup Detail' : 'Lihat Detail'}
                      </span>
                      <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-pink-600 dark:text-pink-300">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Body */}
                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-200 dark:border-neutral-800">
                      <ul className="space-y-2 mb-4 text-xs sm:text-sm text-slate-600 dark:text-neutral-300 leading-relaxed">
                        {exp.description.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-rose-500 font-bold shrink-0 mt-0.5">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech stack metadata (clean unboxed text with separators) */}
                      <div className="pt-3 border-t border-slate-200 dark:border-neutral-800/80 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                        <span className="font-semibold text-slate-500 dark:text-slate-400">Teknologi & Fokus:</span>
                        {exp.skills.map((s, i) => (
                          <React.Fragment key={s}>
                            <span className="text-slate-800 dark:text-neutral-200 font-medium">{s}</span>
                            {i < exp.skills.length - 1 && <span className="text-slate-400">·</span>}
                          </React.Fragment>
                        ))}
                      </div>

                      {/* Attachments quick preview */}
                      {exp.attachments && exp.attachments.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-neutral-800">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                            Lampiran Dokumen ({exp.attachments.length}):
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {exp.attachments.map((att) => (
                              <button
                                key={att.name}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedAttachment({
                                    attachment: att,
                                    company: exp.company,
                                  });
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border border-rose-200/70 dark:border-rose-900/40 text-xs hover:bg-rose-100/70 transition-colors"
                              >
                                <FileText className="w-3.5 h-3.5" />
                                <span>{att.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Attachment Modal */}
        <AttachmentModal
          attachment={selectedAttachment?.attachment || null}
          companyName={selectedAttachment?.company || ''}
          onClose={() => setSelectedAttachment(null)}
        />

        {/* Part 2: Keahlian Inti (Categorized Skill Grid) */}
        <div>
          <div className="mb-8 max-w-2xl">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Code className="w-5 h-5 text-rose-500" />
              <span>Daftar Keahlian Inti & Domain Teknis</span>
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Penguasaan perkakas pengembangan modern, pengelolaan infrastruktur, dan metodologi kerja profesional.
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => {
              const renderIcon = () => {
                switch (group.iconName) {
                  case 'Code':
                    return <Code className="w-4 h-4 text-rose-500" />;
                  case 'Server':
                    return <Server className="w-4 h-4 text-rose-500" />;
                  case 'ShieldCheck':
                    return <ShieldCheck className="w-4 h-4 text-rose-500" />;
                  default:
                    return <Award className="w-4 h-4 text-rose-500" />;
                }
              };

              return (
                <div
                  key={group.title}
                  className="flex h-full flex-col rounded-2xl border border-neutral-200/80 bg-white p-5 shadow-none transition-colors hover:border-rose-300 dark:border-neutral-800 dark:bg-[#0c0f17] dark:hover:border-rose-800/70"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="rounded-lg bg-rose-50 p-2 dark:bg-rose-950/40">
                      {renderIcon()}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {group.title}
                    </h4>
                  </div>
                  <p className="mb-4 text-[11px] leading-normal text-slate-500 dark:text-slate-400">
                    {group.description}
                  </p>

                  <ul className="mt-auto space-y-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-start gap-2 border-b border-slate-200 py-1 text-xs last:border-0 dark:border-neutral-800/60"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400 dark:bg-rose-500" />
                        <span className="font-medium text-slate-800 dark:text-neutral-200">
                          {skill.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};



