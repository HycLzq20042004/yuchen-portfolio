import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, FileText, Github, Globe, Search, Terminal, Volume2, X, Layers } from 'lucide-react';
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

  const actions = useMemo<PaletteAction[]>(() => {
    const quick: PaletteAction[] = [
      {
        id: 'act-cv',
        group: lang === 'zh' ? '快捷指令' : 'ACTIONS',
        label: lang === 'zh' ? '查看 / 打印双语简历 (CV)' : 'Open / Print Bilingual CV Dossier',
        hint: 'CV.pdf',
        icon: <FileText className="w-4 h-4 text-cyan-400" />,
        run: () => {
          onClose();
          onOpenCV();
        },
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

    return [...quick, ...projActions];
  }, [lang, onClose, onOpenCV, onOpenTerminal, onSelectProject, onToggleLang, onToggleSound]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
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
            className="w-full max-w-xl rounded-2xl bg-[#0A101C] border border-cyan-500/40 shadow-[0_30px_90px_-15px_var(--accent-shadow)] overflow-hidden"
          >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
          <Search className="w-4 h-4 text-cyan-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'zh'
                ? `搜索 ${PROJECTS.length} 个项目、CantoLife、Harness、Glider、ChartQA、CV…`
                : `Search ${PROJECTS.length} projects, CantoLife, Harness, Glider, ChartQA, CV...`
            }
            className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 outline-none font-mono"
          />
          <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-xs font-mono text-slate-500">
              {lang === 'zh' ? '未找到匹配命令或项目' : 'No matching commands or projects'}
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => {
                  soundEngine.playConfirm();
                  item.run();
                }}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                  idx === activeIdx ? 'bg-cyan-500/15 text-white border border-cyan-400/40' : 'text-slate-300 border border-transparent hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {item.icon}
                  <span className="text-sm truncate">{item.label}</span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-mono text-slate-400">{item.hint}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${idx === activeIdx ? 'text-cyan-300' : 'text-slate-600'}`} />
                </div>
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span>↑↓ Navigate · ↵ Run · Esc Close</span>
          <span className="text-cyan-400/80">YH-CMD v2.0</span>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
