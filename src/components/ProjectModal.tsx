import { Activity, type PointerEvent, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Maximize2, Minus, Play, Plus, ScanLine, X } from 'lucide-react';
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
  const [expanded, setExpanded] = useState(() => history.state?.portfolioImage === project.id);
  const thumbs = useRef<HTMLDivElement>(null);
  const galleryScroll = useRef(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const gallery = project.gallery?.length ? project.gallery : project.coverImage
    ? [{ src: project.coverImage, caption: project.title }] : [];
  const frame = gallery[photo];
  const name = (projectNames[project.id] ?? project.title)[lang];
  const move = (n: number) => setPhoto(i => (i + n + gallery.length) % gallery.length);
  const changeView = (next: ProjectView) => {
    if (view === 'overview') galleryScroll.current = content.current!.scrollTop;
    onView(next);
  };

  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);
  // The viewer adds one history entry irrespective of how many frames are visited.
  const openImage = () => {
    galleryScroll.current = content.current!.scrollTop;
    history.pushState({ ...history.state, portfolioImage: project.id }, '', location.href);
    setExpanded(true);
  };
  const dismiss = () => {
    if (expanded && history.state?.portfolioImage === project.id) history.back();
    else if (expanded) setExpanded(false);
    else onClose();
  };
  useLayoutEffect(() => {
    const sync = () => setExpanded(history.state?.portfolioImage === project.id);
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [project.id]);
  useLayoutEffect(() => {
    content.current!.scrollTop = !expanded && view === 'overview' ? galleryScroll.current : 0;
  }, [view, expanded]);
  useLayoutEffect(() => {
    const row = thumbs.current;
    const selected = row?.children[photo] as HTMLElement | undefined;
    if (!row || !selected) return;
    if (row.contains(document.activeElement)) selected.focus({ preventScroll: true });
    row.scrollLeft = selected.offsetLeft + (selected.offsetWidth - row.clientWidth) / 2;
  }, [photo, view, expanded]);

  return (
    <dialog ref={dialog} data-view={view} className={'case-dialog' + (expanded ? ' expanded' : '')}
      data-gallery={!!frame || undefined} aria-labelledby="case-heading"
      onCancel={event => {
        event.preventDefault();
        dismiss();
      }}
      onClick={event => { if (event.target === event.currentTarget) dismiss(); }}
      onKeyDown={event => {
        if (view !== 'overview' || gallery.length < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          move(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <header>
        <div className="case-title">
          <span>{project.code}</span>
          <h2 id="case-heading">{name}</h2>
          <button className="nav-icon" onClick={dismiss}
            aria-label={expanded ? (zh ? '关闭大图' : 'Close viewer') : (zh ? '关闭项目' : 'Close project')}><X size={20}/></button>
        </div>
        {hasLab && !expanded && <div className="case-switch" role="group" aria-label={zh ? '项目视图' : 'Project views'}>
          <button aria-pressed={view === 'overview'} onClick={() => changeView('overview')}>{zh ? '项目详情' : 'Overview'}</button>
          {piper && <button aria-pressed={view === 'simulation'} onClick={() => changeView('simulation')}>
            <Play size={14} fill="currentColor"/>{zh ? '双臂仿真' : 'Simulation'}
          </button>}
          <button aria-pressed={view === 'lab'} onClick={() => changeView('lab')}>
            {piper ? <ScanLine size={16}/> : <Play size={14} fill="currentColor"/>}
            {piper ? (zh ? 'RGB-D 探测' : 'RGB-D') : (zh ? '交互演示' : 'Interactive demo')}
          </button>
        </div>}
      </header>
      <div className="case-body" ref={content}>
        {view === 'overview' && <>
          {frame && <figure className="case-gallery">
            <PhotoViewer src={frame.src} caption={frame.caption[lang]} zh={zh} expanded={expanded}
              onOpen={openImage} onMove={gallery.length > 1 ? move : undefined}/>
            <figcaption aria-live="polite">
              {gallery.length > 1 && <span>{photo + 1} / {gallery.length}</span>}{frame.caption[lang]}
            </figcaption>
            {gallery.length > 1 && !expanded && <div className="case-thumbs" ref={thumbs}>
              {gallery.map((entry, i) => <button key={entry.src} onClick={() => setPhoto(i)}
                aria-pressed={i === photo} aria-label={entry.caption[lang]}>
                <img src={entry.src} alt="" draggable={false} loading="lazy"/>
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

type Point = { x: number; y: number };
const fit = { x: 0, y: 0, zoom: 1 };

function PhotoViewer({ src, caption, zh, expanded, onOpen, onMove }: {
  src: string; caption: string; zh: boolean; expanded: boolean;
  onOpen: () => void; onMove?: (step: number) => void;
}) {
  const image = useRef<HTMLImageElement>(null);
  const [pose, setPose] = useState(fit);
  const pointers = useRef(new Map<number, Point>());
  const gesture = useRef({ x: 0, y: 0, pose: fit, span: 0, moved: false });
  const stage = useRef<HTMLButtonElement>(null);
  const wasExpanded = useRef(false);

  // Bound panning to the actual, contained image rather than its letterbox.
  function position(zoom: number, x = 0, y = 0) {
    const img = image.current;
    if (!img?.naturalWidth || !img.clientWidth || !img.clientHeight || zoom <= 1) {
      setPose(fit);
      return;
    }
    const ratio = Math.min(img.clientWidth / img.naturalWidth, img.clientHeight / img.naturalHeight);
    const bound = (p: number, dimension: number, available: number) => {
      const edge = Math.max(0, (dimension * ratio * zoom - available) / 2);
      return Math.min(edge, Math.max(-edge, p));
    };
    setPose({ zoom, x: bound(x, img.naturalWidth, img.clientWidth), y: bound(y, img.naturalHeight, img.clientHeight) });
  }

  // Keep the point under the mouse stationary, up to the edges of the photo.
  function zoomAt(zoom: number, clientX: number, clientY: number) {
    const rect = stage.current!.getBoundingClientRect();
    const delta = 1 - zoom / pose.zoom;
    position(zoom,
      pose.x + (clientX - rect.left - rect.width / 2 - pose.x) * delta,
      pose.y + (clientY - rect.top - rect.height / 2 - pose.y) * delta);
  }
  function stepZoom(step: number) {
    const zoom = step > 0 ? Math.min(4, Math.floor(pose.zoom) + 1) : Math.max(1, Math.ceil(pose.zoom) - 1);
    const ratio = zoom / pose.zoom;
    position(zoom, pose.x * ratio, pose.y * ratio);
  }
  const handleWheel = useEffectEvent((event: WheelEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || !event.deltaY || pointers.current.size) return;
    event.preventDefault();
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1);
    const zoom = Math.max(1, Math.min(4, pose.zoom - Math.sign(pixels) * Math.min(0.5, Math.abs(pixels) / 400)));
    zoomAt(zoom, event.clientX, event.clientY);
  });
  const handleZoomKey = useEffectEvent((event: KeyboardEvent) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing || pointers.current.size) return;
    if (event.key === '+' || event.key === '=') stepZoom(1);
    else if (event.key === '-') stepZoom(-1);
    else if (event.key === '0') position(1);
    else return;
    event.preventDefault();
  });
  useLayoutEffect(() => {
    const node = stage.current!;
    if (expanded || wasExpanded.current) node.focus({ preventScroll: true });
    wasExpanded.current = expanded;
    if (!expanded) return;
    const dialog = node.closest('dialog')!;
    node.addEventListener('wheel', handleWheel, { passive: false });
    dialog.addEventListener('keydown', handleZoomKey);
    return () => {
      node.removeEventListener('wheel', handleWheel);
      dialog.removeEventListener('keydown', handleZoomKey);
    };
  }, [expanded]);

  useLayoutEffect(() => {
    // A fit-only view of a wide image on a phone barely differs from its preview.
    const zoom = expanded && window.matchMedia('(max-width: 650px)').matches ? 2 : 1;
    setPose({ ...fit, zoom });
    const observer = new ResizeObserver(() => setPose(value => ({ ...fit, zoom: value.zoom })));
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, [expanded]);
  useLayoutEffect(() => {
    setPose(value => ({ ...fit, zoom: value.zoom }));
    pointers.current.clear();
  }, [src]);

  function track(event: PointerEvent<HTMLButtonElement>) {
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const [a, b] = pointers.current.values();
    if (!b) return { ...a, span: 0 };
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, span: Math.hypot(a.x - b.x, a.y - b.y) };
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    if (!pointers.current.delete(event.pointerId)) return;
    const start = gesture.current;
    if (start.span || event.type !== 'pointerup') {
      pointers.current.clear();
      start.moved = true;
      return;
    }
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.hypot(dx, dy) > 8) start.moved = true;
    if (start.pose.zoom === 1 && Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.5)) {
      onMove?.(dx < 0 ? 1 : -1);
    }
  }

  const arrow = (step: 1 | -1) => onMove && <button onClick={() => onMove(step)}
    aria-label={step < 0 ? (zh ? '上一张' : 'Previous image') : (zh ? '下一张' : 'Next image')}>
    {step < 0 ? <ChevronLeft size={21}/> : <ChevronRight size={21}/>}
  </button>;
  const zoomed = pose.zoom > 1;
  return <div className="case-picture">
    <button ref={stage} className="case-zoom" data-zoomed={zoomed}
      aria-label={expanded && zoomed ? (zh ? '还原图片' : 'Fit image') : (zh ? '放大图片' : 'Expand image')}
      onPointerDown={event => {
        if (event.button !== 0 || (!expanded && !event.isPrimary) || pointers.current.size >= 2) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        const point = track(event);
        gesture.current = { ...point, pose, moved: !!point.span };
      }}
      onPointerMove={event => {
        if (!pointers.current.has(event.pointerId)) return;
        const point = track(event);
        const start = gesture.current;
        const dx = point.x - start.x;
        const dy = point.y - start.y;
        if (Math.hypot(dx, dy) > 8) start.moved = true;
        if (!expanded || !start.moved) return;
        if (start.span) {
          const zoom = Math.min(4, Math.max(1, start.pose.zoom * point.span / start.span));
          const rect = event.currentTarget.getBoundingClientRect();
          const delta = 1 - zoom / start.pose.zoom;
          position(zoom,
            start.pose.x + dx + (start.x - rect.left - rect.width / 2 - start.pose.x) * delta,
            start.pose.y + dy + (start.y - rect.top - rect.height / 2 - start.pose.y) * delta);
        } else if (start.pose.zoom > 1) {
          position(start.pose.zoom, start.pose.x + dx, start.pose.y + dy);
        }
      }}
      onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
      onClick={event => {
        if (event.detail && gesture.current.moved) return;
        if (!expanded) onOpen();
        else if (!zoomed && event.detail && event.nativeEvent instanceof window.PointerEvent && event.nativeEvent.pointerType === 'mouse') {
          zoomAt(2, event.clientX, event.clientY);
        } else position(zoomed ? 1 : 2);
      }}>
      <img ref={image} src={src} alt={caption} draggable={false}
        style={{ transform: 'translate3d(' + pose.x + 'px,' + pose.y + 'px,0) scale(' + pose.zoom + ')' }}/>
      {!expanded && <span><Maximize2 size={17}/></span>}
    </button>
    {expanded ? <div className="case-photo-controls">
      {arrow(-1)}
      <button disabled={!zoomed} aria-label={zh ? '缩小' : 'Zoom out'}
        onClick={() => stepZoom(-1)}><Minus size={18}/></button>
      <button onClick={() => position(1)} aria-label={zh ? '适应窗口' : 'Fit to window'}>{Math.round(pose.zoom * 100)}%</button>
      <button disabled={pose.zoom >= 4} aria-label={zh ? '放大一级' : 'Zoom in'}
        onClick={() => stepZoom(1)}><Plus size={18}/></button>
      {arrow(1)}
      <span className="case-zoom-tip">{zh ? '滚轮缩放 · 拖动查看 · 0 还原' : 'Scroll to zoom · Drag to pan · 0 to fit'}</span>
    </div> : <>{arrow(-1)}{arrow(1)}</>}
  </div>;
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
