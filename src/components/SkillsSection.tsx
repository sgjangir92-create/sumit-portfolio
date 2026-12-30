import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpenCheck } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const STATUS_STYLES = {
  Practicing: 'border-[#00FF9C]/30 bg-[#00FF9C]/10 text-[#00FF9C]',
  Learning: 'border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]',
  Exploring: 'border-slate-400/25 bg-slate-400/10 text-slate-300',
};

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            label="Technical Skills"
            title="Core Areas I'm Actively Developing"
            description="Every skill below reflects hands-on coursework and self-guided practice in authorized lab environments—built steadily from the ground up."
          />

          {/* Honest Learning Disclaimer Badge */}
          <div className="font-mono-tech inline-flex w-fit items-center gap-2 rounded-xl border border-[#00FF9C]/25 bg-[#00FF9C]/[0.07] px-3.5 py-2 text-xs text-[#00FF9C]">
            <BookOpenCheck className="h-4 w-4 shrink-0" />
            <span>Learning &amp; Developing — Student Level</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="mt-9 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`font-mono-tech cursor-pointer rounded-xl px-4 py-2 text-xs transition-all duration-200 ${
              selectedId === 'all'
                ? 'border border-[#00FF9C]/50 bg-[#00FF9C]/15 text-[#00FF9C]'
                : 'border border-slate-200/12 bg-[#0D1422]/60 text-slate-400 hover:border-slate-200/25 hover:text-slate-100'
            }`}
          >
            All Domains
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedId === category.id}
              onClick={() => setSelectedId(category.id)}
              className={`font-mono-tech cursor-pointer rounded-xl px-4 py-2 text-xs transition-all duration-200 ${
                selectedId === category.id
                  ? 'border border-[#00E5FF]/50 bg-[#00E5FF]/15 text-[#00E5FF]'
                  : 'border border-slate-200/12 bg-[#0D1422]/60 text-slate-400 hover:border-slate-200/25 hover:text-slate-100'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div
          className={`mt-8 grid gap-6 ${
            visibleCategories.length === 1 ? 'grid-cols-1 max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = category.icon;
            const isGreen = category.accent === 'green';

            return (
              <motion.article
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel glass-panel-hover relative flex h-full flex-col overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-px ${
                    isGreen
                      ? 'bg-gradient-to-r from-transparent via-[#00FF9C]/55 to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#00E5FF]/55 to-transparent'
                  }`}
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        isGreen
                          ? 'border-[#00FF9C]/30 bg-[#00FF9C]/10 text-[#00FF9C]'
                          : 'border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-slate-400">
                        {category.subtitle}
                      </p>
                      <h3 className="font-display mt-0.5 text-xl font-semibold text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {category.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-200/10 pt-5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-3 rounded-lg bg-[#080D18]/65 px-3.5 py-2.5 transition-colors hover:bg-[#0C1425]/85"
                    >
                      <span className="flex items-center gap-2.5 text-sm font-medium text-slate-200">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isGreen ? 'bg-[#00FF9C]' : 'bg-[#00E5FF]'
                          }`}
                        />
                        {item.name}
                      </span>
                      <span
                        className={`font-mono-tech shrink-0 rounded-md border px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] ${
                          STATUS_STYLES[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        {/* Status Legend */}
        <div className="font-mono-tech mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] text-slate-400">
          <span className="text-slate-500">Stage Guide:</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00FF9C]" />
            Practicing — regular lab exercises
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00E5FF]" />
            Learning — structured coursework &amp; notes
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-slate-400" />
            Exploring — foundational concepts &amp; awareness
          </span>
        </div>
      </div>
    </section>
  );
}
