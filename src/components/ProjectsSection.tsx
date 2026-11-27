import React, { useMemo, useState } from 'react';
import { ArrowUpRight, FlaskConical, Github, Lock, Sparkles, Layers } from 'lucide-react';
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
          <span>React + Fastify + SQLite · PORT 5189</span>
          <span className="text-emerald-300">Phase 4.6 Verified</span>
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
          <div className="text-[10px] font-mono text-slate-400">6 Procedural Pets</div>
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
    { id: 'agentic', label: { zh: '智能体 & 工具', en: 'AGENTIC AI' } },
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
            <span>{lang === 'zh' ? 'PROJECT CONSTELLATION // 14 个真实落地系统' : 'PROJECT CONSTELLATION // 14 SHIPPED SYSTEMS'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {lang === 'zh' ? '做过的项目星阵' : 'Built & Shipped Systems'}
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl">
            {lang === 'zh'
              ? '从 NVIDIA Isaac Sim 双臂机器人仿真、HKU 智能体毕设、零框架策略游戏到跨端 App 与 AI 短片——点击任意卡片检视完整架构，带「交互实验室」标签的项目可直接在网页内把玩！'
              : 'Spanning NVIDIA Isaac Sim bimanual robotics, AgentScope FYP, zero-dep strategy games, cross-platform local-first apps, and AI short cinema. Click any card for full dossiers & live embedded micro-labs.'}
          </p>
        </div>

        {/* Category Filter Bar */}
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
                className={`px-2.5 py-1.5 rounded-lg font-mono text-[11px] whitespace-nowrap transition-all cursor-pointer border ${
                  active
                    ? 'bg-cyan-500/20 border-cyan-400/70 text-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.2)]'
                    : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {cat.label[lang]}{' '}
                <span className={active ? 'text-cyan-300' : 'text-slate-500'}>({counts[cat.id] || 0})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Flagship Bento Row */}
      {featured.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
          {featured.map((p) => {
            const isHighlighted = highlightedIds.includes(p.id);
            return (
              <SpotlightCard
                key={p.id}
                onClick={() => {
                  soundEngine.playConfirm();
                  onSelectProject(p);
                }}
                className={`group cursor-pointer overflow-hidden flex flex-col ${
                  isHighlighted ? 'ring-2 ring-cyan-400/80' : ''
                }`}
              >
                {/* Visual Cover */}
                <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
                  {p.coverImage ? (
                    <img
                      src={p.coverImage}
                      alt={p.title[lang]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <ProceduralCover project={p} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080c15] via-transparent to-black/25 pointer-events-none" />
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
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {p.metrics.slice(0, 4).map((m, idx) => (
                        <div key={idx} className="rounded-lg bg-slate-900/70 px-2.5 py-1.5 border border-slate-800/80">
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
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}

      {/* Full Grid of Remaining Projects */}
      {regular.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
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
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </section>
  );
};
