import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Command,
  FileText,
  Github,
  MapPin,
  Sparkles,
  Terminal,
  Cpu,
} from 'lucide-react';
import { Lang, PROFILE, ProjectItem, PROJECTS } from './data/portfolioData';
import { NavbarHUD } from './components/NavbarHUD';
import { RoboticsHeroCanvas } from './components/RoboticsHeroCanvas';
import { ProjectsSection } from './components/ProjectsSection';
import { HardwareLabSection } from './components/HardwareLabSection';
import { SkillTelemetrySection } from './components/SkillTelemetrySection';
import { ProjectModal } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { CVModal } from './components/CVModal';
import {
  AccentTheme,
  AmbientConstellation,
  CountUpNumber,
  MagneticWrapper,
  ScrambleText,
  TelemetryMarquee,
} from './components/InteractiveFX';
import { soundEngine } from './utils/sound';

export function App() {
  const [lang, setLang] = useState<Lang>('zh');
  const [accent, setAccent] = useState<AccentTheme>('cyan');
  const [soundOn, setSoundOn] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [highlightedProjectIds, setHighlightedProjectIds] = useState<string[]>([]);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [cursorSpot, setCursorSpot] = useState({ x: -500, y: -500 });

  useEffect(() => {
    document.documentElement.setAttribute('data-accent', accent);
  }, [accent]);

  // Global keyboard shortcuts: Ctrl/Cmd+K for Command Palette, ` for Terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundEngine.playTick(760);
        setCmdOpen((v) => !v);
        setTermOpen(false);
      } else if (
        e.key === '`' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        soundEngine.playTick(820);
        setTermOpen((v) => !v);
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Subtle ambient cursor glow across viewport
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setCursorSpot({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
  };

  const openProjectById = (id: string) => {
    const found = PROJECTS.find((p) => p.id === id);
    if (found) setSelectedProject(found);
  };

  return (
    <div className="min-h-screen bg-[#05070C] text-[#E6EDF7] relative overflow-x-clip">
      {/* Ambient Grid + Interactive Constellation + Reactive Cursor Aura */}
      <div className="fixed inset-0 telemetry-grid pointer-events-none opacity-65" />
      <AmbientConstellation accent={accent} />
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(620px circle at ${cursorSpot.x}px ${cursorSpot.y}px, var(--accent-aura), transparent 65%)`,
        }}
      />

      {/* Top Floating HUD */}
      <NavbarHUD
        lang={lang}
        accent={accent}
        onChangeAccent={setAccent}
        onToggleLang={() => setLang((l) => (l === 'zh' ? 'en' : 'zh'))}
        onOpenCommand={() => setCmdOpen(true)}
        onOpenTerminal={() => setTermOpen(true)}
        onOpenCV={() => setCvOpen(true)}
        soundOn={soundOn}
        onToggleSound={toggleSound}
      />

      {/* Main Content */}
      <main className="relative z-10">
        {/* HERO: Interactive PiPER Dual-Arm Kinematics Workcell + Identity */}
        <section
          id="workcell"
          className="pt-24 pb-16 sm:pt-28 sm:pb-20 px-4 sm:px-6 max-w-7xl mx-auto"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Engineering Intro */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/35 text-xs font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <ScrambleText text="HKU ELECTRONIC ENGINEERING" className="text-cyan-300" />
                <span className="text-slate-600">•</span>
                <ScrambleText text="ROBOTICS & VLA" className="text-amber-300" durationMs={640} />
              </div>

              <div className="space-y-3">
                <div className="text-xs font-mono tracking-[0.16em] text-slate-400 uppercase flex flex-wrap items-center gap-x-2 gap-y-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>{lang === 'zh' ? '香港 · HKU' : 'Hong Kong · HKU'}</span>
                  <span className="text-slate-600">//</span>
                  <span className="text-slate-300">@{PROFILE.handle}</span>
                </div>
                <h1 className="text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold tracking-tight leading-[1.12]">
                  <span className="text-white block">{lang === 'zh' ? '黄宇辰' : 'Yuchen Huang'}</span>
                  <span className="text-telemetry-gradient block mt-1.5 text-2xl sm:text-3xl xl:text-[2.15rem] font-bold leading-snug">
                    {PROFILE.heroHeadline[lang]}
                  </span>
                </h1>
              </div>

              <p className="text-sm sm:text-base text-slate-300/90 leading-relaxed max-w-xl">
                {PROFILE.heroBio[lang]}
              </p>

              {/* Magnetic Action CTA Cluster */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticWrapper strength={0.22}>
                  <a
                    href="#projects"
                    onClick={() => soundEngine.playConfirm()}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-semibold text-sm shadow-[0_10px_30px_-10px_var(--accent-shadow)] transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>{lang === 'zh' ? `探索 ${PROJECTS.length} 个交互项目` : `Explore ${PROJECTS.length} Projects`}</span>
                    <ArrowDown className="w-4 h-4" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper strength={0.2}>
                  <button
                    onClick={() => {
                      soundEngine.playConfirm();
                      setCvOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-cyan-400/60 text-sm font-mono text-slate-100 transition-all cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-cyan-400" />
                    <span>{lang === 'zh' ? '检视最新 CV' : 'Inspect CV'}</span>
                  </button>
                </MagneticWrapper>

                <MagneticWrapper strength={0.2}>
                  <button
                    onClick={() => {
                      soundEngine.playTick(820);
                      setTermOpen(true);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-emerald-400/60 text-sm font-mono text-emerald-300 transition-all cursor-pointer"
                  >
                    <Terminal className="w-4 h-4" />
                    <span>{lang === 'zh' ? '终端模式' : 'Shell'}</span>
                  </button>
                </MagneticWrapper>
              </div>

              {/* Compact Verified Telemetry Metrics with Roll-Up Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
                <div className="rounded-xl bg-slate-950/75 border border-slate-800/90 hover:border-cyan-500/40 px-3 py-2.5 font-mono transition-colors">
                  <div className="text-[10px] text-slate-500">{lang === 'zh' ? '仿真与真机' : 'ROBOTICS'}</div>
                  <div className="text-sm font-bold mt-0.5 text-cyan-300">Isaac + MuJoCo</div>
                  <div className="text-[10px] text-slate-400 truncate">3 Public PiPER Repos</div>
                </div>
                <div className="rounded-xl bg-slate-950/75 border border-slate-800/90 hover:border-amber-500/40 px-3 py-2.5 font-mono transition-colors">
                  <div className="text-[10px] text-slate-500">{lang === 'zh' ? '产业实习' : 'INTERNSHIPS'}</div>
                  <div className="text-sm font-bold mt-0.5 text-amber-300">
                    <CountUpNumber value={3} suffix=" Hardware" />
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">Medical · FPGA · CAD</div>
                </div>
                <div className="rounded-xl bg-slate-950/75 border border-slate-800/90 hover:border-emerald-500/40 px-3 py-2.5 font-mono transition-colors">
                  <div className="text-[10px] text-slate-500">{lang === 'zh' ? '落地作品' : 'SHIPPED'}</div>
                  <div className="text-sm font-bold mt-0.5 text-emerald-300">
                    <CountUpNumber value={PROJECTS.length} suffix=" Builds" />
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">{PROFILE.githubStats.totalRepos} GitHub Repos</div>
                </div>
                <div className="rounded-xl bg-slate-950/75 border border-slate-800/90 hover:border-violet-500/40 px-3 py-2.5 font-mono transition-colors">
                  <div className="text-[10px] text-slate-500">{lang === 'zh' ? '工程验证' : 'VERIFIED'}</div>
                  <div className="text-sm font-bold mt-0.5 text-violet-300">
                    <CountUpNumber value={2300} suffix="+ Checks" />
                  </div>
                  <div className="text-[10px] text-slate-400 truncate">Unit / E2E / Smoke</div>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive Live Robotics IK Digital Twin */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <RoboticsHeroCanvas lang={lang} />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-mono text-slate-400">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  {lang === 'zh'
                    ? '灵感源自 HKU Emerge Robotics 真实 AgileX PiPER Isaac Sim 工作台'
                    : 'Inspired by HKU Emerge Robotics AgileX PiPER Isaac Sim Digital Twin'}
                </span>
                <button
                  onClick={() => openProjectById('piper-robotics')}
                  className="text-cyan-300 hover:underline cursor-pointer"
                >
                  {lang === 'zh' ? '查看真实仿真图 →' : 'View real renders ->'}
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Infinite Hardware & AI Telemetry Ticker Marquee */}
        <TelemetryMarquee />

        {/* PROJECTS CONSTELLATION */}
        <ProjectsSection
          lang={lang}
          highlightedIds={highlightedProjectIds}
          onSelectProject={(p) => setSelectedProject(p)}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-amber-500/35 to-transparent" />
        </div>

        {/* HARDWARE & EXPERIENCE OSCILLOSCOPE LAB */}
        <HardwareLabSection lang={lang} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-emerald-500/35 to-transparent" />
        </div>

        {/* SKILL RADAR & GITHUB TELEMETRY */}
        <SkillTelemetrySection
          lang={lang}
          onHighlightProjects={(ids) => setHighlightedProjectIds(ids)}
          onSelectProjectById={openProjectById}
          onOpenCV={() => setCvOpen(true)}
          onOpenTerminal={() => setTermOpen(true)}
        />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-[#04060B]/95 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="text-cyan-300 font-bold">YUCHEN HUANG // 黄宇辰</span>
            <span>•</span>
            <span>HKU Electronic Engineering</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setCmdOpen(true)}
              className="inline-flex items-center gap-1 hover:text-cyan-300 cursor-pointer"
            >
              <Command className="w-3.5 h-3.5" /> Ctrl+K
            </button>
            <button
              onClick={() => setTermOpen(true)}
              className="inline-flex items-center gap-1 hover:text-emerald-300 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5" /> Shell (`)
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <Github className="w-3.5 h-3.5" /> @{PROFILE.handle}
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Overlays */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={cmdOpen}
        lang={lang}
        onClose={() => setCmdOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
        onOpenCV={() => setCvOpen(true)}
        onOpenTerminal={() => setTermOpen(true)}
        onToggleLang={() => setLang((l) => (l === 'zh' ? 'en' : 'zh'))}
        onToggleSound={toggleSound}
      />

      <InteractiveTerminal
        open={termOpen}
        lang={lang}
        onClose={() => setTermOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
        onOpenCV={() => setCvOpen(true)}
        onSetLang={(l) => setLang(l)}
      />

      <CVModal
        open={cvOpen}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'zh' ? 'en' : 'zh'))}
        onClose={() => setCvOpen(false)}
      />
    </div>
  );
}

export default App;
