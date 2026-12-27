import React, { useState } from 'react';
import { ArrowUpRight, Layers, BookOpen, Award, LayoutGrid, SlidersHorizontal } from 'lucide-react';
import { PROJECTS, Project } from '../data/portfolioData';
import { ProjectModal } from './ProjectModal';
import { HRAssessmentModal } from './HRAssessmentModal';
import { ProjectCarousel } from './common/ProjectCarousel';
import { RevealOnScroll } from './common/RevealOnScroll';
import { CourseworkHub } from './coursework/CourseworkHub';

export type ProjectCategoryFilter = 'all' | 'web' | 'it-system' | 'security';

interface ProjectsProps {
  onOpenResume?: () => void;
  filter?: ProjectCategoryFilter;
  onFilterChange?: (filter: ProjectCategoryFilter) => void;
  activeTab?: 'industry' | 'coursework';
  onTabChange?: (tab: 'industry' | 'coursework') => void;
}

export const Projects: React.FC<ProjectsProps> = ({
  onOpenResume = () => {},
  filter: controlledFilter,
  onFilterChange,
  activeTab: controlledTab,
  onTabChange,
}) => {
  const [internalTab, setInternalTab] = useState<'industry' | 'coursework'>('industry');
  const [displayMode, setDisplayMode] = useState<'carousel' | 'grid'>('grid');
  const [internalFilter, setInternalFilter] = useState<ProjectCategoryFilter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isHRAssessmentOpen, setIsHRAssessmentOpen] = useState(false);

  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = onTabChange ?? setInternalTab;
  const filter = controlledFilter ?? internalFilter;
  const setFilter = onFilterChange ?? setInternalFilter;

  const filteredProjects = PROJECTS.filter((proj) => {
    if (filter === 'all') return true;
    return proj.category === filter;
  });

  return (
    <section id="proyek" className="relative border-y border-slate-200/80 bg-slate-50 py-20 dark:border-neutral-800 dark:bg-[#0c0f17] md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up">
          {/* Section Header */}
          <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
                  03. Portofolio Karya & Kurikulum
                </p>
                <span className="text-neutral-300 dark:text-neutral-700">·</span>
                <button
                  type="button"
                  onClick={() => setIsHRAssessmentOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Kesesuaian Standar Penilaian HR (4 Kriteria)</span>
                </button>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Galeri Proyek & Dokumentasi Belajar
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 dark:text-neutral-300 sm:text-base">
                Kumpulan karya aplikasi web, sistem infrastruktur server industri, serta dokumentasi praktikum laboratorium untuk 8 mata kuliah semester 5.
              </p>
            </div>

            {/* Segmented Switcher: Proyek Utama vs Dokumentasi Matkul S5 */}
            <div className="flex w-full max-w-full items-center gap-1 self-start border-b border-slate-200 dark:border-neutral-800 md:w-auto md:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab('industry')}
                className={`flex min-w-0 items-center gap-1.5 border-b-2 px-2 py-3 text-xs font-semibold transition-colors sm:text-sm ${
                  activeTab === 'industry'
                    ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                     : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Proyek Utama ({PROJECTS.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('coursework')}
                className={`flex min-w-0 items-center gap-1.5 border-b-2 px-2 py-3 text-xs font-semibold transition-colors sm:text-sm ${
                  activeTab === 'coursework'
                    ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                     : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-pink-500" />
                <span>Dokumentasi 8 Matkul S5</span>
              </button>
            </div>
          </div>
        </RevealOnScroll>

        {/* Tab 1: Proyek Utama (Industry & Organization Projects) */}
        {activeTab === 'industry' && (
          <div className="space-y-8">
            {/* Toolbar: Category Filters + View Mode Switcher */}
            <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 dark:border-neutral-800 sm:flex-row sm:items-end sm:justify-between">
              {/* Category Filter buttons */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                    filter === 'all'
                      ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                      : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  Semua ({PROJECTS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('web')}
                  className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                    filter === 'web'
                      ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                      : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  Web Apps
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('it-system')}
                  className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                    filter === 'it-system'
                      ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                      : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  IT & Server
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('security')}
                  className={`border-b-2 pb-1 text-xs font-semibold transition-colors ${
                    filter === 'security'
                      ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                      : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                >
                  Cyber Sec
                </button>
              </div>

              {/* View Switcher: Carousel vs Grid */}
              <div className="flex items-center gap-3 self-start text-xs sm:self-auto">
                <button
                  type="button"
                  onClick={() => setDisplayMode('carousel')}
                  className={`inline-flex items-center gap-1.5 border-b-2 pb-1 font-semibold transition-colors ${
                    displayMode === 'carousel'
                      ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                      : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                  title="Tampilan Carousel Interaktif"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-rose-500" />
                  <span>Mode Carousel</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDisplayMode('grid')}
                  className={`inline-flex items-center gap-1.5 border-b-2 pb-1 font-semibold transition-colors ${
                    displayMode === 'grid'
                      ? 'border-rose-500 text-rose-700 dark:text-rose-300'
                      : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-neutral-400 dark:hover:text-white'
                  }`}
                  title="Tampilan Grid Semua Proyek"
                >
                  <LayoutGrid className="w-3.5 h-3.5 text-rose-500" />
                  <span>Mode Grid</span>
                </button>
              </div>
            </div>

            {/* Display Mode 1: Interactive Animated Carousel */}
            {displayMode === 'carousel' ? (
              <div className="py-2 animate-in fade-in duration-300">
                <ProjectCarousel
                  projects={filteredProjects}
                  onSelectProject={setSelectedProject}
                />
              </div>
            ) : (
              /* Display Mode 2: Project Cards Grid */
              <div className="grid grid-cols-1 items-stretch gap-6 text-left animate-in fade-in duration-300 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className="group flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-colors duration-200 hover:border-rose-300 dark:border-neutral-800 dark:bg-[#121620] dark:hover:border-rose-800/70"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100 dark:bg-neutral-800">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 rounded-lg bg-neutral-900/60 p-1.5 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4 text-rose-300" />
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 truncate text-[11px] font-medium text-rose-100">
                      {project.categoryLabel} · {project.period}
                    </div>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-5">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-rose-600 dark:text-rose-400">
                      {project.categoryLabel}
                    </p>
                    <h3 className="line-clamp-2 text-base font-semibold leading-6 text-slate-900 transition-colors group-hover:text-rose-700 dark:text-white dark:group-hover:text-rose-300">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-neutral-300">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-rose-100 bg-rose-50 px-2 py-0.5 text-[11px] font-medium text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-200 pt-4 text-xs dark:border-neutral-800">
                      <span className="min-w-0 flex-1 truncate text-slate-500 dark:text-neutral-400">
                        {project.role}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-rose-700 dark:text-rose-300">
                        <span>Studi Kasus</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            )}
          </div>
        )}
        {/* Tab 2: Dokumentasi Belajar Tiap Matkul Semester 5 (Integrated Coursework Hub) */}
        {activeTab === 'coursework' && (
          <div className="pt-2 animate-in fade-in duration-200">
            <CourseworkHub />
          </div>
        )}
      </div>

      {/* Project Case Study Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Recruiter / HR Assessment Standards Modal */}
      <HRAssessmentModal
        isOpen={isHRAssessmentOpen}
        onClose={() => setIsHRAssessmentOpen(false)}
        onOpenResume={onOpenResume}
      />
    </section>
  );
};


