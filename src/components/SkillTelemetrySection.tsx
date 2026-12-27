import { useState } from 'react';
import { ArrowUpRight, Check, Copy, FileText, Github, Mail, Terminal } from 'lucide-react';
import { Lang, PROFILE, PROJECTS, SKILL_DOMAINS, SkillDomain } from '../data/portfolioData';
import { CountUpNumber } from './InteractiveFX';
import { soundEngine } from '../utils/sound';
import './Engineering.css';

interface SkillTelemetrySectionProps {
  lang: Lang;
  onHighlightProjects: (ids: string[]) => void;
  onSelectProjectById: (id: string) => void;
  onOpenCV: () => void;
  onOpenTerminal: () => void;
}

const milestones = [
  ['07', '交付 10+ 款应用', '10+ shipped apps', 'QuickShelf, TinyBreak, Hajimi, Blackboard, LA VITRINE, Dont Forget, Apocalypse Godot'],
  ['08', '佗道医疗 >90°C 高温与 SDI 测试', 'Tuodao Medical >90°C thermal & SDI tests', 'Tiled War Maps'],
  ['10', '《裂土之誓》', 'Oaths of the Shattered Lands', 'Isaac Sim PiPER Workcell'],
  ['11', '8:00 AM AI 短片与个人情报中心', '8:00 AM AI film & Personal Intel Hub', 'Qwen3.5-2B ChartQA LoRA (76.48% → 83.24%, MIT) · VLA π₀.₅'],
  ['12', 'PiPER v2 叠衣仿真', 'PiPER v2 T-shirt folding', 'CantoLife v7.0 (Godot 4.7 · 6 HK 3D districts + ASR) · Bird Rush Cocos v0.8.8 (1,812 tiles) · Harness Lab · PaperWing CAD/STL · VoteHub · TinyBreak v2.4.0'],
];
const labels = {
  zh: ['具身智能', '硬件', '智能体', '跨端应用', '游戏', '影视'],
  en: ['Robotics', 'Hardware', 'Agents', 'Apps', 'Games', 'Media'],
};

function point(index: number, ratio: number) {
  const angle = -Math.PI / 2 + index * 2 * Math.PI / SKILL_DOMAINS.length;
  return { x: 166 + Math.cos(angle) * 100 * ratio, y: 140 + Math.sin(angle) * 100 * ratio };
}
function polygon(radius?: number) {
  return SKILL_DOMAINS.map((d, i) => {
    const { x, y } = point(i, radius ?? d.score / 100);
    return x + ',' + y;
  }).join(' ');
}

export function SkillTelemetrySection({
  lang, onHighlightProjects, onSelectProjectById, onOpenCV, onOpenTerminal,
}: SkillTelemetrySectionProps) {
  const zh = lang === 'zh';
  const [active, setActive] = useState(SKILL_DOMAINS[0]);
  const [copyState, setCopyState] = useState<'ready' | 'copied' | 'error'>('ready');

  const select = (d: SkillDomain) => {
    soundEngine.playTick(720);
    setActive(d);
    onHighlightProjects(d.linkedProjectIds);
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyState('copied');
      soundEngine.playConfirm();
    } catch {
      setCopyState('error');
    }
    setTimeout(() => setCopyState('ready'), 2000);
  };

  return (
    <section id="skills" className="eng-section">
      <div className="folio-section-head">
        <h2>{zh ? '技能与开源' : 'Skills & GitHub'}</h2>
        <span className="folio-index">SKILLS & GITHUB</span>
      </div>

      <div className="eng-layout eng-skills">
        <div className="eng-panel eng-explore">
          <div className="eng-graph">
            <svg viewBox="0 0 332 280" role="group" aria-label={zh ? '技能自评' : 'Skill self-assessment'}>
              {[.33, .66, 1].map(r => <polygon key={r} points={polygon(r)} fill="none" stroke="var(--edge)" />)}
              {SKILL_DOMAINS.map((d, i) => {
                const p = point(i, 1);
                return <line key={d.id} x1="166" y1="140" x2={p.x} y2={p.y} stroke="var(--edge)" />;
              })}
              <polygon points={polygon()} fill="var(--accent-main)" fillOpacity=".12" stroke="var(--accent-main)" strokeWidth="2" />
              {SKILL_DOMAINS.map((d, i) => {
                const p = point(i, d.score / 100);
                const label = point(i, i % 3 === 0 ? 1.24 : 1.47);
                const current = d.id === active.id;
                return (
                  <g key={d.id} role="button" tabIndex={0} aria-pressed={current}
                    aria-label={d.name[lang] + ' ' + d.score + '/100'}
                    onClick={() => select(d)} onMouseEnter={() => { if (!current) select(d); }}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(d); }
                    }}>
                    <line x1={p.x} y1={p.y} x2={label.x} y2={label.y} stroke="transparent" strokeWidth="36" strokeLinecap="round" />
                    <circle cx={p.x} cy={p.y} r={current ? 6 : 4.5} fill="currentColor" stroke="var(--surface, #101113)" strokeWidth="2" />
                    {current && <circle cx={p.x} cy={p.y} r="11" fill="none" stroke="currentColor" />}
                    <text {...label} textAnchor="middle" dominantBaseline="middle" fill="currentColor">{labels[lang][i]}</text>
                  </g>
                );
              })}
            </svg>
            <p>{zh ? '选择技能查看相关项目' : 'Select a skill to explore related work'}</p>
          </div>
          <div className="eng-domain">
            <div className="eng-line">
              <h3>{active.name[lang]}</h3>
              <span title={zh ? '技能自评' : 'Self-assessment'}><b>{active.score}</b>/100</span>
            </div>
            <ul>{active.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <div className="eng-links">
            <h4>{zh ? '相关项目' : 'Related projects'}</h4>
            {active.linkedProjectIds.map(id => {
              const project = PROJECTS.find(p => p.id === id);
              return project && (
                <button key={id} onClick={() => { soundEngine.playConfirm(); onSelectProjectById(id); }}>
                  <small>{project.code}</small><span>{project.title[lang].split('·')[0].trim()}</span><ArrowUpRight size={16} />
                </button>
              );
            })}
          </div>
        </div>

        <div className="eng-panel eng-github">
          <div className="eng-line">
            <h3><Github size={20} />@{PROFILE.handle}</h3>
            <a className="eng-btn" href={PROFILE.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a>
          </div>
          <dl className="eng-counts">
            <div><dt>{zh ? 'GitHub 仓库' : 'GitHub repos'}</dt><dd><CountUpNumber value={PROFILE.githubStats.totalRepos} /></dd></div>
            <div><dt>{zh ? '落地项目' : 'Projects'}</dt><dd><CountUpNumber value={PROJECTS.length} /></dd></div>
            <div><dt>{zh ? '自动化用例' : 'Auto checks'}</dt><dd><CountUpNumber value={2300} suffix="+" /></dd></div>
          </dl>
          <h4>{zh ? '技术栈分布' : 'Technology mix'}</h4>
          {PROFILE.githubStats.languages.map(l => (
            <div key={l.name} className="eng-share">
              <span>{l.name}</span><i><i style={{width: l.pct + '%'}} /></i><span>{l.pct}%</span>
            </div>
          ))}
          <h4>{zh ? '2026 项目进展' : '2026 milestones'}</h4>
          {milestones.map(([month, cn, en, more]) => (
            <div key={month} className="eng-month">
              <time>{'2026.' + month}</time><p>{zh ? cn : en} · {more}</p>
            </div>
          ))}
          <div className="eng-actions">
            <button className="eng-btn" onClick={copyEmail} title={zh ? '复制邮箱' : 'Copy email'} aria-live="polite">
              {copyState === 'copied' ? <Check size={15} /> : <Copy size={15} />}
              {copyState === 'copied' ? (zh ? '已复制邮箱' : 'Email copied') : PROFILE.email}
            </button>
            <button className="eng-btn" onClick={() => { soundEngine.playConfirm(); onOpenCV(); }}><FileText size={15} />CV</button>
            <button className="eng-btn" onClick={() => { soundEngine.playTick(760); onOpenTerminal(); }} title={zh ? '打开终端' : 'Open terminal'}><Terminal size={15} /></button>
            <a className="eng-btn" href={'mailto:' + PROFILE.email} title={zh ? '写邮件' : 'Send email'}><Mail size={15} /></a>
            {copyState === 'error' && <span role="status">{zh ? '复制失败，请手动复制' : 'Copy failed. Select the address manually.'} {PROFILE.email}</span>}
          </div>
        </div>
      </div>
    </section>
  );
}
