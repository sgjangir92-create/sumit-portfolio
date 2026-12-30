import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ImagePlus, ShieldAlert, Terminal, X } from 'lucide-react';
import cyberWorkstation from '../assets/cyber-workstation.jpg';
import networkTopology from '../assets/network-topology.jpg';
import securityShield from '../assets/security-shield.jpg';
import { LAB_EXPERIENCES, type LabExperience } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const CATEGORIES = [
  'All',
  'Lab & OS',
  'Recon & Scanning',
  'Networking',
  'Research & Privacy',
] as const;

type LabFilter = (typeof CATEGORIES)[number];

function LabPreviewFrame({ lab }: { lab: LabExperience }) {
  if (lab.imageType === 'network') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/10 bg-[#060A12]">
        <img
          src={networkTopology}
          alt="3D network topology visualization representing LAN and WAN lab simulations"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080B12]/80 via-transparent to-transparent"
        />
        <span className="font-mono-tech absolute bottom-2.5 left-3 rounded-md bg-[#080B12]/80 px-2 py-0.5 text-[10px] text-[#00E5FF] backdrop-blur-sm">
          {lab.commandHint}
        </span>
      </div>
    );
  }

  if (lab.imageType === 'workstation') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/10 bg-[#060A12]">
        <img
          src={cyberWorkstation}
          alt="Cybersecurity lab workstation setup"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080B12]/80 via-transparent to-transparent"
        />
        <span className="font-mono-tech absolute bottom-2.5 left-3 rounded-md bg-[#080B12]/80 px-2 py-0.5 text-[10px] text-[#00FF9C] backdrop-blur-sm">
          {lab.commandHint}
        </span>
      </div>
    );
  }

  if (lab.imageType === 'shield') {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-slate-200/10 bg-[#060A12]">
        <img
          src={securityShield}
          alt="Geometric security shield illustration representing vulnerability and CVE research"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#080B12]/80 via-transparent to-transparent"
        />
        <span className="font-mono-tech absolute bottom-2.5 left-3 rounded-md bg-[#080B12]/80 px-2 py-0.5 text-[10px] text-[#00E5FF] backdrop-blur-sm">
          {lab.commandHint}
        </span>
      </div>
    );
  }

  // Honest placeholder slot reserved for Sumit's future lab screenshots
  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-slate-600/45 bg-[#070B14]/90 p-3.5 transition-colors duration-300 group-hover:border-[#00FF9C]/40">
      <div className="flex items-center justify-between text-[10px]">
        <span className="font-mono-tech inline-flex items-center gap-1.5 text-slate-400">
          <ImagePlus className="h-3.5 w-3.5 text-[#00E5FF]/80" />
          Lab Screenshot Slot
        </span>
        <span className="font-mono-tech text-slate-500">#{lab.index}</span>
      </div>

      <div className="font-mono-tech rounded-lg border border-slate-200/8 bg-[#0C1322]/90 px-3 py-2 text-[11px] text-[#00FF9C]/90">
        <span className="truncate block">{lab.commandHint}</span>
      </div>

      <span className="font-mono-tech text-[10px] text-slate-500">
        Space reserved for future lab capture &amp; notes
      </span>
    </div>
  );
}

export function LabJourneySection() {
  const [filter, setFilter] = useState<LabFilter>('All');
  const [activeLab, setActiveLab] = useState<LabExperience | null>(null);

  const filteredLabs =
    filter === 'All'
      ? LAB_EXPERIENCES
      : LAB_EXPERIENCES.filter((lab) => lab.category === filter);

  return (
    <section id="labs" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="04"
          label="Practical Learning"
          title="My Cybersecurity Lab Journey"
          description="Ten structured learning modules documenting my hands-on exploration in authorized labs—with space reserved to attach future lab screenshots and write-ups."
        />

        {/* Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter cybersecurity lab modules"
          className="mt-9 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={filter === category}
              onClick={() => setFilter(category)}
              className={`font-mono-tech cursor-pointer rounded-xl px-4 py-2 text-xs transition-all duration-200 ${
                filter === category
                  ? 'border border-[#00FF9C]/50 bg-[#00FF9C]/15 text-[#00FF9C]'
                  : 'border border-slate-200/12 bg-[#0D1422]/60 text-slate-400 hover:border-slate-200/25 hover:text-slate-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Lab Cards Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredLabs.map((lab, idx) => (
            <motion.article
              key={lab.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: (idx % 3) * 0.04 }}
              onClick={() => setActiveLab(lab)}
              className="glass-panel glass-panel-hover group flex h-full cursor-pointer flex-col rounded-2xl p-5"
            >
              <LabPreviewFrame lab={lab} />

              <div className="mt-4 flex items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#00E5FF]">
                  {lab.index} // {lab.category}
                </span>
                <span className="font-mono-tech rounded-md border border-slate-200/12 bg-slate-800/50 px-2 py-0.5 text-[10px] text-slate-300">
                  {lab.status}
                </span>
              </div>

              <h3 className="font-display mt-2.5 text-lg font-semibold text-white transition-colors group-hover:text-[#00FF9C]">
                {lab.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                {lab.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {lab.concepts.map((concept) => (
                  <span
                    key={concept}
                    className="font-mono-tech rounded-md bg-[#0A1120] px-2 py-1 text-[10.5px] text-slate-300 ring-1 ring-slate-200/10"
                  >
                    {concept}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200/10 pt-3.5 text-xs font-medium text-slate-300 group-hover:text-[#00FF9C]">
                <span className="font-mono-tech inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" />
                  View Lab Notes
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lab Detail Modal */}
      <AnimatePresence>
        {activeLab && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLab(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lab-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200/20 bg-[#0A101D] p-6 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setActiveLab(null)}
                aria-label="Close lab details"
                className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200/15 bg-slate-900/70 text-slate-300 transition-colors hover:border-[#00FF9C]/40 hover:text-[#00FF9C]"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#00E5FF]">
                Lab Module {activeLab.index} // {activeLab.category}
              </p>
              <h3
                id="lab-modal-title"
                className="font-display mt-1.5 pr-10 text-2xl font-bold text-white"
              >
                {activeLab.title}
              </h3>

              <div className="mt-5">
                <LabPreviewFrame lab={activeLab} />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-300">
                {activeLab.details}
              </p>

              <div className="mt-5">
                <p className="font-mono-tech mb-2 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                  Key Concepts Explored
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeLab.concepts.map((concept) => (
                    <span
                      key={concept}
                      className="font-mono-tech rounded-lg border border-[#00FF9C]/25 bg-[#00FF9C]/10 px-3 py-1 text-xs text-[#00FF9C]"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#00E5FF]/20 bg-[#00E5FF]/[0.06] p-3.5 text-xs leading-relaxed text-slate-300">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#00E5FF]" />
                <span>
                  Responsible Learning Note: This entry documents personal study and
                  authorized lab practice only—future verified screenshots and project
                  write-ups can be added directly into this slot.
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
