import { motion } from 'framer-motion';
import { TOOLS_LIST } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

function ToolEmblem({ id, accent }: { id: string; accent: 'green' | 'cyan' }) {
  const stroke = accent === 'green' ? '#00FF9C' : '#00E5FF';
  const secondary = accent === 'green' ? '#00E5FF' : '#00FF9C';

  switch (id) {
    case 'kali-linux':
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M7 27C11 19 18 11 31 9C24 14 20 19 18 25C23 23 27 22 33 23C25 26 17 29 9 31L7 27Z" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 15L15 9M23 12L22 7" stroke={secondary} strokeWidth="2" strokeLinecap="round" />
          <circle cx="24" cy="18" r="1.4" fill={stroke} />
        </svg>
      );
    case 'nmap':
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M4 20C9 12 14.5 9 20 9C25.5 9 31 12 36 20C31 28 25.5 31 20 31C14.5 31 9 28 4 20Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="20" cy="20" r="6" stroke={secondary} strokeWidth="1.9" />
          <circle cx="20" cy="20" r="2.2" fill={stroke} />
          <path d="M20 11V14M20 26V29M11 20H14M26 20H29" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
    case 'hping3':
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M5 20H11L15 11L21 29L26 16L29 20H35" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="6" y="7" width="28" height="26" rx="5" stroke={secondary} strokeWidth="1.4" strokeOpacity="0.6" />
        </svg>
      );
    case 'metasploit':
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M20 5L33 10.5V21C33 28.5 27.3 33.4 20 36C12.7 33.4 7 28.5 7 21V10.5L20 5Z" stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          <path d="M13.5 24V15.5L20 21.5L26.5 15.5V24" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'packet-tracer':
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <circle cx="20" cy="10" r="3.5" stroke={stroke} strokeWidth="2" />
          <circle cx="10" cy="29" r="3.5" stroke={secondary} strokeWidth="2" />
          <circle cx="30" cy="29" r="3.5" stroke={secondary} strokeWidth="2" />
          <path d="M18 13L12 26M22 13L28 26M14 29H26" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <rect x="6" y="8" width="28" height="24" rx="4" stroke={stroke} strokeWidth="2" />
          <path d="M13 17L18 21L13 25" stroke={secondary} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 25H27" stroke={stroke} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'vpn':
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <path d="M12 20H28" stroke={secondary} strokeWidth="1.8" strokeDasharray="2.5 2.5" />
          <rect x="13" y="18" width="14" height="12" rx="3" stroke={stroke} strokeWidth="2" />
          <path d="M16 18V14C16 11.8 17.8 10 20 10C22.2 10 24 11.8 24 14V18" stroke={secondary} strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="24" r="1.8" fill={stroke} />
        </svg>
      );
    case 'proxy':
    default:
      return (
        <svg viewBox="0 0 40 40" className="h-7 w-7" fill="none" aria-hidden="true">
          <rect x="5" y="14" width="8" height="12" rx="2" stroke={secondary} strokeWidth="1.9" />
          <rect x="16" y="10" width="8" height="20" rx="2" stroke={stroke} strokeWidth="2" />
          <rect x="27" y="14" width="8" height="12" rx="2" stroke={secondary} strokeWidth="1.9" />
          <path d="M13 20H16M24 20H27" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function ToolsSection() {
  return (
    <section id="tools" className="relative px-5 py-20 sm:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="03"
          label="Tools & Technologies"
          title="Environment & Security Stack"
          description="Tools and core networking technologies I work with in guided lessons, simulations, and controlled lab environments."
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {TOOLS_LIST.map((tool, index) => {
            const isGreen = tool.accent === 'green';
            return (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.45,
                  delay: (index % 4) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel glass-panel-hover group relative flex h-full flex-col rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${
                      isGreen
                        ? 'border-[#00FF9C]/25 bg-[#00FF9C]/[0.08]'
                        : 'border-[#00E5FF]/25 bg-[#00E5FF]/[0.08]'
                    }`}
                  >
                    <ToolEmblem id={tool.id} accent={tool.accent} />
                  </div>
                  <span
                    className={`font-mono-tech rounded-md border px-2 py-0.5 text-[10px] uppercase tracking-[0.1em] ${
                      isGreen
                        ? 'border-[#00FF9C]/25 bg-[#00FF9C]/[0.07] text-[#00FF9C]'
                        : 'border-[#00E5FF]/25 bg-[#00E5FF]/[0.07] text-[#00E5FF]'
                    }`}
                  >
                    {tool.stage}
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-semibold text-white">
                  {tool.name}
                </h3>
                <p className="font-mono-tech mt-0.5 text-[11px] uppercase tracking-[0.12em] text-slate-400">
                  {tool.category}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {tool.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
