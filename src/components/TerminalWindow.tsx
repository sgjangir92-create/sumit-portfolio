import { useEffect, useRef, useState, type FormEvent } from 'react';
import { RotateCcw, Terminal as TerminalIcon } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  LEARNING_GOALS,
  PROFILE,
  SKILL_CATEGORIES,
  TERMINAL_INTRO,
  TOOLS_LIST,
} from '../data/portfolio';

interface HistoryLine {
  id: number;
  command: string;
  output: string | string[];
}

const COMMAND_HELP = [
  'Available commands:',
  '  whoami      — short profile summary',
  '  location    — where I am based',
  '  mission     — my cybersecurity mindset',
  '  skills      — areas I am currently learning',
  '  tools       — tools practiced in labs',
  '  education   — academic & course timeline',
  '  goals       — what I am exploring next',
  '  clear       — reset terminal output',
];

function resolveCommand(raw: string): string | string[] | '__CLEAR__' {
  const cmd = raw.trim().toLowerCase();
  switch (cmd) {
    case 'whoami':
      return `${PROFILE.shortTagline} | Ethical Hacking Enthusiast | Future Security Professional`;
    case 'location':
      return PROFILE.location;
    case 'mission':
      return 'Learn. Explore. Secure.';
    case 'skills':
      return SKILL_CATEGORIES.map(
        (cat) => `• ${cat.title}: ${cat.items.map((i) => i.name).join(', ')}`
      );
    case 'tools':
      return TOOLS_LIST.map((t) => t.name).join('  •  ');
    case 'education':
      return EDUCATION_TIMELINE.map((e) => `• ${e.degree} — ${e.institution}`);
    case 'goals':
      return LEARNING_GOALS.map((g) => `• ${g.title} (${g.phase})`);
    case 'contact':
      return 'Scroll to the Contact section (#contact) to send a message or add real links.';
    case 'help':
      return COMMAND_HELP;
    case 'clear':
      return '__CLEAR__';
    case '':
      return '';
    default:
      return `bash: ${raw.trim()}: command not found. Type "help" for available commands.`;
  }
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const FULL_INTRO: HistoryLine[] = TERMINAL_INTRO.map((item, idx) => ({
  id: idx + 1,
  command: item.command,
  output: item.output,
}));

export function TerminalWindow() {
  const [entryIndex, setEntryIndex] = useState(() =>
    getPrefersReducedMotion() ? TERMINAL_INTRO.length : 0
  );
  const [typedChars, setTypedChars] = useState(0);
  const [showOutput, setShowOutput] = useState(false);
  const [completedIntro, setCompletedIntro] = useState<HistoryLine[]>(() =>
    getPrefersReducedMotion() ? FULL_INTRO : []
  );
  const [customHistory, setCustomHistory] = useState<HistoryLine[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [replaySeed, setReplaySeed] = useState(0);

  const isIntroDone = entryIndex >= TERMINAL_INTRO.length;

  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(100);

  useEffect(() => {
    if (isIntroDone) return;

    const current = TERMINAL_INTRO[entryIndex];
    let timer: number;

    if (typedChars < current.command.length) {
      timer = window.setTimeout(() => {
        setTypedChars((prev) => prev + 1);
      }, 62 + Math.random() * 28);
    } else if (!showOutput) {
      timer = window.setTimeout(() => {
        setShowOutput(true);
      }, 240);
    } else {
      timer = window.setTimeout(() => {
        setCompletedIntro((prev) => [
          ...prev,
          { id: entryIndex + 1 + replaySeed * 10, command: current.command, output: current.output },
        ]);
        setEntryIndex((prev) => prev + 1);
        setTypedChars(0);
        setShowOutput(false);
      }, 520);
    }

    return () => window.clearTimeout(timer);
  }, [entryIndex, typedChars, showOutput, replaySeed, isIntroDone]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [completedIntro, customHistory, showOutput, isIntroDone]);

  const handleReplay = () => {
    setCompletedIntro([]);
    setCustomHistory([]);
    setEntryIndex(0);
    setTypedChars(0);
    setShowOutput(false);
    setInputValue('');
    setReplaySeed((prev) => prev + 1);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const raw = inputValue;
    const result = resolveCommand(raw);
    setInputValue('');

    if (result === '__CLEAR__') {
      setCompletedIntro([]);
      setCustomHistory([]);
      return;
    }

    const id = nextIdRef.current++;
    setCustomHistory((prev) => [...prev, { id, command: raw.trim(), output: result }]);
  };

  const activeEntry = entryIndex < TERMINAL_INTRO.length ? TERMINAL_INTRO[entryIndex] : null;

  return (
    <div className="glass-panel terminal-scanlines relative overflow-hidden rounded-2xl border border-slate-200/15 shadow-[0_28px_70px_-28px_rgba(0,0,0,0.95)]">
      {/* Subtle top hairline accent */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-[#00FF9C]/55 to-transparent"
      />

      {/* Window Title Bar */}
      <div className="flex items-center justify-between border-b border-slate-200/10 bg-[#0A101D]/90 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00FF9C]/80" />
        </div>

        <div className="font-mono-tech flex items-center gap-1.5 text-[11px] text-slate-400">
          <TerminalIcon className="h-3.5 w-3.5 text-[#00E5FF]" />
          <span>root@sumit: ~</span>
        </div>

        <button
          id="terminal-replay-btn"
          type="button"
          onClick={handleReplay}
          title="Replay terminal sequence"
          aria-label="Replay terminal animation"
          className="font-mono-tech inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] text-slate-400 transition-colors hover:bg-slate-800/70 hover:text-[#00FF9C]"
        >
          <RotateCcw className="h-3 w-3" />
          <span className="hidden sm:inline">replay</span>
        </button>
      </div>

      {/* Terminal Body */}
      <div
        ref={bodyRef}
        onClick={() => isIntroDone && inputRef.current?.focus()}
        className="font-mono-tech h-[19.5rem] overflow-y-auto bg-[#060A12]/88 px-5 py-5 text-[13px] leading-relaxed sm:h-[21.5rem] sm:text-[13.5px]"
      >
        <p className="mb-4 text-[11.5px] text-slate-500">
          # Interactive shell session — authorized learning environment
        </p>

        {/* Completed Intro Entries */}
        {completedIntro.map((item) => (
          <div key={item.id} className="mb-4">
            <div className="flex flex-wrap items-center gap-x-2">
              <span className="text-[#00FF9C]">root@sumit:~$</span>
              <span className="text-slate-100">{item.command}</span>
            </div>
            {Array.isArray(item.output) ? (
              <div className="mt-1 space-y-0.5 pl-0 text-[#00E5FF]/90">
                {item.output.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
            ) : (
              <div className="mt-1 text-[#00E5FF]/95">{item.output}</div>
            )}
          </div>
        ))}

        {/* Active Typing Entry */}
        {activeEntry && (
          <div className="mb-4">
            <div className="flex flex-wrap items-center gap-x-2">
              <span className="text-[#00FF9C]">root@sumit:~$</span>
              <span className="text-slate-100">
                {activeEntry.command.slice(0, typedChars)}
                {!showOutput && (
                  <span className="animate-caret ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-[#00FF9C]" />
                )}
              </span>
            </div>
            {showOutput && (
              <div className="mt-1 text-[#00E5FF]/95">{activeEntry.output}</div>
            )}
          </div>
        )}

        {/* User Interactive Command History */}
        {customHistory.map((item) => (
          <div key={item.id} className="mb-3.5">
            <div className="flex flex-wrap items-center gap-x-2">
              <span className="text-[#00FF9C]">root@sumit:~$</span>
              <span className="text-slate-100">{item.command}</span>
            </div>
            {item.output && (
              Array.isArray(item.output) ? (
                <div className="mt-1 space-y-0.5 text-slate-300">
                  {item.output.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              ) : (
                <div className="mt-1 text-slate-300">{item.output}</div>
              )
            )}
          </div>
        ))}

        {/* Interactive Prompt once intro completes */}
        {isIntroDone && (
          <form onSubmit={handleSubmit} className="mt-2 flex items-center gap-2">
            <label htmlFor="terminal-command-input" className="shrink-0 text-[#00FF9C]">
              root@sumit:~$
            </label>
            <input
              ref={inputRef}
              id="terminal-command-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder='type "help" to explore...'
              autoComplete="off"
              spellCheck={false}
              className="w-full min-w-0 bg-transparent text-slate-100 placeholder-slate-600 focus:outline-none"
            />
          </form>
        )}
      </div>

      {/* Subtle footer helper bar */}
      <div className="font-mono-tech flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/10 bg-[#0A101D]/75 px-4 py-2 text-[11px] text-slate-500">
        <span>
          Try: <button type="button" onClick={() => { if (isIntroDone) { setCustomHistory((p) => [...p, { id: nextIdRef.current++, command: 'skills', output: resolveCommand('skills') as string[] }]); } }} className="text-[#00E5FF]/85 hover:underline">skills</button>
          {' · '}
          <button type="button" onClick={() => { if (isIntroDone) { setCustomHistory((p) => [...p, { id: nextIdRef.current++, command: 'tools', output: resolveCommand('tools') as string }]); } }} className="text-[#00E5FF]/85 hover:underline">tools</button>
          {' · '}
          <button type="button" onClick={() => { if (isIntroDone) { setCustomHistory((p) => [...p, { id: nextIdRef.current++, command: 'goals', output: resolveCommand('goals') as string[] }]); } }} className="text-[#00E5FF]/85 hover:underline">goals</button>
        </span>
        <span className="text-[#00FF9C]/75">status: learning</span>
      </div>
    </div>
  );
}
