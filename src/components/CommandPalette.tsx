import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChartNoAxesCombined, FileText, Github, Globe, Search, Terminal, Volume2, X, Layers } from 'lucide-react';
import { names, tickers } from '../data/market';
import { Lang, PROFILE, ProjectItem, PROJECTS } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface CommandPaletteProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
  onOpenCV: () => void;
  onOpenTerminal: () => void;
  onToggleLang: () => void;
  onToggleSound: () => void;
}

interface PaletteAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  aliases?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  lang,
  onClose,
  onSelectProject,
  onOpenCV,
  onOpenTerminal,
  onToggleLang,
  onToggleSound,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const activeOption = useRef<HTMLButtonElement>(null);
  const searchLabel = lang === 'zh' ? '搜索项目、证券名称、代码或指令' : 'Search projects, companies, tickers or actions';

  const actions = useMemo<PaletteAction[]>(() => {
    const marketGroup = lang === 'zh' ? '证券库' : 'Markets';
    const marketIcon = <ChartNoAxesCombined className="w-4 h-4 text-[var(--accent-main)]" />;
    const enterMarkets = (ticker?: string) => {
      onClose();
      location.hash = ticker ? '#markets/' + ticker : '#markets';
    };
    const quick: PaletteAction[] = [
      {
        id: 'act-cv',
        group: lang === 'zh' ? '快捷指令' : 'ACTIONS',
        label: lang === 'zh' ? '查看 / 打印双语简历 (CV)' : 'Open / Print Bilingual CV Dossier',
        hint: 'CV.pdf',
        icon: <FileText className="w-4 h-4 text-[var(--accent-main)]" />,
        run: () => {
          onClose();
          onOpenCV();
        },
      },
      {
        id: 'act-markets',
        group: lang === 'zh' ? '快捷指令' : 'ACTIONS',
        label: lang === 'zh' ? '打开证券库' : 'Open Markets',
        hint: lang === 'zh' ? 'Markets' : '证券库',
        aliases: '行情 股票 stocks',
        icon: marketIcon,
        run: () => enterMarkets(),
      },
      {
        id: 'act-term',
        group: lang === 'zh' ? '快捷指令' : 'ACTIONS',
        label: lang === 'zh' ? '打开交互式机器人终端 (~)' : 'Launch Interactive Engineering Terminal (~)',
        hint: 'CLI',
        icon: <Terminal className="w-4 h-4 text-emerald-400" />,
        run: () => {
          onClose();
          onOpenTerminal();
        },
      },
      {
        id: 'act-lang',
        group: lang === 'zh' ? '快捷指令' : 'ACTIONS',
        label: lang === 'zh' ? '切换界面语言 → English' : 'Switch Interface Language -> 中文',
        hint: 'i18n',
        icon: <Globe className="w-4 h-4 text-amber-400" />,
        run: () => {
          onToggleLang();
          onClose();
        },
      },
      {
        id: 'act-sound',
        group: lang === 'zh' ? '快捷指令' : 'ACTIONS',
        label: lang === 'zh' ? '开关 Web Audio 硬件触感音效' : 'Toggle Hardware Synth Sound Effects',
        hint: 'AUDIO',
        icon: <Volume2 className="w-4 h-4 text-violet-400" />,
        run: () => {
          onToggleSound();
          onClose();
        },
      },
      {
        id: 'act-gh',
        group: lang === 'zh' ? '快捷指令' : 'ACTIONS',
        label: `GitHub · @${PROFILE.handle}`,
        hint: 'EXTERNAL',
        icon: <Github className="w-4 h-4 text-slate-300" />,
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ];

    const marketActions: PaletteAction[] = tickers.map(ticker => ({
      id: 'market-' + ticker,
      group: marketGroup,
      label: `${ticker} · ${names[ticker][lang]}`,
      hint: marketGroup,
      aliases: `证券库 markets ${names[ticker].en} ${names[ticker].zh}`,
      icon: marketIcon,
      run: () => enterMarkets(ticker),
    }));
    const projActions: PaletteAction[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: lang === 'zh' ? '项目档案' : 'PROJECTS',
      label: `${p.code} · ${p.title[lang]}`,
      hint: p.tech.slice(0, 2).join(' · '),
      icon: <Layers className="w-4 h-4 text-cyan-300" />,
      run: () => {
        onClose();
        onSelectProject(p);
      },
    }));

    return [...quick, ...projActions, ...marketActions];
  }, [lang, onClose, onOpenCV, onOpenTerminal, onSelectProject, onToggleLang, onToggleSound]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    const words = q.split(/\s+/);
    const matches = actions.filter(a => {
      const text = [a.label, a.hint, a.group, a.aliases].join(' ').toLowerCase();
      return words.every(word => text.includes(word));
    });
    // A ticker or company name should open its chart even if a project mentions it.
    if (!matches.some(a => a.id === 'act-markets')) {
      matches.sort((a, b) => Number(b.id.startsWith('market-')) - Number(a.id.startsWith('market-')));
    }
    return matches;
  }, [actions, query]);

  useLayoutEffect(() => {
    if (!open) return;
    setQuery('');
    setActiveIdx(0);
  }, [open]);

  useLayoutEffect(() => {
    if (open) activeOption.current?.scrollIntoView({ behavior: 'instant', block: 'nearest' });
  }, [open, activeIdx, query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && e.target instanceof HTMLInputElement && filtered[activeIdx]) {
        e.preventDefault();
        soundEngine.playConfirm();
        filtered[activeIdx].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cmd-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog" aria-modal="true" aria-label={searchLabel}
            className="w-full max-w-xl rounded-2xl bg-[#17181b] border border-white/15 shadow-2xl overflow-hidden"
          >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
          <Search className="w-4 h-4 text-[var(--accent-main)] shrink-0" />
          <input
            autoFocus
            value={query}
            role="combobox" aria-expanded="true" aria-controls="command-results" aria-autocomplete="list"
            aria-activedescendant={filtered[activeIdx]?.id} aria-label={searchLabel}
            onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
            placeholder={searchLabel}
            className="w-full min-w-0 bg-transparent text-sm text-white placeholder:text-zinc-400 outline-none"
          />
          <button aria-label={lang === 'zh' ? '关闭' : 'Close'} onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div id="command-results" role="listbox" aria-label={searchLabel} className="max-h-[55dvh] overflow-y-auto overscroll-contain p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs font-mono text-slate-500">
              {lang === 'zh' ? '未找到匹配的项目、证券或指令' : 'No matching projects, stocks or actions'}
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                id={item.id} role="option" aria-selected={idx === activeIdx} tabIndex={-1}
                ref={idx === activeIdx ? activeOption : undefined}
                onMouseMove={() => setActiveIdx(idx)}
                onClick={() => {
                  soundEngine.playConfirm();
                  item.run();
                }}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                  idx === activeIdx ? 'bg-white/[.07] text-white border border-white/15' : 'text-zinc-300 border border-transparent hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 [&>svg]:shrink-0">
                  {item.icon}
                  <span className="text-sm truncate">{item.label}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden sm:inline text-[10px] font-mono text-zinc-400">{item.hint}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${idx === activeIdx ? 'text-[var(--accent-main)]' : 'text-zinc-600'}`} />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-white/10 bg-black/20 flex items-center justify-between text-[10px] font-mono text-zinc-400">
          <span>{lang === 'zh' ? '↑↓ 选择 · ↵ 打开 · Esc 关闭' : '↑↓ Navigate · ↵ Run · Esc Close'}</span>
          <span className="text-[var(--accent-main)]">{filtered.length} / {actions.length}</span>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
