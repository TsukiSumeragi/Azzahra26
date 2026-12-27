import React from 'react';

export type ProjectFilter = 'all' | 'web' | 'it-system' | 'security';

interface MarqueeItem {
  label: string;
  filter: ProjectFilter;
}

const MARQUEE_ITEMS: MarqueeItem[] = [
  { label: 'React.js', filter: 'web' },
  { label: 'TypeScript', filter: 'web' },
  { label: 'Laravel (PHP)', filter: 'web' },
  { label: 'Python', filter: 'web' },
  { label: 'Java', filter: 'web' },
  { label: 'Tailwind CSS', filter: 'web' },
  { label: 'MySQL', filter: 'web' },
  { label: 'REST API', filter: 'web' },
  { label: 'Git & GitHub', filter: 'web' },
  { label: 'Burp Suite', filter: 'security' },
  { label: 'OWASP Top 10', filter: 'security' },
  { label: 'SOC & CTI', filter: 'security' },
  { label: 'DNS & Server Management', filter: 'it-system' },
];

interface InfiniteMarqueeProps {
  onSelect?: (filter: ProjectFilter) => void;
}

export const InfiniteMarquee: React.FC<InfiniteMarqueeProps> = ({ onSelect }) => {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative my-8 w-full overflow-hidden border-y border-slate-200/80 bg-white/60 py-4 dark:border-neutral-800 dark:bg-[#0c0f17]">
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-14 bg-gradient-to-r from-slate-50 to-transparent dark:from-[#0c0f17] sm:w-24" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-14 bg-gradient-to-l from-slate-50 to-transparent dark:from-[#0c0f17] sm:w-24" />

      <div className="flex w-max animate-marquee items-center gap-x-6 hover:[animation-play-state:paused] motion-reduce:animate-none">
        {items.map((item, idx) => (
          <button
            key={`${item.label}-${idx}`}
            type="button"
            onClick={() => onSelect?.(item.filter)}
            className="group inline-flex items-center gap-x-6 text-[13px] font-medium tracking-wide text-slate-500 transition-colors hover:text-rose-700 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-rose-500 dark:text-neutral-400 dark:hover:text-rose-300"
            aria-label={`Lihat proyek terkait ${item.label}`}
          >
            <span className="whitespace-nowrap">{item.label}</span>
            <span aria-hidden="true" className="text-slate-300 transition-colors group-hover:text-rose-300 dark:text-neutral-700 dark:group-hover:text-rose-800">?</span>
          </button>
        ))}
      </div>
    </div>
  );
};
