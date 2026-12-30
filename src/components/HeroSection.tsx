import { motion } from 'framer-motion';
import { ArrowDownRight, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { TerminalWindow } from './TerminalWindow';

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center px-5 pb-16 pt-28 sm:px-8 lg:pb-24 lg:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Identity Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Minimal Location / Context Line */}
          <div className="font-mono-tech mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 text-[#00FF9C]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Cybersecurity Portfolio</span>
            </span>
            <span className="hidden h-3 w-px bg-slate-700 sm:inline-block" />
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#00E5FF]" />
              <span>{PROFILE.location}</span>
            </span>
          </div>

          {/* Main Name Heading */}
          <h1 className="font-display text-4xl font-bold uppercase tracking-[-0.025em] text-white sm:text-5xl md:text-6xl xl:text-[4.25rem] xl:leading-[1.04]">
            SUMIT KUMAR{' '}
            <span className="text-[#00FF9C]">JANGIR</span>
          </h1>

          {/* Role Line */}
          <p className="font-mono-tech mt-5 text-[0.82rem] leading-relaxed tracking-[0.04em] text-[#00E5FF] sm:text-sm md:text-[0.95rem]">
            {PROFILE.heroRoles.join('  |  ')}
          </p>

          {/* Quote */}
          <blockquote className="mt-6 max-w-xl border-l-2 border-[#00FF9C]/55 pl-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            &ldquo;{PROFILE.heroQuote}&rdquo;
          </blockquote>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              id="hero-explore-skills-btn"
              type="button"
              onClick={() => scrollToSection('skills')}
              className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00FF9C] px-6 py-3.5 text-sm font-semibold text-[#061014] shadow-[0_10px_30px_-10px_rgba(0,255,156,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#2cffad] hover:shadow-[0_14px_34px_-10px_rgba(0,255,156,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF9C]"
            >
              <span>Explore My Skills</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              id="hero-contact-btn"
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#00E5FF]/35 bg-[#0D1624]/70 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00E5FF]/70 hover:bg-[#00E5FF]/12 hover:text-[#00E5FF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF]"
            >
              <Mail className="h-4 w-4 text-[#00E5FF]" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Grounded Learning Highlights */}
          <div className="mt-12 grid max-w-xl grid-cols-2 gap-4 border-t border-slate-200/10 pt-6 sm:grid-cols-3">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-500">
                Degree
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                BCA Student
              </p>
            </div>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-500">
                Focus
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                Ethical Lab Practice
              </p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-slate-500">
                Core OS
              </p>
              <p className="mt-1 text-sm font-medium text-slate-200">
                Kali &amp; Linux CLI
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Interactive Terminal Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <TerminalWindow />
        </motion.div>
      </div>
    </section>
  );
}
