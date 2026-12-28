import { Activity, lazy, Suspense, useEffect, useLayoutEffect, useState } from 'react';
import { ArrowUp, Github, Terminal } from 'lucide-react';
import { Lang, PROFILE, ProjectItem, PROJECTS } from './data/portfolioData';
import { marketRoute, Ticker } from './data/market';
import { NavbarHUD } from './components/NavbarHUD';
import { PortfolioIntro } from './components/PortfolioIntro';
import { MarketStrip } from './components/MarketStrip';
import { ProjectsSection } from './components/ProjectsSection';
import { HardwareLabSection } from './components/HardwareLabSection';
import { SkillTelemetrySection } from './components/SkillTelemetrySection';
import { ProjectModal, type ProjectView } from './components/ProjectModal';
import { CommandPalette } from './components/CommandPalette';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { CVModal } from './components/CVModal';
import type { AccentTheme } from './components/InteractiveFX';
import { soundEngine } from './utils/sound';
import './portfolio.css';

const MarketLab = lazy(() => import('./components/MarketLab'));

function projectRoute(): { project: ProjectItem; view: ProjectView } | null {
  const [section, id, tab] = location.hash.split('/');
  if (section !== '#projects' || !id) return null;
  const project = PROJECTS.find(p => p.id === id);
  if (!project) return null;
  const view = tab === 'simulation' && project.miniLab === 'piper-rgbd' ? 'simulation' :
    tab === 'lab' && project.miniLab !== 'none' ? 'lab' : 'overview';
  return { project, view };
}

function projectHash(project: ProjectItem, view: ProjectView) {
  return '#projects/' + project.id + (view === 'overview' ? '' : '/' + view);
}

export function App() {
  const [lang, setLang] = useState<Lang>('zh');
  const [accent, setAccent] = useState<AccentTheme>('amber');
  const [soundOn, setSoundOn] = useState(false);
  const [selectedProject, setSelectedProject] = useState(projectRoute);
  const [highlightedProjectIds, setHighlightedProjectIds] = useState<string[]>([]);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [market, setMarket] = useState(() => marketRoute(location.hash));
  const inMarkets = !!market;

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = (inMarkets ? (lang === 'zh' ? '证券库 · ' : 'Market Lab · ') : '') +
      'Yuchen Huang 黄宇辰 — Robotics & Interactive Systems';
  }, [accent, lang, inMarkets]);

  useEffect(() => {
    const changePage = () => {
      setMarket(marketRoute(location.hash));
      setSelectedProject(projectRoute());
      setCvOpen(false);
      setTermOpen(false);
      setCmdOpen(false);
    };
    window.addEventListener('hashchange', changePage);
    return () => window.removeEventListener('hashchange', changePage);
  }, []);

  useLayoutEffect(() => {
    // A deep link can arrive before its React section is mounted.
    if (!inMarkets && typeof history.state?.portfolioScroll === 'number') {
      window.scrollTo({ top: history.state.portfolioScroll, behavior: 'instant' });
      return;
    }
    const target = !inMarkets && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [inMarkets]);

  function selectTicker(ticker: Ticker) {
    // Browsing the list shouldn't add a history entry per symbol.
    history.replaceState(null, '', '#markets/' + ticker);
    setMarket(ticker);
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (cvOpen || selectedProject || e.isComposing || e.keyCode === 229 || document.querySelector('dialog[open]')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundEngine.playTick(760);
        setCmdOpen(v => !v);
        setTermOpen(false);
      } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !cmdOpen && !termOpen &&
        !document.activeElement?.matches('input, textarea, select, [contenteditable]')) {
        const search = document.querySelector<HTMLInputElement>('main input[data-quick-search]');
        if (!search?.getClientRects().length) return;
        e.preventDefault();
        search.focus({ preventScroll: true });
        search.select();
        const projects = search.closest('#projects');
        if (projects) projects.scrollIntoView({ block: 'start', behavior: 'instant' });
        else search.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      } else if (e.key === '`' && !document.activeElement?.matches('input, textarea, select, [contenteditable]')) {
        e.preventDefault();
        soundEngine.playTick(820);
        setTermOpen(v => !v);
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cvOpen, selectedProject, cmdOpen, termOpen]);

  const toggleLang = () => setLang(l => l === 'zh' ? 'en' : 'zh');
  const toggleSound = () => {
    soundEngine.setEnabled(!soundOn);
    setSoundOn(!soundOn);
  };
  function showProject(project: ProjectItem, view: ProjectView = 'overview') {
    // Browser Back closes the project. Switching views updates that same entry.
    history.pushState({ portfolioDialog: true }, '', projectHash(project, view));
    setSelectedProject({ project, view });
  }
  function switchView(view: ProjectView) {
    if (!selectedProject) return;
    const { project } = selectedProject;
    history.replaceState(history.state, '', projectHash(project, view));
    setSelectedProject({ project, view });
  }
  function closeProject() {
    if (history.state?.portfolioDialog) {
      history.back();
      return;
    }
    history.replaceState(null, '', '#projects');
    setSelectedProject(null);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'instant' });
  }
  const openProjectById = (id: string, view?: ProjectView) => {
    const found = PROJECTS.find(p => p.id === id);
    if (found) showProject(found, view);
  };

  return (
    <div className="portfolio-app" onClickCapture={event => {
      // Browser Back from the stock page should return to the same project row.
      if (!inMarkets && event.target instanceof Element && event.target.closest('a[href^="#markets"]')) {
        history.replaceState({ ...history.state, portfolioScroll: window.scrollY }, '');
      }
    }}>
      <div inert={cmdOpen || termOpen || cvOpen}>
        <NavbarHUD lang={lang} accent={accent} inMarkets={inMarkets} onChangeAccent={setAccent}
          onToggleLang={toggleLang} onOpenCommand={() => setCmdOpen(true)}
          onOpenTerminal={() => setTermOpen(true)} onOpenCV={() => setCvOpen(true)}
          soundOn={soundOn} onToggleSound={toggleSound} />

        <main>
          {market && (
            <Suspense fallback={<p role="status" className="folio-width py-12">{lang === 'zh' ? '正在载入证券库…' : 'Loading markets…'}</p>}>
              <MarketLab lang={lang} ticker={market} onSelect={selectTicker} />
            </Suspense>
          )}
          <Activity mode={inMarkets ? 'hidden' : 'visible'}>
              <PortfolioIntro lang={lang} onSimulate={() => openProjectById('piper-robotics', 'simulation')} />
              <MarketStrip lang={lang} />
              <ProjectsSection lang={lang} highlightedIds={highlightedProjectIds} onSelectProject={showProject} />
              <HardwareLabSection lang={lang} />
              <SkillTelemetrySection lang={lang} onHighlightProjects={setHighlightedProjectIds}
                onSelectProjectById={openProjectById} onOpenCV={() => setCvOpen(true)} onOpenTerminal={() => setTermOpen(true)} />
          </Activity>
        </main>

        <footer className="folio-width folio-footer">
          <span>Yuchen Huang · HKU</span>
          <button onClick={() => setCmdOpen(true)}>Ctrl + K</button>
          <button onClick={() => setTermOpen(true)}><Terminal size={15}/> Shell</button>
          <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a>
          <a href="#workcell"><ArrowUp size={15}/>{lang === 'zh' ? '首页' : 'Home'}</a>
        </footer>
      </div>

      {selectedProject && <ProjectModal key={selectedProject.project.id} {...selectedProject} onView={switchView}
        lang={lang} onClose={closeProject} />}
      <CommandPalette open={cmdOpen} lang={lang} onClose={() => setCmdOpen(false)} onSelectProject={showProject}
        onOpenCV={() => setCvOpen(true)} onOpenTerminal={() => setTermOpen(true)}
        onToggleLang={toggleLang} onToggleSound={toggleSound} />
      <InteractiveTerminal open={termOpen} lang={lang} onClose={() => setTermOpen(false)}
        onSelectProject={showProject} onOpenCV={() => setCvOpen(true)} onSetLang={setLang} />
      <CVModal open={cvOpen} lang={lang} onToggleLang={toggleLang} onClose={() => setCvOpen(false)} />
    </div>
  );
}

export default App;
