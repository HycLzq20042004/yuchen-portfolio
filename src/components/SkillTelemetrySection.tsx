import React, { useState } from 'react';
import { Check, Copy, ExternalLink, FileText, Github, Mail, Radar, Terminal } from 'lucide-react';
import { Lang, PROFILE, PROJECTS, SKILL_DOMAINS, SkillDomain } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { CountUpNumber } from './InteractiveFX';
import { soundEngine } from '../utils/sound';

interface SkillTelemetrySectionProps {
  lang: Lang;
  onHighlightProjects: (ids: string[]) => void;
  onSelectProjectById: (id: string) => void;
  onOpenCV: () => void;
  onOpenTerminal: () => void;
}

export const SkillTelemetrySection: React.FC<SkillTelemetrySectionProps> = ({
  lang,
  onHighlightProjects,
  onSelectProjectById,
  onOpenCV,
  onOpenTerminal,
}) => {
  const [activeDomain, setActiveDomain] = useState<SkillDomain>(SKILL_DOMAINS[0]);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSelectDomain = (d: SkillDomain) => {
    soundEngine.playTick(720);
    setActiveDomain(d);
    onHighlightProjects(d.linkedProjectIds);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    soundEngine.playConfirm();
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  // Compute SVG Hexagon Radar polygon coordinates
  const cx = 150;
  const cy = 140;
  const maxR = 96;
  const N = SKILL_DOMAINS.length;

  const getPoint = (index: number, ratio: number) => {
    const angle = -Math.PI / 2 + (index * Math.PI * 2) / N;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio,
    };
  };

  const dataPolygon = SKILL_DOMAINS.map((d, i) => {
    const pt = getPoint(i, d.score / 100);
    return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
  }).join(' ');

  // Real 2026 shipping timeline milestones from actual repo dates (Jun -> Dec 2026)
  const buildTimeline = [
    { month: '2026.07', label: '10+ Shipped Apps: QuickShelf, TinyBreak, Hajimi, Blackboard, LA VITRINE, Dont Forget, Apocalypse Godot', intensity: 5 },
    { month: '2026.08', label: 'Tuodao Medical >90°C Thermal & SDI Wrap · Tiled War Maps', intensity: 4 },
    { month: '2026.10', label: 'Oaths of the Shattered Lands · Isaac Sim PiPER Workcell', intensity: 5 },
    { month: '2026.11', label: 'Qwen3.5-2B ChartQA LoRA (76.48%→83.24%, MIT) · 8:00 AM AI Short Film · Personal Intel Hub · VLA π₀.₅', intensity: 5 },
    { month: '2026.12', label: 'PiPER v2 T-Shirt Fold · CantoLife v7.0 (Godot 4.7 · 6 HK 3D Districts + ASR) · Bird Rush Cocos v0.8.8 (1,812 Tiles) · Harness Lab · PaperWing CAD/STL · VoteHub · TinyBreak v2.4.0', intensity: 5 },
  ];

  return (
    <section id="skills" className="py-20 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 font-mono text-xs mb-3">
          <Radar className="w-3.5 h-3.5" />
          <span>{lang === 'zh' ? 'CAPABILITY RADAR & GITHUB TELEMETRY' : 'CAPABILITY RADAR & GITHUB TELEMETRY'}</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {lang === 'zh' ? '全栈能力雷达与 GitHub 工程脉冲' : 'Engineering Matrix & GitHub Pulse'}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Radar + Domain Skills */}
        <SpotlightCard tilt={false} className="lg:col-span-7 p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Interactive SVG Radar */}
            <div className="md:col-span-6 flex flex-col items-center">
              <svg viewBox="0 0 300 280" className="w-full max-w-[290px] overflow-visible">
                {/* Concentric Hex Grids */}
                {[0.33, 0.66, 1].map((r) => {
                  const pts = SKILL_DOMAINS.map((_, i) => {
                    const p = getPoint(i, r);
                    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                  }).join(' ');
                  return (
                    <polygon
                      key={r}
                      points={pts}
                      fill="none"
                      stroke="rgba(148,163,184,0.18)"
                      strokeWidth="1"
                    />
                  );
                })}
                {/* Spokes */}
                {SKILL_DOMAINS.map((_, i) => {
                  const p = getPoint(i, 1);
                  return (
                    <line
                      key={i}
                      x1={cx}
                      y1={cy}
                      x2={p.x}
                      y2={p.y}
                      stroke="rgba(148,163,184,0.16)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Filled Capability Shape */}
                <polygon
                  points={dataPolygon}
                  fill="rgba(34,211,238,0.18)"
                  stroke="#22d3ee"
                  strokeWidth="2"
                />

                {/* Interactive Vertices */}
                {SKILL_DOMAINS.map((d, i) => {
                  const pt = getPoint(i, d.score / 100);
                  const lbl = getPoint(i, 1.24);
                  const isActive = activeDomain.id === d.id;
                  return (
                    <g
                      key={d.id}
                      onClick={() => handleSelectDomain(d)}
                      onMouseEnter={() => handleSelectDomain(d)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? 7 : 4.5}
                        fill={d.color}
                        stroke="#05070c"
                        strokeWidth="2"
                      />
                      {isActive && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={13}
                          fill="none"
                          stroke={d.color}
                          strokeOpacity="0.55"
                          strokeWidth="1.5"
                        />
                      )}
                      <text
                        x={lbl.x}
                        y={lbl.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill={isActive ? '#ffffff' : '#94a3b8'}
                        fontSize="10"
                        fontFamily="JetBrains Mono, Noto Sans SC, sans-serif"
                        fontWeight={isActive ? '700' : '500'}
                      >
                        {d.name[lang]}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <div className="text-[11px] font-mono text-slate-500 mt-1">
                {lang === 'zh' ? '悬停或点击顶点探索对应技术栈与项目' : 'Hover or click any vertex to inspect stack & linked builds'}
              </div>
            </div>

            {/* Active Domain Detail */}
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <div className="text-[10px] font-mono text-slate-400 uppercase">ACTIVE DOMAIN</div>
                  <h3 className="text-xl font-bold text-white" style={{ color: activeDomain.color }}>
                    {activeDomain.name[lang]}
                  </h3>
                </div>
                <div className="font-mono text-2xl font-bold text-white">
                  {activeDomain.score}
                  <span className="text-xs text-slate-500">/100</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeDomain.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-xs font-mono text-slate-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Linked Projects Jump Chips */}
              <div className="space-y-2 pt-2 border-t border-slate-800/80">
                <div className="text-[10px] font-mono text-slate-400 uppercase">
                  {lang === 'zh' ? '关联落地项目（点击直达）' : 'LINKED SHIPPED PROJECTS'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeDomain.linkedProjectIds.map((pid) => {
                    const proj = PROJECTS.find((p) => p.id === pid);
                    if (!proj) return null;
                    return (
                      <button
                        key={pid}
                        onClick={() => {
                          soundEngine.playConfirm();
                          onSelectProjectById(pid);
                        }}
                        className="px-2.5 py-1 rounded-md bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/40 text-xs font-mono text-cyan-200 transition-colors cursor-pointer"
                      >
                        {proj.code} · {proj.title[lang].split('·')[0].trim()}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* Right: GitHub & Contact Command Card */}
        <SpotlightCard tilt={false} className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-white">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-mono">@{PROFILE.handle}</div>
                  <div className="text-xs text-slate-400">GitHub Engineering Footprint</div>
                </div>
              </div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-cyan-300"
              >
                <span>Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Real Stats Trio with Roll-Up Counters */}
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 font-mono">
                <div className="text-xl font-bold text-cyan-300">
                  <CountUpNumber value={PROFILE.githubStats.totalRepos} />
                </div>
                <div className="text-[10px] text-slate-400">
                  {lang === 'zh' ? 'GitHub 仓库' : 'GitHub Repos'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 font-mono">
                <div className="text-xl font-bold text-amber-300">
                  <CountUpNumber value={PROJECTS.length} />
                </div>
                <div className="text-[10px] text-slate-400">
                  {lang === 'zh' ? '落地系统' : 'Shipped Apps'}
                </div>
              </div>
              <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 font-mono">
                <div className="text-xl font-bold text-emerald-300">
                  <CountUpNumber value={2300} suffix="+" />
                </div>
                <div className="text-[10px] text-slate-400">
                  {lang === 'zh' ? '自动化用例' : 'Auto Checks'}
                </div>
              </div>
            </div>

            {/* Language Distribution Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>{lang === 'zh' ? '多语言工程分布' : 'MULTI-LANGUAGE DISTRIBUTION'}</span>
                <span>2026</span>
              </div>
              <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-900">
                {PROFILE.githubStats.languages.map((l) => (
                  <div
                    key={l.name}
                    style={{ width: `${l.pct}%`, backgroundColor: l.color }}
                    title={`${l.name}: ${l.pct}%`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] font-mono text-slate-400">
                {PROFILE.githubStats.languages.map((l) => (
                  <span key={l.name} className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
                    {l.name} ({l.pct}%)
                  </span>
                ))}
              </div>
            </div>

            {/* Authentic 2026 Build Velocity Strip */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] font-mono text-slate-500 uppercase">
                {lang === 'zh' ? '2026 真实密集交付脉冲' : '2026 VERIFIED BUILD VELOCITY'}
              </div>
              <div className="space-y-1.5">
                {buildTimeline.map((b) => (
                  <div key={b.month} className="flex items-start gap-2.5 text-[11px]">
                    <span className="font-mono text-cyan-400 shrink-0">{b.month}</span>
                    <div className="flex gap-0.5 mt-1 shrink-0">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`w-1.5 h-2.5 rounded-xs ${
                            i < b.intensity ? 'bg-emerald-400' : 'bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-slate-300 leading-snug">{b.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Direct Contact Actions */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-2">
            <button
              onClick={copyEmail}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/50 text-xs font-mono text-cyan-200 cursor-pointer transition-colors"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? (lang === 'zh' ? '已复制邮箱' : 'Email Copied!') : PROFILE.email}</span>
            </button>
            <button
              onClick={() => {
                soundEngine.playConfirm();
                onOpenCV();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-amber-400" />
              <span>CV</span>
            </button>
            <button
              onClick={() => {
                soundEngine.playTick(760);
                onOpenTerminal();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-emerald-300 cursor-pointer"
              title="Open Terminal"
            >
              <Terminal className="w-3.5 h-3.5" />
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200"
              title="Send Email"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
};
