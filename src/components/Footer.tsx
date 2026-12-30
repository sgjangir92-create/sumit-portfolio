import { ArrowUp, Shield } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200/10 bg-[#060910]/90 px-5 py-12 backdrop-blur-lg sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        {/* Brand & Copy */}
        <div className="flex flex-col items-center gap-2 md:items-start">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00FF9C]/35 bg-[#0C1624] text-[#00FF9C]">
              <Shield className="h-4 w-4" />
            </span>
            <p className="font-display text-sm font-semibold text-white sm:text-base">
              Designed &amp; Built by {PROFILE.fullName}
            </p>
          </div>
          <p className="font-mono-tech text-[11.5px] leading-relaxed text-slate-400">
            Learning Cybersecurity | Exploring Technology | Building a Secure Digital Future
          </p>
        </div>

        {/* Social Icons + Back To Top */}
        <div className="flex items-center gap-3">
          {PROFILE.contact.linkedinUrl ? (
            <a
              href={PROFILE.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/15 bg-[#0B1220] text-slate-300 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
            >
              <LinkedInIcon className="h-4.5 w-4.5" />
            </a>
          ) : (
            <a
              href="#contact"
              aria-label="Add LinkedIn profile URL in Contact section"
              title="LinkedIn — add your URL in src/data/portfolio.ts"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/15 bg-[#0B1220] text-slate-300 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF]"
            >
              <LinkedInIcon className="h-4.5 w-4.5" />
            </a>
          )}

          {PROFILE.contact.githubUrl ? (
            <a
              href={PROFILE.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/15 bg-[#0B1220] text-slate-300 transition-colors hover:border-[#00FF9C]/50 hover:text-[#00FF9C]"
            >
              <GitHubIcon className="h-4.5 w-4.5" />
            </a>
          ) : (
            <a
              href="#contact"
              aria-label="Add GitHub profile URL in Contact section"
              title="GitHub — add your URL in src/data/portfolio.ts"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/15 bg-[#0B1220] text-slate-300 transition-colors hover:border-[#00FF9C]/50 hover:text-[#00FF9C]"
            >
              <GitHubIcon className="h-4.5 w-4.5" />
            </a>
          )}

          <button
            id="back-to-top-btn"
            type="button"
            onClick={scrollTop}
            aria-label="Scroll back to top"
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200/15 bg-[#0B1220] px-3.5 text-xs font-medium text-slate-300 transition-colors hover:border-[#00FF9C]/50 hover:text-[#00FF9C]"
          >
            <ArrowUp className="h-4 w-4" />
            <span className="hidden sm:inline">Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
