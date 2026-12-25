import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { EXPERIENCES, Lang, PROFILE, ProjectItem, PROJECTS } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface InteractiveTerminalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
  onOpenCV: () => void;
  onSetLang: (l: Lang) => void;
}

interface TermLine {
  type: 'cmd' | 'out' | 'accent' | 'err';
  text: string;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({
  open,
  lang,
  onClose,
  onSelectProject,
  onOpenCV,
  onSetLang,
}) => {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TermLine[]>([
    { type: 'accent', text: 'HKU ROBOTICS & ENGINEERING SHELL // yuchen@hku-ee' },
    {
      type: 'out',
      text: 'Type "help", "neofetch", "ls projects", "open piper", "cat cv", or click a quick command below.',
    },
  ]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const exec = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    soundEngine.playTick(740);

    const next: TermLine[] = [{ type: 'cmd', text: `yuchen@hku-robotics:~$ ${cmd}` }];
    const lower = cmd.toLowerCase();

    if (lower === 'help') {
      next.push(
        { type: 'accent', text: 'Available Commands:' },
        { type: 'out', text: '  whoami          - Profile & HKU Robotics mission' },
        { type: 'out', text: '  neofetch        - Hardware/software system summary' },
        { type: 'out', text: `  ls projects     - List all ${PROJECTS.length} real shipped projects` },
        { type: 'out', text: '  open <keyword>  - Launch project modal (e.g. "open piper", "open canto", "open harness", "open glider")' },
        { type: 'out', text: '  cat cv          - Print Education & Industrial Experience' },
        { type: 'out', text: '  cv              - Open interactive printable CV overlay' },
        { type: 'out', text: '  github          - Inspect @HycLzq20042004 stats' },
        { type: 'out', text: '  lang zh|en      - Switch bilingual UI instantly' },
        { type: 'out', text: '  clear           - Clear terminal buffer' }
      );
    } else if (lower === 'clear') {
      setLines([]);
      setInput('');
      return;
    } else if (lower === 'whoami') {
      next.push(
        { type: 'accent', text: `${PROFILE.nameEn} (${PROFILE.nameZh}) — @${PROFILE.handle}` },
        { type: 'out', text: `${PROFILE.degree.en} | ${PROFILE.period} | GPA ${PROFILE.gpa}` },
        { type: 'out', text: `Focus: ${PROFILE.target.en}` },
        { type: 'out', text: `Email: ${PROFILE.email} | GitHub: ${PROFILE.githubUrl}` }
      );
    } else if (lower === 'neofetch') {
      next.push(
        { type: 'accent', text: '   __   __  _   _     yuchen@hku-innowing' },
        { type: 'accent', text: '   \\ \\ / / | | | |    -------------------------' },
        { type: 'out', text: '    \\ V /  | |_| |    OS:       Hong Kong / HKU EE (2023-2027)' },
        { type: 'out', text: '     | |   |  _  |    ROBOT:    PiPER v2 T-Shirt Unfold/Fold + MuJoCo Twin + Isaac Lab v3.0 (Public)' },
        { type: 'out', text: '     |_|   |_| |_|    MODELS:   π0.5 VLA + Qwen3.5-2B ChartQA LoRA (83.24%, MIT)' },
        { type: 'out', text: '                      AGENTIC:  AgentScope 3D Globe/Checkpoints/MCP + Codex NightShift v0.3' },
        { type: 'out', text: '                      GAMES:    CantoLife v7.0 (6 HK 3D) · Bird Rush Cocos v0.8.8 · TinyBreak v2.4' },
        { type: 'out', text: '                      INFRA:    Harness Lab (Worktree Arena) · PaperWing V0.1 CAD/STL · VoteHub' },
        { type: 'out', text: '                      SILICON:  Verilog HDL FSM (Vivado) + DJ200 Medical Hardware' },
        { type: 'out', text: `                      SHIPPED:  ${PROJECTS.length} Systems · ${PROFILE.githubStats.totalRepos} GitHub Repos (${PROFILE.githubStats.publicRepos} Public) · ${PROFILE.githubStats.automatedTests} Tests` }
      );
    } else if (lower === 'ls projects' || lower === 'ls') {
      PROJECTS.forEach((p) => {
        next.push({
          type: 'out',
          text: `  [${p.code}] ${p.id.padEnd(22)} ${p.title[lang]}`,
        });
      });
      next.push({ type: 'accent', text: 'Tip: run "open piper" or "open blackboard" to open its live lab!' });
    } else if (lower.startsWith('open ')) {
      const target = lower.slice(5).trim();
      const found = PROJECTS.find(
        (p) =>
          p.id.toLowerCase().includes(target) ||
          p.code.toLowerCase().includes(target) ||
          p.title.en.toLowerCase().includes(target) ||
          p.title.zh.toLowerCase().includes(target)
      );
      if (found) {
        next.push({ type: 'accent', text: `Launching dossier: ${found.title[lang]}...` });
        setLines((prev) => [...prev, ...next]);
        setInput('');
        setTimeout(() => {
          onClose();
          onSelectProject(found);
        }, 280);
        return;
      } else {
        next.push({ type: 'err', text: `Project not found for "${target}". Try "ls projects".` });
      }
    } else if (lower === 'cat cv') {
      next.push({ type: 'accent', text: '=== CV SUMMARY ===' });
      EXPERIENCES.forEach((e) => {
        next.push({ type: 'out', text: `• [${e.period}] ${e.org[lang]} — ${e.role[lang]}` });
      });
    } else if (lower === 'cv') {
      onClose();
      onOpenCV();
      return;
    } else if (lower === 'github') {
      next.push(
        { type: 'accent', text: `GitHub: ${PROFILE.githubUrl}` },
        {
          type: 'out',
          text: `Repositories: ${PROFILE.githubStats.totalRepos} total (${PROFILE.githubStats.publicRepos} public, ${PROFILE.githubStats.privateRepos} private)`,
        },
        {
          type: 'out',
          text: `Languages: ${PROFILE.githubStats.languages.map((l) => `${l.name} (${l.pct}%)`).join(', ')}`,
        }
      );
    } else if (lower === 'lang zh') {
      onSetLang('zh');
      next.push({ type: 'accent', text: '已切换为简体中文界面。' });
    } else if (lower === 'lang en') {
      onSetLang('en');
      next.push({ type: 'accent', text: 'Switched UI language to English.' });
    } else {
      next.push({ type: 'err', text: `Unknown command: "${cmd}". Type "help" for available commands.` });
    }

    setLines((prev) => [...prev, ...next]);
    setInput('');
  };

  const quickChips = ['neofetch', 'ls projects', 'open piper', 'open canto', 'open cocos', 'open harness', 'open glider', 'open chartqa', 'cat cv', 'github'];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="term-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl bg-[#050911] border border-emerald-500/40 shadow-[0_30px_90px_-15px_rgba(16,185,129,0.28)] overflow-hidden flex flex-col max-h-[80vh]"
          >
        {/* Titlebar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-300">
            <Terminal className="w-4 h-4" />
            <span>yuchen@hku-robotics:~ (SSH INTERACTIVE SHELL)</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Output */}
        <div className="p-4 overflow-y-auto flex-1 font-mono text-xs space-y-1.5 min-h-[260px]">
          {lines.map((l, i) => (
            <div
              key={i}
              className={`whitespace-pre-wrap leading-relaxed ${
                l.type === 'cmd'
                  ? 'text-cyan-300 font-semibold pt-1'
                  : l.type === 'accent'
                  ? 'text-emerald-300'
                  : l.type === 'err'
                  ? 'text-rose-400'
                  : 'text-slate-300'
              }`}
            >
              {l.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Quick Clickable Chips */}
        <div className="px-4 py-2 border-t border-slate-800/80 bg-slate-950/60 flex flex-wrap gap-1.5">
          {quickChips.map((chip) => (
            <button
              key={chip}
              onClick={() => exec(chip)}
              className="px-2 py-0.5 rounded bg-slate-900 hover:bg-emerald-500/15 border border-slate-700 hover:border-emerald-400/50 text-[11px] font-mono text-slate-300 hover:text-emerald-200 cursor-pointer transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input Line */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            exec(input);
          }}
          className="flex items-center gap-2 px-4 py-3 bg-slate-950 border-t border-slate-800 font-mono text-xs"
        >
          <span className="text-emerald-400 shrink-0">yuchen@hku-robotics:~$</span>
          <input
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="help"
            className="w-full bg-transparent text-white outline-none placeholder:text-slate-600"
          />
        </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
