import { motion } from 'framer-motion';
import { BookOpen, Compass, GraduationCap, MapPin } from 'lucide-react';
import cyberWorkstation from '../assets/cyber-workstation.jpg';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const ABOUT_FACTS = [
  {
    icon: GraduationCap,
    label: "Bachelor's Degree",
    value: 'BCA — Jaipur National University, Jaipur',
  },
  {
    icon: BookOpen,
    label: 'Professional Course',
    value: 'Cyber Security — National Institute of Cyber Defence & AI, Kotputli',
  },
  {
    icon: MapPin,
    label: 'Based In',
    value: 'Kotputli, Rajasthan, India',
  },
  {
    icon: Compass,
    label: 'Current Direction',
    value: 'Linux, Networking, Ethical Hacking Fundamentals & Lab Practice',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="01"
          label="About Me"
          title="Building Strong Fundamentals in Cybersecurity"
          description="Curiosity-driven student focused on understanding how systems work, how vulnerabilities arise, and how to defend digital environments responsibly."
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Workstation Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel group relative overflow-hidden rounded-2xl p-2">
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={cyberWorkstation}
                  alt="Cybersecurity analyst workstation with dual monitors displaying network graphs and terminal environments"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080B12]/90 via-[#080B12]/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#00FF9C]">
                      Lab Workspace
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-slate-100">
                      Hands-on learning in authorized environments
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio Copy + Structured Facts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="space-y-4 text-[15.5px] leading-[1.78] text-slate-300">
              {PROFILE.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-3.5 pt-2 sm:grid-cols-2">
              {ABOUT_FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div
                    key={fact.label}
                    className="glass-panel glass-panel-hover flex items-start gap-3.5 rounded-xl p-4"
                  >
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#00E5FF]/25 bg-[#00E5FF]/10 text-[#00E5FF]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.16em] text-slate-400">
                        {fact.label}
                      </p>
                      <p className="mt-1 text-sm leading-snug font-medium text-slate-100">
                        {fact.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
