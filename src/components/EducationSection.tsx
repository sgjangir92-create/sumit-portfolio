import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE, ETHICAL_PRINCIPLES } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function EducationSection() {
  return (
    <section id="education" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="05"
          label="Education"
          title="Academic & Cybersecurity Foundation"
          description="Combining formal computer applications coursework with specialized cybersecurity training."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Glowing Vertical Timeline */}
          <div className="relative lg:col-span-8">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-[19px] top-4 w-px bg-gradient-to-b from-[#00FF9C]/70 via-[#00E5FF]/50 to-transparent sm:left-[23px]"
            />

            <div className="space-y-8">
              {EDUCATION_TIMELINE.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-14 sm:pl-16"
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute left-0 top-1.5 flex h-10 w-10 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${
                      idx === 0
                        ? 'border-[#00FF9C]/45 bg-[#0A171C] text-[#00FF9C] shadow-[0_0_24px_-6px_rgba(0,255,156,0.55)]'
                        : 'border-[#00E5FF]/45 bg-[#091522] text-[#00E5FF] shadow-[0_0_24px_-6px_rgba(0,229,255,0.55)]'
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </div>

                  <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#00E5FF]">
                        {item.type}
                      </span>
                      <span className="font-mono-tech inline-flex items-center gap-1.5 rounded-md border border-[#00FF9C]/30 bg-[#00FF9C]/10 px-2.5 py-0.5 text-[10.5px] text-[#00FF9C]">
                        <Calendar className="h-3 w-3" />
                        {item.status}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-xl font-bold text-white sm:text-2xl">
                      {item.degree}
                    </h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                      <span className="font-medium text-slate-100">{item.institution}</span>
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-[#00E5FF]" />
                        {item.location}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.focusAreas.map((area) => (
                        <span
                          key={area}
                          className="font-mono-tech rounded-lg bg-[#080E19] px-2.5 py-1 text-[11px] text-slate-300 ring-1 ring-slate-200/12"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Core Principles Side Panel */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="glass-panel flex h-fit flex-col gap-5 rounded-2xl p-6 lg:col-span-4"
          >
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#00FF9C]">
                Guiding Mindset
              </p>
              <h3 className="font-display mt-1 text-xl font-semibold text-white">
                How I Approach Learning
              </h3>
            </div>

            <div className="space-y-4">
              {ETHICAL_PRINCIPLES.map((principle) => {
                const Icon = principle.icon;
                return (
                  <div
                    key={principle.title}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200/10 bg-[#080D17]/70 p-4"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00FF9C]/25 bg-[#00FF9C]/10 text-[#00FF9C]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-100">
                        {principle.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
