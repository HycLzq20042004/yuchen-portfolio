import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FlaskConical, Github, Globe, Lock, Sparkles, Layers } from 'lucide-react';
import { Lang, ProjectCategory, ProjectItem, PROJECTS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { soundEngine } from '../utils/sound';

interface ProjectsSectionProps {
  lang: Lang;
  highlightedIds?: string[];
  onSelectProject: (p: ProjectItem) => void;
}

const ACCENT_MAP: Record<ProjectItem['accent'], string> = {
  cyan: 'text-cyan-300 border-cyan-400/55 bg-[#050811]/88 shadow-md',
  amber: 'text-amber-300 border-amber-400/55 bg-[#050811]/88 shadow-md',
  emerald: 'text-emerald-300 border-emerald-400/55 bg-[#050811]/88 shadow-md',
  rose: 'text-rose-300 border-rose-400/55 bg-[#050811]/88 shadow-md',
  violet: 'text-violet-300 border-violet-400/55 bg-[#050811]/88 shadow-md',
};

/* Bespoke procedural schematic thumbnails for projects without raw PNG captures */
const ProceduralCover: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.id === 'agentscope-fyp') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#071915] via-[#08121f] to-[#050912] px-4 pt-12 pb-4 flex flex-col justify-between relative overflow-hidden">
        <svg viewBox="0 0 320 120" className="w-full h-32">
          <g stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.5" fill="none">
            <path d="M55,60 C95,60 95,26 140,26" />
            <path d="M55,60 C95,60 95,60 140,60" />
            <path d="M55,60 C95,60 95,94 140,94" />
            <path d="M210,26 C235,26 235,44 260,44" />
            <path d="M210,60 C235,60 235,44 260,44" />
            <path d="M210,94 C235,94 235,84 260,84" />
          </g>
          {[
            { x: 14, y: 46, w: 50, l: 'FYP CORE', c: '#22d3ee' },
            { x: 140, y: 14, w: 72, l: 'SPEC TREE', c: '#10b981' },
            { x: 140, y: 48, w: 72, l: 'SQLITE DB', c: '#10b981' },
            { x: 140, y: 82, w: 72, l: 'MEMOIR', c: '#f59e0b' },
            { x: 256, y: 32, w: 54, l: 'AUDIT', c: '#38bdf8' },
            { x: 256, y: 72, w: 54, l: 'SYNC', c: '#34d399' },
          ].map((n) => (
            <g key={n.l}>
              <rect x={n.x} y={n.y} width={n.w} height="24" rx="5" fill="#0b1320" stroke={n.c} strokeWidth="1.2" />
              <text x={n.x + n.w / 2} y={n.y + 15} fill="#e2e8f0" fontSize="8" fontFamily="JetBrains Mono" textAnchor="middle">
                {n.l}
              </text>
            </g>
          ))}
        </svg>
        <div className="text-[10px] font-mono text-slate-400 flex justify-between">
          <span>3D Globe + MCP · PORT 5189</span>
          <span className="text-emerald-300">Phase 7C · Checkpoints</span>
        </div>
      </div>
    );
  }

  if (project.id === 'la-vitrine') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#19130b] via-[#120e12] to-[#08090f] px-4 pt-10 pb-3.5 flex flex-col justify-between">
        <div className="space-y-2">
          <div className="text-base tracking-[0.26em] text-amber-100/95 font-serif text-center">LA VITRINE</div>
          <div className="relative h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full w-3/5 bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-500 rounded-full" />
          </div>
          <div className="flex justify-between text-[9px] font-mono text-slate-400">
            <span>$1,450 MIN</span>
            <span className="text-amber-300">▲ YOUR BUDGET</span>
            <span>$12,000+</span>
          </div>
        </div>
        <div className="flex justify-between text-[10px] font-mono text-slate-400">
          <span>9 HOUSES · 47 BAGS</span>
          <span className="text-amber-300/80">5 CURRENCIES</span>
        </div>
      </div>
    );
  }

  if (project.id === 'blackboard') {
    return (
      <div className="w-full h-full bg-[#1a130b] px-3 pt-10 pb-3 flex flex-col">
        <div className="flex-1 rounded-lg bg-[#163327] border-2 border-amber-800/70 px-3 py-2 flex flex-col justify-between">
          <svg viewBox="0 0 240 52" className="w-full h-12">
            <path d="M16,38 Q60,8 108,30 T218,18" fill="none" stroke="#fde047" strokeWidth="2.5" strokeLinecap="round" />
            <rect x="134" y="10" width="66" height="28" rx="3" fill="none" stroke="#67e8f9" strokeWidth="1.6" strokeDasharray="4 3" />
          </svg>
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              {['#f8fafc', '#fde047', '#67e8f9', '#86efac', '#fda4af'].map((c) => (
                <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c }} />
              ))}
            </div>
            <span className="text-[9px] font-mono text-emerald-200/80">CHALK · MEMO · Ctrl+Alt+B</span>
          </div>
        </div>
      </div>
    );
  }

  if (project.id === 'tiny-break') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1b1409] via-[#111522] to-[#080b12] px-4 pt-10 pb-3 flex items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="text-[10px] font-mono text-amber-300">ZERO-BITMAP C#</div>
          <div className="text-xs font-mono text-slate-200">220×220 Transparent</div>
          <div className="text-[10px] font-mono text-slate-400">12 Procedural Pets · v2.0.0</div>
        </div>
        <svg viewBox="0 0 100 100" className="w-16 h-16 shrink-0">
          <polygon points="24,42 30,18 46,34" fill="#fbbf24" />
          <polygon points="76,42 70,18 54,34" fill="#fbbf24" />
          <ellipse cx="50" cy="60" rx="28" ry="24" fill="#f59e0b" />
          <ellipse cx="50" cy="66" rx="16" ry="13" fill="#fef3c7" />
          <circle cx="40" cy="54" r="3.2" fill="#0f172a" />
          <circle cx="60" cy="54" r="3.2" fill="#0f172a" />
          <path d="M44 63 Q50 68 56 63" stroke="#0f172a" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (project.id === 'piper-reach') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#06181a] via-[#091220] to-[#050912] px-4 pt-11 pb-3.5 flex flex-col justify-between dot-matrix">
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="text-[10px] font-mono text-emerald-300">ISAAC LAB v3.0 · NEWTON</div>
            <div className="text-xs font-mono font-bold text-white">512 Parallel Envs PPO</div>
          </div>
          <div className="grid grid-cols-4 gap-1">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className={`w-2.5 h-2.5 rounded-xs border ${
                  i % 3 === 0 ? 'bg-cyan-400/50 border-cyan-300' : 'bg-emerald-400/30 border-emerald-400/60'
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>Reach · Pick-Place · Vision · Dual-Ball</span>
          <span className="text-cyan-300">60/120 Hz</span>
        </div>
      </div>
    );
  }

  if (project.id === 'harness-lab') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#061816] via-[#091220] to-[#050912] px-4 pt-11 pb-3.5 flex flex-col justify-between dot-matrix">
        <div className="grid grid-cols-3 gap-1.5 font-mono text-[9px]">
          {[
            { name: 'CODEX', score: '94 pts', c: 'border-cyan-400/60 text-cyan-200' },
            { name: 'OPENCODE', score: '91 pts', c: 'border-emerald-400/60 text-emerald-200' },
            { name: 'CLI RUN', score: '88 pts', c: 'border-amber-400/60 text-amber-200' },
          ].map((col) => (
            <div key={col.name} className={`rounded-lg bg-slate-950/90 border px-2 py-2 text-center ${col.c}`}>
              <div className="font-bold">{col.name}</div>
              <div className="text-[8px] opacity-75 mt-0.5">WORKTREE</div>
              <div className="mt-1 text-white font-semibold">{col.score}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
          <span>TASK-CONTRACT: DENY-WINS</span>
          <span className="text-emerald-300">BUN ARENA</span>
        </div>
      </div>
    );
  }

  // Generic crisp telemetry blueprint fallback for QuickShelf / Dont Forget / Apocalypse Godot / Memory Suite
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0a1222] via-[#090d18] to-[#060911] px-4 pt-11 pb-3.5 flex flex-col justify-between dot-matrix">
      <div className="grid grid-cols-3 gap-1.5">
        {project.tech.slice(0, 3).map((t) => (
          <div
            key={t}
            className="px-2 py-2 rounded-lg bg-slate-900/90 border border-slate-700/70 text-[10px] font-mono text-slate-200 text-center truncate"
          >
            {t}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span>{project.metrics[0]?.value}</span>
        <span className="text-emerald-400">LOCAL-FIRST VERIFIED</span>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  highlightedIds = [],
  onSelectProject,
}) => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const categories: { id: ProjectCategory; label: { zh: string; en: string } }[] = [
    { id: 'all', label: { zh: '全部作品', en: 'ALL' } },
    { id: 'robotics', label: { zh: '具身机器人', en: 'ROBOTICS' } },
    { id: 'agentic', label: { zh: 'VLM & 智能体', en: 'VLM & AI' } },
    { id: 'games', label: { zh: '独立游戏', en: 'INDIE GAMES' } },
    { id: 'apps', label: { zh: '跨端应用', en: 'APPS & TOOLS' } },
    { id: 'cinema', label: { zh: 'AI 电影短片', en: 'AI CINEMA' } },
  ];

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: PROJECTS.length };
    for (const p of PROJECTS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const featured = filtered.filter((p) => p.featured);
  const regular = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-20 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 font-mono text-xs mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>{lang === 'zh' ? `PROJECT CONSTELLATION // ${PROJECTS.length} 个真实落地系统` : `PROJECT CONSTELLATION // ${PROJECTS.length} SHIPPED SYSTEMS`}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {lang === 'zh' ? '做过的项目星阵' : 'Built & Shipped Systems'}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl">
            {lang === 'zh'
              ? '从 Isaac Sim 6.2 闭环双臂 T 恤展开整叠、MuJoCo VLA、参数化 CAD 滑翔机、Qwen3.5-2B ChartQA 消融，到 AgentScope 3D 架构球、harness-lab 并行竞技场、Godot 4.7 六区香港 3D 粤语 RPG、Cocos v0.8.8 与 AI 短片——点击卡片检视档案，带「交互实验室」标签的项目可直接在网页内把玩！'
              : 'Spanning Isaac Sim 6.2 closed-loop T-shirt folding, MuJoCo VLA, parametric CAD/STL gliders, Qwen3.5-2B ChartQA LoRA, AgentScope 3D Globe, harness-lab Parallel Arena, Godot 4.7 6-district HK Cantonese RPG, Cocos v0.8.8 & AI cinema. Click any card for dossiers & live embedded labs.'}
          </p>
        </div>

        {/* Animated Category Filter Bar with layoutId sliding indicator */}
        <div className="flex flex-wrap lg:flex-nowrap gap-1.5 shrink-0">
          {categories.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  soundEngine.playTick(active ? 540 : 720);
                  setFilter(cat.id);
                }}
                className={`relative px-2.5 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap transition-colors cursor-pointer border border-transparent ${
                  active
                    ? 'text-cyan-100'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-cyan-500/20 border border-cyan-400/70 shadow-[0_0_16px_var(--accent-shadow)]"
                  />
                )}
                <span className="relative z-10">
                  {cat.label[lang]}{' '}
                  <span className={active ? 'text-cyan-300' : 'text-slate-500'}>({counts[cat.id] || 0})</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagship Bento Row (2 + 3 balanced editorial layout for 5 flagships) */}
      <AnimatePresence mode="popLayout">
      {featured.length > 0 && (
        <motion.div
          key={`feat-${filter}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className={`grid grid-cols-1 gap-5 mb-6 ${
            featured.length === 5 ? 'lg:grid-cols-6' : 'lg:grid-cols-2'
          }`}
        >
          {featured.map((p, idx) => {
            const isHighlighted = highlightedIds.includes(p.id);
            const bentoSpan =
              featured.length === 5 ? (idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2') : '';
            const compactFlagship = featured.length === 5 && idx >= 2;
            return (
              <SpotlightCard
                key={p.id}
                onClick={() => {
                  soundEngine.playConfirm();
                  onSelectProject(p);
                }}
                className={`group cursor-pointer overflow-hidden flex flex-col ${bentoSpan} ${
                  isHighlighted ? 'ring-2 ring-cyan-400/80' : ''
                }`}
              >
                {/* Visual Cover */}
                <div
                  className={`relative w-full overflow-hidden border-b border-slate-800/80 bg-slate-950 ${
                    compactFlagship ? 'h-48 sm:h-52' : 'h-56 sm:h-64'
                  }`}
                >
                  {p.coverImage ? (
                    <img
                      src={p.coverImage}
                      alt={p.title[lang]}
                      className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                        p.id === 'chartqa-lora'
                          ? 'object-contain bg-[#f8fafc] pt-10 pb-2 px-3'
                          : 'object-cover'
                      }`}
                    />
                  ) : (
                    <ProceduralCover project={p} />
                  )}
                  <div
                    className={`absolute inset-0 pointer-events-none ${
                      p.id === 'chartqa-lora'
                        ? 'bg-gradient-to-t from-[#080c15]/30 via-transparent to-[#050811]/35'
                        : 'bg-gradient-to-t from-[#080c15] via-transparent to-black/25'
                    }`}
                  />
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-mono backdrop-blur-md ${ACCENT_MAP[p.accent]}`}>
                      {p.code} · {lang === 'zh' ? '旗舰代表作' : 'FLAGSHIP'}
                    </span>
                    {p.miniLab !== 'none' && (
                      <span className="px-2.5 py-0.5 rounded-md bg-[#050811]/88 border border-cyan-400/65 text-cyan-200 text-[11px] font-mono backdrop-blur-md shadow-md flex items-center gap-1">
                        <FlaskConical className="w-3 h-3 text-cyan-300" />
                        {lang === 'zh' ? '内置交互实验室' : 'LIVE LAB'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                          {p.title[lang]}
                        </h3>
                        <p className="text-xs font-mono text-slate-400 mt-1">{p.subtitle[lang]}</p>
                      </div>
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-cyan-300 group-hover:border-cyan-400/50 transition-colors shrink-0">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-sm text-slate-300 mt-3 leading-relaxed line-clamp-3">{p.summary[lang]}</p>
                  </div>

                  {/* Metrics + Tech */}
                  <div className="space-y-3 pt-2 border-t border-slate-800/70">
                    <div
                      className={`grid grid-cols-2 gap-2 ${
                        compactFlagship ? 'sm:grid-cols-2' : 'sm:grid-cols-4'
                      }`}
                    >
                      {p.metrics.slice(0, compactFlagship ? 2 : 4).map((m, mIdx) => (
                        <div key={mIdx} className="rounded-lg bg-slate-900/70 px-2.5 py-1.5 border border-slate-800/80">
                          <div className="text-[9px] font-mono text-slate-500 truncate">{m.label[lang]}</div>
                          <div className="text-xs font-mono font-semibold text-slate-100 truncate">{m.value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {(p.liveUrl || p.githubUrl) && (
                      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/60">
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/50 text-emerald-200 text-[11px] font-mono transition-colors"
                          >
                            <Globe className="w-3 h-3" />
                            <span>{lang === 'zh' ? '在线网页' : 'Live Web'}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-[11px] font-mono transition-colors"
                          >
                            <Github className="w-3 h-3" />
                            <span>GitHub</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      )}
      </AnimatePresence>

      {/* Full Grid of Remaining Projects */}
      <AnimatePresence mode="popLayout">
      {regular.length > 0 && (
        <motion.div
          key={`reg-${filter}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {regular.map((p) => {
            const isHighlighted = highlightedIds.includes(p.id);
            return (
              <SpotlightCard
                key={p.id}
                onClick={() => {
                  soundEngine.playTick(760);
                  onSelectProject(p);
                }}
                className={`group cursor-pointer overflow-hidden flex flex-col ${
                  isHighlighted ? 'ring-2 ring-cyan-400/80' : ''
                }`}
              >
                <div className="relative h-40 w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
                  {p.coverImage ? (
                    <img
                      src={p.coverImage}
                      alt={p.title[lang]}
                      className={`w-full h-full group-hover:scale-105 transition-transform duration-500 ${
                        p.id === 'tiny-break'
                          ? 'object-contain bg-[#182235] py-1'
                          : p.id === 'foam-glider'
                          ? 'object-contain bg-[#f8fafc] pt-7 pb-1 px-2'
                          : p.id === 'bird-rush-cocos' || p.id === 'cantolife'
                          ? 'object-cover object-center'
                          : 'object-cover object-top'
                      }`}
                    />
                  ) : (
                    <ProceduralCover project={p} />
                  )}
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded border text-[10px] font-mono backdrop-blur-md ${ACCENT_MAP[p.accent]}`}>
                      {p.code}
                    </span>
                    {p.miniLab !== 'none' ? (
                      <span className="px-2 py-0.5 rounded bg-[#050811]/88 border border-cyan-400/65 text-cyan-200 text-[10px] font-mono backdrop-blur-md shadow-md flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-cyan-300" />
                        {lang === 'zh' ? '可交互' : 'INTERACTIVE'}
                      </span>
                    ) : p.repoVisibility === 'public' ? (
                      <span className="px-2 py-0.5 rounded bg-[#050811]/88 border border-emerald-400/60 text-emerald-300 text-[10px] font-mono shadow-md flex items-center gap-1">
                        <Github className="w-2.5 h-2.5" /> Public
                      </span>
                    ) : p.repoVisibility === 'private' ? (
                      <span className="px-2 py-0.5 rounded bg-[#050811]/88 border border-slate-700 text-slate-300 text-[10px] font-mono shadow-md flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" /> GitHub
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-[#050811]/88 border border-slate-700 text-slate-200 text-[10px] font-mono shadow-md flex items-center gap-1">
                        <Github className="w-2.5 h-2.5" /> Local
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors leading-snug">
                        {p.title[lang]}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 shrink-0 mt-0.5 transition-colors" />
                    </div>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{p.summary[lang]}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800/70">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-slate-500">{p.metrics[0]?.label[lang]}</span>
                      <span className="text-emerald-300 font-semibold">{p.metrics[0]?.value}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {p.tech.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {(p.liveUrl || p.githubUrl) && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-800/60">
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/50 text-emerald-200 text-[10px] font-mono transition-colors"
                          >
                            <Globe className="w-2.5 h-2.5" />
                            <span>{lang === 'zh' ? '在线网页' : 'Live'}</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                        {p.extraLinks
                          ?.filter((l) => l.kind === 'live')
                          .map((l) => (
                            <a
                              key={l.url}
                              href={l.url}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/45 text-cyan-200 text-[10px] font-mono transition-colors"
                            >
                              <Globe className="w-2.5 h-2.5" />
                              <span>{l.label[lang]}</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          ))}
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-[10px] font-mono transition-colors"
                          >
                            <Github className="w-2.5 h-2.5" />
                            <span>GitHub</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
};
