import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Shield, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolio';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);

      const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.href.replace('#', ''))];
      const scrollMarker = window.scrollY + window.innerHeight * 0.28;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollMarker) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/10 bg-[#080B12]/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#hero');
          }}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00FF9C]/60 rounded-lg"
          aria-label="Sumit Kumar Jangir — Back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#00FF9C]/35 bg-[#0D1624]/90 text-[#00FF9C] shadow-[0_0_20px_-6px_rgba(0,255,156,0.45)] transition-transform duration-300 group-hover:scale-105">
            <Shield className="h-4.5 w-4.5" strokeWidth={2.1} />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-bold tracking-[0.06em] text-white sm:text-[0.95rem]">
              SUMIT<span className="text-[#00FF9C]">.SEC</span>
            </span>
            <span className="font-mono-tech mt-0.5 text-[10px] tracking-[0.16em] text-slate-400">
              ~/portfolio
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const id = link.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#00FF9C]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-[#00FF9C]/25 bg-[#00FF9C]/[0.08]"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#00E5FF]/35 bg-[#00E5FF]/10 px-4 py-2 text-sm font-medium text-[#00E5FF] transition-all duration-200 hover:border-[#00E5FF]/65 hover:bg-[#00E5FF]/20 hover:shadow-[0_0_24px_-6px_rgba(0,229,255,0.45)]"
          >
            <span>Connect</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/15 bg-[#0F1624]/85 text-slate-200 transition-colors hover:border-[#00FF9C]/40 hover:text-[#00FF9C] lg:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-slate-200/10 bg-[#080B12]/95 backdrop-blur-2xl lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace('#', '');
                const isActive = activeSection === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className={`font-mono-tech flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? 'border border-[#00FF9C]/30 bg-[#00FF9C]/10 text-[#00FF9C]'
                          : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs text-[#00E5FF]/70">&gt;_</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
