import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ExperienceSkills } from './components/ExperienceSkills';
import { Projects, ProjectCategoryFilter } from './components/Projects';
import { WorkingHoursSchedule } from './components/schedule/WorkingHoursSchedule';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { RevealOnScroll } from './components/common/RevealOnScroll';
import { SideScrollTracker } from './components/common/SideScrollTracker';
import { InfiniteMarquee } from './components/common/InfiniteMarquee';
import { useScrollSpy } from './hooks/useScrollSpy';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectCategoryFilter>('all');
  const [projectTab, setProjectTab] = useState<'industry' | 'coursework'>('industry');
  const activeSection = useScrollSpy(['beranda', 'tentang', 'pengalaman', 'proyek', 'kontak'], 140);

  useEffect(() => {
    if (window.location.hash === '#pengalaman' || window.location.hash === '#/pengalaman') {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSideNavigate = (id: string) => {
    if (id === 'beranda') {
      window.history.replaceState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      window.history.replaceState(null, '', `#${id}`);
      const offset = 80;
      const pos = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  const handleMarqueeSelect = (filter: ProjectCategoryFilter) => {
    setProjectTab('industry');
    setProjectFilter(filter);
    const el = document.getElementById('proyek');
    if (el) {
      const offset = 80;
      const pos = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
      window.history.replaceState(null, '', '#proyek');
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-[#0c0f17] text-slate-900 dark:text-neutral-100 flex flex-col font-sans transition-colors duration-300 pb-16 md:pb-0">
        <Navbar onOpenResume={() => setIsResumeOpen(true)} />

        <SideScrollTracker
          activeSection={activeSection}
          onNavigate={handleSideNavigate}
        />

        <main className="flex-1 pt-12 sm:pt-14">
          <Hero
            onOpenResume={() => setIsResumeOpen(true)}
          />

          <InfiniteMarquee onSelect={handleMarqueeSelect} />

          <About />

          <ExperienceSkills />

          <Projects
            onOpenResume={() => setIsResumeOpen(true)}
            filter={projectFilter}
            onFilterChange={setProjectFilter}
            activeTab={projectTab}
            onTabChange={setProjectTab}
          />

          <section id="jadwal" className="relative border-t border-slate-200/80 bg-slate-100/70 py-20 dark:border-neutral-800 dark:bg-neutral-900/30 md:py-28">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <RevealOnScroll direction="up">
                <div className="mb-10 max-w-2xl text-left">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-rose-600 dark:text-rose-400">
                    04. Aktivitas & Jam Kuliah
                  </p>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                    Status Aktivitas & Jadwal Harian
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-neutral-300 sm:text-base">
                    Waktu terbaik untuk menghubungi: ringkasan jam kerja di PT Arai Rubber Seal dan jadwal kuliah semester 5.
                  </p>
                </div>
              </RevealOnScroll>

              <RevealOnScroll direction="up" delayMs={100}>
                <WorkingHoursSchedule />
              </RevealOnScroll>
            </div>
          </section>

          <Contact />
        </main>

        <Footer />

        <ResumeModal
          isOpen={isResumeOpen}
          onClose={() => setIsResumeOpen(false)}
        />
      </div>
    </ThemeProvider>
  );
}
