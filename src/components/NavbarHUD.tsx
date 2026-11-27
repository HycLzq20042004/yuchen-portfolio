import React, { useEffect, useState } from 'react';
import { Command, FileText, Terminal, Volume2, VolumeX, Globe, Github } from 'lucide-react';
import { Lang, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface NavbarHUDProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenCommand: () => void;
  onOpenTerminal: () => void;
  onOpenCV: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
}

export const NavbarHUD: React.FC<NavbarHUDProps> = ({
  lang,
  onToggleLang,
  onOpenCommand,
  onOpenTerminal,
  onOpenCV,
  soundOn,
  onToggleSound,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [clock, setClock] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-GB', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  const navItems = [
    { href: '#workcell', label: lang === 'zh' ? '双臂仿真台' : 'WORKCELL' },
    { href: '#projects', label: lang === 'zh' ? '项目星阵' : 'PROJECTS' },
    { href: '#hardware', label: lang === 'zh' ? '硬件与经历' : 'LAB & EXP' },
    { href: '#skills', label: lang === 'zh' ? '技能与 GitHub' : 'TELEMETRY' },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05070C]/95 backdrop-blur-2xl border-b border-slate-800/90 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.92)]'
          : 'bg-[#05070C]/65 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left Identity Monogram */}
        <a
          href="#workcell"
          onClick={() => soundEngine.playTick(720)}
          className="flex items-center gap-3 group shrink-0"
        >
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-cyan-500/20 to-amber-500/20 border border-cyan-400/40 flex items-center justify-center font-mono font-bold text-sm text-cyan-300 group-hover:border-cyan-300 transition-colors">
            YH
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-400">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-ring" />
            </span>
          </div>
          <div className="hidden sm:block leading-tight">
            <div className="text-xs font-mono tracking-[0.18em] text-slate-200 font-semibold">
              {lang === 'zh' ? '黄宇辰 // YUCHEN' : 'YUCHEN HUANG'}
            </div>
            <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1.5">
              <span className="text-cyan-400">HKU·EE</span>
              <span>•</span>
              <span>HKT {clock}</span>
            </div>
          </div>
        </a>

        {/* Center Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 border border-slate-800/90 rounded-full px-2 py-1 backdrop-blur-md">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => soundEngine.playTick(640)}
              className="px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider text-slate-300 hover:text-cyan-300 hover:bg-cyan-500/10 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            onClick={() => {
              soundEngine.playTick(760);
              onOpenCommand();
            }}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-700/80 hover:border-cyan-400/60 text-xs font-mono text-slate-300 hover:text-cyan-200 transition-all cursor-pointer"
            title="Command Palette (Ctrl+K)"
          >
            <Command className="w-3.5 h-3.5 text-cyan-400" />
            <span>{lang === 'zh' ? '指令面板' : 'CMD'}</span>
            <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-slate-800 text-slate-400 border border-slate-700">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={() => {
              soundEngine.playTick(800);
              onOpenTerminal();
            }}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/80 hover:border-emerald-400/60 text-slate-300 hover:text-emerald-300 transition-all cursor-pointer"
            title={lang === 'zh' ? '交互式终端 (~)' : 'Interactive Terminal (~)'}
          >
            <Terminal className="w-4 h-4" />
          </button>

          <button
            onClick={onToggleSound}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              soundOn
                ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-300'
                : 'bg-slate-900/80 border-slate-700/80 text-slate-400 hover:text-slate-200'
            }`}
            title={lang === 'zh' ? '硬件触感音效开关' : 'Toggle Tactile UI Synth Audio'}
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              soundEngine.playTick(700);
              onToggleLang();
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-700/80 hover:border-amber-400/60 text-xs font-mono text-slate-200 hover:text-amber-300 transition-all cursor-pointer"
            title="Switch Language / 切换语言"
          >
            <Globe className="w-3.5 h-3.5 text-amber-400" />
            <span>{lang === 'zh' ? 'EN' : '中'}</span>
          </button>

          <button
            onClick={() => {
              soundEngine.playConfirm();
              onOpenCV();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 border border-cyan-400/50 hover:border-cyan-300 text-xs font-mono font-semibold text-cyan-200 hover:text-white transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => soundEngine.playTick(680)}
            className="hidden sm:flex p-2 rounded-lg bg-slate-900/80 border border-slate-700/80 hover:border-slate-500 text-slate-300 hover:text-white transition-all"
            title="GitHub @HycLzq20042004"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>
      {/* Scroll Telemetry Progress Rail */}
      <div className="h-[2px] w-full bg-slate-900/60 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-400 transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
};
