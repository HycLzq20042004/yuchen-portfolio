import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Box, Github, Globe, Menu, Search, SlidersHorizontal, Terminal, Volume2, VolumeX, X } from 'lucide-react';
import { Lang, PROFILE } from '../data/portfolioData';
import type { AccentTheme } from './InteractiveFX';
import { soundEngine } from '../utils/sound';

interface NavbarHUDProps {
  lang: Lang;
  accent: AccentTheme;
  inMarkets: boolean;
  onChangeAccent: (a: AccentTheme) => void;
  onToggleLang: () => void;
  onOpenCommand: () => void;
  onOpenTerminal: () => void;
  onOpenCV: () => void;
  soundOn: boolean;
  onToggleSound: () => void;
}

const sections = [
  { id: 'workcell', zh: '首页', en: 'Home' },
  { id: 'projects', zh: '项目', en: 'Projects' },
  { id: 'markets', zh: '证券库', en: 'Markets' },
  { id: 'hardware', zh: '经历', en: 'Experience' },
  { id: 'skills', zh: '技能', en: 'Skills' },
];
const themes = [
  { id: 'amber', color: '#ff793d', zh: '琥珀橙', en: 'Amber' },
  { id: 'cyan', color: '#46d6ef', zh: '冰蓝', en: 'Cyan' },
  { id: 'emerald', color: '#41d5a0', zh: '翡翠绿', en: 'Emerald' },
] as const;

export function NavbarHUD({ lang, accent, inMarkets, onChangeAccent, onToggleLang, onOpenCommand,
  onOpenTerminal, onOpenCV, soundOn, onToggleSound }: NavbarHUDProps) {
  const zh = lang === 'zh';
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState('workcell');
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (inMarkets) return;
    const anchors = sections.map(item => document.getElementById(item.id)).filter(el => el !== null);
    let frame = 0;
    const update = () => {
      frame = 0;
      const active = anchors.filter(el => el.getBoundingClientRect().top <= 110).at(-1);
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setSection(bottom ? 'skills' : active?.id || 'workcell');
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [inMarkets]);

  useEffect(() => {
    if (!menuOpen) return;
    const dismiss = (e: Event) => {
      if (!menu.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const links = sections.map(s => (
    <a key={s.id} href={'#' + s.id}
      aria-current={(inMarkets ? 'markets' : section) === s.id ? 'page' : undefined}
      onClick={() => { setMenuOpen(false); soundEngine.playTick(640); }}>
      {s[lang]}
    </a>
  ));

  return (
    <header className="site-header">
      <div className="folio-width header-inner">
        <a href="#workcell" className="folio-brand" aria-label="Yuchen Huang">
          <Box size={29} strokeWidth={2.4}/> Yuchen Huang
        </a>
        <nav className="primary-nav" aria-label={zh ? '主导航' : 'Navigation'}>{links}</nav>
        <div className="nav-actions">
          <button className="nav-icon nav-search" title={zh ? '搜索与指令 (Ctrl+K)' : 'Commands (Ctrl+K)'} onClick={onOpenCommand}>
            <Search size={17}/><kbd>Ctrl K</kbd>
          </button>
          <a className="nav-icon nav-github" href={PROFILE.githubUrl} target="_blank" rel="noreferrer" title="GitHub"><Github size={18}/></a>
          <button className="nav-icon nav-language" title="English / 中文" onClick={onToggleLang}>
            <Globe size={16}/>{zh ? 'EN' : '中'}
          </button>
          <button className="nav-cv" onClick={onOpenCV}>{zh ? '简历' : 'CV'}<ArrowUpRight size={15}/></button>
          <div className="nav-more" ref={menu}>
            <button ref={toggle} className="nav-icon" aria-expanded={menuOpen}
              aria-label={zh ? '菜单与偏好设置' : 'Menu and preferences'} onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={20}/> : <><Menu className="nav-mobile" size={21}/><SlidersHorizontal className="nav-desktop" size={17}/></>}
            </button>
            {menuOpen && <div className="nav-popover">
              <nav className="nav-mobile">{links}</nav>
              <button className="nav-mobile" onClick={() => { setMenuOpen(false); onOpenCommand(); }}>
                <Search size={16}/>{zh ? '搜索与指令' : 'Commands'}<kbd>Ctrl K</kbd>
              </button>
              <button onClick={() => { setMenuOpen(false); onOpenTerminal(); }}>
                <Terminal size={16}/>{zh ? '交互终端' : 'Terminal'}<kbd>`</kbd>
              </button>
              <button onClick={onToggleSound} aria-pressed={soundOn}>
                {soundOn ? <Volume2 size={16}/> : <VolumeX size={16}/>}
                {zh ? '操作音效' : 'Sound'}<small>{soundOn ? 'ON' : 'OFF'}</small>
              </button>
              <a className="nav-mobile" href={PROFILE.githubUrl} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a>
              <div className="theme-options">
                <span>{zh ? '主题色' : 'Accent'}</span>
                {themes.map(theme => <button key={theme.id} onClick={() => onChangeAccent(theme.id)}
                  title={theme[lang]} aria-pressed={theme.id === accent} style={{ color: theme.color }}><i/></button>)}
              </div>
            </div>}
          </div>
        </div>
      </div>
    </header>
  );
}
