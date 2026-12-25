import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, FlaskConical, Github, Globe, Lock, X, CheckCircle2, Layers } from 'lucide-react';
import { Lang, ProjectItem } from '../data/portfolioData';
import { ProjectMiniLab } from './ProjectMiniLabs';
import { soundEngine } from '../utils/sound';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, lang, onClose }) => {
  const [imgIdx, setImgIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'lab'>('overview');

  useEffect(() => {
    setImgIdx(0);
    setActiveTab('overview');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  const hasLab = project ? project.miniLab !== 'none' : false;
  const gallery = project?.gallery ?? [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#090E18] border border-cyan-500/30 shadow-[0_30px_90px_-15px_var(--accent-shadow)]"
          >
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-[#090E18]/95 backdrop-blur-xl border-b border-slate-800">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="px-2 py-0.5 rounded bg-cyan-500/15 border border-cyan-400/40 font-mono text-[11px] text-cyan-300 shrink-0">
              {project.code}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white truncate">{project.title[lang]}</h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {hasLab && (
              <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-xs font-mono">
                <button
                  onClick={() => {
                    soundEngine.playTick(660);
                    setActiveTab('overview');
                  }}
                  className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                    activeTab === 'overview' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <Layers className="w-3 h-3" /> {lang === 'zh' ? '档案' : 'DOSSIER'}
                  </span>
                </button>
                <button
                  onClick={() => {
                    soundEngine.playConfirm();
                    setActiveTab('lab');
                  }}
                  className={`px-2.5 py-1 rounded-md cursor-pointer transition-colors ${
                    activeTab === 'lab'
                      ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                      : 'text-cyan-400/80 hover:text-cyan-200'
                  }`}
                >
                  <span className="flex items-center gap-1">
                    <FlaskConical className="w-3 h-3" /> {lang === 'zh' ? '交互实验室' : 'LIVE LAB'}
                  </span>
                </button>
              </div>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-600 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Interactive Lab View if chosen */}
          {activeTab === 'lab' && hasLab ? (
            <div className="space-y-4">
              <ProjectMiniLab type={project.miniLab} lang={lang} />
              <p className="text-xs text-slate-400 font-mono">
                {lang === 'zh'
                  ? '提示：上述组件为该真实项目核心交互机制的网页轻量化微缩演示。切换回「档案」可查看完整工程亮点与实机截图。'
                  : 'Note: Interactive micro-sandbox inspired by the core UX of this project. Switch to Dossier for full architecture & captures.'}
              </p>
            </div>
          ) : (
            <>
              {/* Gallery if available */}
              {gallery.length > 0 && (
                <div className="space-y-2.5">
                  <div className="relative rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                    <img
                      src={gallery[imgIdx].src}
                      alt={gallery[imgIdx].caption[lang]}
                      className="w-full max-h-[340px] object-contain bg-slate-950"
                    />
                    <div className="px-4 py-2 bg-slate-950/90 border-t border-slate-800 text-xs font-mono text-slate-300 flex items-center justify-between gap-2">
                      <span>{gallery[imgIdx].caption[lang]}</span>
                      <span className="text-slate-500 shrink-0">
                        {imgIdx + 1} / {gallery.length}
                      </span>
                    </div>
                  </div>
                  {gallery.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {gallery.map((g, i) => (
                        <button
                          key={g.src}
                          onClick={() => {
                            soundEngine.playTick(720);
                            setImgIdx(i);
                          }}
                          className={`relative h-14 w-24 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                            i === imgIdx ? 'border-cyan-400 scale-[1.03]' : 'border-slate-800 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img src={g.src} alt="" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {project.metrics.map((m, i) => (
                  <div key={i} className="rounded-xl bg-slate-900/80 border border-slate-800/90 px-3.5 py-2.5">
                    <div className="text-[10px] font-mono text-slate-400 uppercase">{m.label[lang]}</div>
                    <div className="text-sm font-mono font-bold text-cyan-300 mt-0.5">{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Overview & Role */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
                  <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-200">
                    {project.role[lang]}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">{project.year}</span>
                  {hasLab && (
                    <button
                      onClick={() => {
                        soundEngine.playConfirm();
                        setActiveTab('lab');
                      }}
                      className="px-2.5 py-1 rounded-md bg-cyan-500/15 border border-cyan-400/50 text-cyan-200 hover:bg-cyan-500/25 flex items-center gap-1 cursor-pointer"
                    >
                      <FlaskConical className="w-3.5 h-3.5" />
                      {lang === 'zh' ? '启动内置交互演示 →' : 'Launch Interactive Mini-Lab ->'}
                    </button>
                  )}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{project.summary[lang]}</p>
              </div>

              {/* Engineering Highlights */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {lang === 'zh' ? '核心架构与工程成果' : 'ENGINEERING HIGHLIGHTS'}
                </h4>
                <ul className="space-y-2">
                  {project.highlights[lang].map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}

          {/* Footer Action Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              {project.repoVisibility === 'private' ? (
                <span className="flex items-center gap-1.5 text-amber-300">
                  <Lock className="w-3.5 h-3.5" />
                  {lang === 'zh' ? `GitHub 私有仓库 (${project.repoName})` : `Private GitHub Repo (${project.repoName})`}
                </span>
              ) : project.repoVisibility === 'public' ? (
                <span className="flex items-center gap-1.5 text-emerald-300">
                  <Github className="w-3.5 h-3.5" />
                  {project.repoName}
                </span>
              ) : (
                <span className="text-slate-400">{project.repoName}</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/60 text-xs font-mono text-emerald-200 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '在线打开网页' : 'Open Live Web'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              {project.extraLinks?.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-mono transition-colors ${
                    link.kind === 'live'
                      ? 'bg-cyan-500/15 hover:bg-cyan-500/25 border-cyan-400/50 text-cyan-200'
                      : 'bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-200'
                  }`}
                >
                  {link.kind === 'live' ? <Globe className="w-3.5 h-3.5" /> : <Github className="w-3.5 h-3.5" />}
                  <span>{link.label[lang]}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-mono text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>{lang === 'zh' ? '在 GitHub 查看' : 'Open on GitHub'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
      )}
    </AnimatePresence>
  );
};
