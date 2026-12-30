import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { LEARNING_GOALS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const PHASE_STYLES = {
  'Next Up': 'border-[#00FF9C]/35 bg-[#00FF9C]/10 text-[#00FF9C]',
  Planned: 'border-[#00E5FF]/30 bg-[#00E5FF]/10 text-[#00E5FF]',
  'Long-Term Focus': 'border-slate-400/25 bg-slate-400/10 text-slate-300',
};

export function GoalsSection() {
  return (
    <section id="goals" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="06"
            label="Future Roadmap"
            title="What I'm Exploring Next"
            description="Upcoming domains on my learning roadmap—clearly marked as future goals rather than completed qualifications."
          />

          <div className="font-mono-tech inline-flex w-fit items-center gap-2 rounded-xl border border-[#00E5FF]/25 bg-[#00E5FF]/[0.07] px-3.5 py-2 text-xs text-[#00E5FF]">
            <Compass className="h-4 w-4 shrink-0" />
            <span>Future Learning Goals</span>
          </div>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {LEARNING_GOALS.map((goal, idx) => {
            const Icon = goal.icon;
            return (
              <motion.article
                key={goal.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 4) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel glass-panel-hover group flex h-full flex-col rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#00E5FF]/25 bg-[#00E5FF]/10 text-[#00E5FF] transition-colors group-hover:border-[#00FF9C]/40 group-hover:bg-[#00FF9C]/10 group-hover:text-[#00FF9C]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span
                    className={`font-mono-tech rounded-md border px-2 py-0.5 text-[10px] uppercase tracking-[0.08em] ${
                      PHASE_STYLES[goal.phase]
                    }`}
                  >
                    {goal.phase}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-semibold text-white">
                  {goal.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {goal.description}
                </p>

                <div className="font-mono-tech mt-auto pt-4 text-[10.5px] uppercase tracking-[0.14em] text-slate-500">
                  Status: Upcoming Goal
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
