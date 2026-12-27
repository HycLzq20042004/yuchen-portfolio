import { Activity, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Maximize2, Minimize2, Play, ScanLine, X } from 'lucide-react';
import { Lang, ProjectItem } from '../data/portfolioData';
import { projectNames } from './ProjectsSection';
import { RoboticsHeroCanvas } from './RoboticsHeroCanvas';
import { ProjectMiniLab } from './ProjectMiniLabs';
import './ProjectModal.css';

export type ProjectView = 'overview' | 'lab' | 'simulation';
type Details = { project: ProjectItem; lang: Lang };

export function ProjectModal({ project, lang, onClose, view, onView }: Details & {
  view: ProjectView; onView: (view: ProjectView) => void; onClose: () => void;
}) {
  const zh = lang === 'zh';
  const hasLab = project.miniLab !== 'none';
  const piper = project.miniLab === 'piper-rgbd';
  const [photo, setPhoto] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const gallery = project.gallery?.length ? project.gallery : project.coverImage
    ? [{ src: project.coverImage, caption: project.title }] : [];
  const frame = gallery[photo];
  const name = (projectNames[project.id] ?? project.title)[lang];
  const move = (n: number) => setPhoto(i => (i + n + gallery.length) % gallery.length);

  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  useLayoutEffect(() => { content.current!.scrollTop = 0; }, [view, expanded]);

  return (
    <dialog ref={dialog} className={'case-dialog' + (expanded ? ' expanded' : '')}
      aria-labelledby="case-heading"
      onCancel={event => {
        event.preventDefault();
        if (expanded) setExpanded(false);
        else onClose();
      }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={event => {
        if (view !== 'overview' || gallery.length < 2) return;
        if (event.key === 'ArrowLeft') move(-1);
        if (event.key === 'ArrowRight') move(1);
      }}>
      <header>
        <div className="case-title">
          <span>{project.code}</span>
          <h2 id="case-heading">{name}</h2>
          <button className="nav-icon" onClick={onClose} aria-label={zh ? '关闭项目' : 'Close project'}><X size={20}/></button>
        </div>
        {hasLab && !expanded && <div className="case-switch" role="group" aria-label={zh ? '项目视图' : 'Project views'}>
          <button aria-pressed={view === 'overview'} onClick={() => onView('overview')}>{zh ? '项目详情' : 'Overview'}</button>
          {piper && <button aria-pressed={view === 'simulation'} onClick={() => onView('simulation')}>
            <Play size={14} fill="currentColor"/>{zh ? '双臂仿真' : 'Simulation'}
          </button>}
          <button aria-pressed={view === 'lab'} onClick={() => onView('lab')}>
            {piper ? <ScanLine size={16}/> : <Play size={14} fill="currentColor"/>}
            {piper ? (zh ? 'RGB-D 探测' : 'RGB-D') : (zh ? '交互演示' : 'Interactive demo')}
          </button>
        </div>}
      </header>
      <div className="case-body" ref={content}>
        {view === 'overview' && <>
          {frame && <figure className="case-gallery">
            <div className="case-picture">
              <button className="case-zoom" onClick={() => setExpanded(v => !v)}
                aria-label={expanded ? (zh ? '还原图片' : 'Fit image') : (zh ? '放大图片' : 'Expand image')}>
                <img src={frame.src} alt={frame.caption[lang]} />
                <span>{expanded ? <Minimize2 size={16}/> : <Maximize2 size={16}/>}</span>
              </button>
              {gallery.length > 1 && <>
                <button onClick={() => move(-1)} aria-label={zh ? '上一张' : 'Previous image'}><ChevronLeft size={21}/></button>
                <button onClick={() => move(1)} aria-label={zh ? '下一张' : 'Next image'}><ChevronRight size={21}/></button>
              </>}
            </div>
            <figcaption aria-live="polite">
              {gallery.length > 1 && <span>{photo + 1} / {gallery.length}</span>}{frame.caption[lang]}
            </figcaption>
            {gallery.length > 1 && !expanded && <div className="case-thumbs">
              {gallery.map((entry, i) => <button key={entry.src} onClick={() => setPhoto(i)}
                aria-pressed={i === photo} aria-label={entry.caption[lang]}>
                <img src={entry.src} alt="" loading="lazy"/>
              </button>)}
            </div>}
          </figure>}
          {!expanded && <Overview project={project} lang={lang}/>}
        </>}
        {piper && <Activity mode={view === 'simulation' ? 'visible' : 'hidden'}>
          <RoboticsHeroCanvas lang={lang}/>
        </Activity>}
        {hasLab && <Activity mode={view === 'lab' ? 'visible' : 'hidden'}>
          <ProjectMiniLab lang={lang} type={project.miniLab}/>
        </Activity>}
      </div>
    </dialog>
  );
}

function Overview({ project, lang }: Details) {
  const zh = lang === 'zh';
  return <article className="case-copy">
    <div className="case-byline"><span>{project.year}</span>{project.role[lang]}</div>
    <h3>{project.title[lang]}</h3>
    <p>{project.subtitle[lang]}</p>
    <div className="case-links">
      {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">
        {zh ? '访问在线版' : 'Live project'}<ArrowUpRight size={16}/></a>}
      {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"
        title={project.repoVisibility === 'private' ? (zh ? '私有仓库，需登录作者 GitHub 账号访问' : 'Private repository — requires owner GitHub access') : undefined}>
        <Github size={16}/> {project.repoVisibility === 'private' ? (zh ? 'GitHub（私有）' : 'GitHub (Private)') : 'GitHub'}
      </a>}
      {project.extraLinks?.map(item => <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
        {item.label[lang]}{item.kind === 'github' && project.repoVisibility === 'private' ? (zh ? '（私有）' : ' (Private)') : ''}<ArrowUpRight size={16}/></a>)}
      {project.repoName && !project.githubUrl && <span>
        {project.repoVisibility === 'private' ? (zh ? '私有仓库' : 'Private repo') : (zh ? '本地项目' : 'Local project')} · {project.repoName}
      </span>}
    </div>
    <dl className="case-metrics">
      {project.metrics.map(m => <div key={m.label.en}><dt>{m.label[lang]}</dt><dd>{m.value}</dd></div>)}
    </dl>
    <p>{project.summary[lang]}</p>
    <h4>{zh ? '实现细节' : 'Implementation'}</h4>
    <ul>{project.highlights[lang].map(item => <li key={item}>{item}</li>)}</ul>
    <div className="case-tech">{project.tech.map(t => <span key={t}>{t}</span>)}</div>
  </article>;
}
