import React, { useEffect, useRef, useState } from 'react';
import { AudioLines, Check, ChevronRight, Crosshair, GitBranch, LockKeyhole, Minus, Plus, RotateCcw, Volume2 } from 'lucide-react';
import { Lang, MiniLabType } from '../data/portfolioData';
import { BlackboardMiniLab, FilmTimelineLab, TinyBreakPetLab } from './CreativeLabs';
import './ProjectMiniLabs.css';

interface MiniLabProps {
  type: MiniLabType;
  lang: Lang;
}

export const ProjectMiniLab: React.FC<MiniLabProps> = ({ type, lang }) => {
  if (type === 'piper-rgbd') return <PiperRgbdLab lang={lang} />;
  if (type === 'chartqa-ablation') return <ChartQAAblationLab lang={lang} />;
  if (type === 'agentscope-tree') return <AgentScopeLab lang={lang} />;
  if (type === 'cantolife-menu') return <CantoLifeMenuLab lang={lang} />;
  if (type === 'vitrine-ruler') return <VitrineRulerLab lang={lang} />;
  if (type === 'blackboard-pad') return <BlackboardMiniLab lang={lang} />;
  if (type === 'film-timeline') return <FilmTimelineLab lang={lang} />;
  if (type === 'tinybreak-pet') return <TinyBreakPetLab lang={lang} />;
  return null;
};

const ChartQAAblationLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const runs = [
    {
      id: 'baseline',
      tag: 'Baseline',
      scope: 'Zero-shot (Frozen)',
      overall: 76.48,
      human: 60.8,
      aug: 92.16,
      deltaOverall: '0.00 pp',
      deltaHuman: '0.00 pp',
      paramsPct: '0.000%',
      modules: '0',
      timeMin: '—',
      vram: '4.28 GB (eval)',
      errors: 588,
      activeBlocks: { vit: false, merger: false, llm: false },
      note: {
        zh: '零样本基线在模板化 Augmented 问题上已达 92.16%，但在需要多步算术推理与精细读数的 Human 子集仅 60.80%（总错误 588 例）。',
        en: 'Zero-shot baseline achieves 92.16% on templated Augmented queries but struggles on multi-step Human reasoning (60.80%, 588 total errors).',
      },
    },
    {
      id: 'exp1',
      tag: 'Exp 1',
      scope: 'llm_only',
      overall: 82.72,
      human: 70.32,
      aug: 95.12,
      deltaOverall: '+6.24 pp',
      deltaHuman: '+9.52 pp',
      paramsPct: '0.754%',
      modules: '186',
      timeMin: '64.5 min',
      vram: '6.38 GB',
      errors: 432,
      activeBlocks: { vit: false, merger: false, llm: true },
      note: {
        zh: '仅微调混合语言骨干（18 层 Gated DeltaNet + 6 层全注意力），迅速打通图表算术推理，Augmented 达最高 95.12%。',
        en: 'Adapting only the hybrid LLM backbone (18L DeltaNet + 6L full attention) drives a +9.52 pp jump on Human reasoning and peaks Augmented at 95.12%.',
      },
    },
    {
      id: 'exp2',
      tag: 'Exp 2',
      scope: 'llm_and_vision',
      overall: 83.24,
      human: 71.44,
      aug: 95.04,
      deltaOverall: '+6.76 pp',
      deltaHuman: '+10.64 pp',
      paramsPct: '0.764%',
      modules: '188',
      timeMin: '65.0 min',
      vram: '6.38 GB',
      errors: 419,
      activeBlocks: { vit: false, merger: true, llm: true },
      note: {
        zh: '保持 ViT 冻结，只在实验 1 的基础上增加两层视觉融合模块。总错误数降至 419，四组实验中准确率最高。',
        en: 'Adding two visual merger layers to Experiment 1 while keeping ViT frozen gives the highest overall accuracy, with 419 errors.',
      },
    },
    {
      id: 'exp3',
      tag: 'Exp 3',
      scope: 'llm_and_vision_full',
      overall: 83.04,
      human: 71.76,
      aug: 94.32,
      deltaOverall: '+6.56 pp',
      deltaHuman: '+10.96 pp',
      paramsPct: '1.044%',
      modules: '284',
      timeMin: '82.2 min',
      vram: '6.50 GB',
      errors: 424,
      activeBlocks: { vit: true, merger: true, llm: true },
      note: {
        zh: '解冻全部 24 层 ViT 后训练耗时激增 +26.3%（82.2 min），虽然 Human 微涨至 71.76%，但出现轻微过拟合导致 Augmented 倒退 -0.72 pp。',
        en: 'Unfreezing all 24 ViT blocks adds +26.3% training time (82.2 min) and triggers a -0.72 pp Augmented OCR regression despite marginal Human gain.',
      },
    },
  ];

  const [selected, setSelected] = useState(runs[2]);
  const zh = lang === 'zh';
  return <div className="lab-stack">
    <div className="lab-heading">
      <h3>{zh ? '微调范围与问答准确率' : 'Fine-tuning scope and accuracy'}</h3>
      <span>Qwen3.5-2B · ChartQA</span>
    </div>
    <div className="lab-runs">
      {runs.map(run => <button key={run.id} aria-pressed={selected.id === run.id} onClick={() => setSelected(run)}>
        <span>{zh ? (run.id === 'baseline' ? '基线' : run.tag.replace('Exp', '实验')) : run.tag}</span>
        <strong>{run.overall.toFixed(2)}%</strong>
      </button>)}
    </div>
    <div className="lab-result" aria-live="polite">
      <div className="lab-blocks">
        {(['vit', 'merger', 'llm'] as const).map((block,i) =>
          <span key={block} data-active={selected.activeBlocks[block]}>
            {selected.activeBlocks[block] ? <Check size={14}/> : <LockKeyhole size={13}/>}
            {['ViT', 'Merger', 'LLM'][i]}
          </span>)}
        <small>{zh ? '高亮模块参与微调' : 'Highlighted modules are tuned'}</small>
      </div>
      {(['overall', 'human', 'aug'] as const).map((metric,i) => {
        const score = selected[metric];
        const delta = score - runs[0][metric];
        return <div className="lab-bar" key={metric}>
          <span>{[zh ? '总体' : 'Overall','Human','Augmented'][i]}</span>
          <div><i style={{width: score + '%'}}/><b style={{left: runs[0][metric] + '%'}}/></div>
          <strong>{score.toFixed(2)}%</strong>
          <small>{delta > 0 ? '+' : ''}{delta.toFixed(2)} pp</small>
        </div>;
      })}
      <p className="lab-caption">{zh ? '白线标记基线，右侧为相对基线的百分点变化。' : 'White markers show baseline scores. Changes are in percentage points.'}</p>
    </div>
    <dl className="lab-stats">
      <div><dt>{zh ? '可训练参数' : 'Trainable'}</dt><dd>{selected.paramsPct}</dd></div>
      <div><dt>{zh ? '训练耗时' : 'Training'}</dt><dd>{selected.timeMin}</dd></div>
      <div><dt>{zh ? '显存占用' : 'Memory'}</dt><dd>{selected.vram}</dd></div>
      <div><dt>{zh ? '错误数' : 'Errors'}</dt><dd>{selected.errors}</dd></div>
    </dl>
    <p className="lab-note">{selected.note[lang]}</p>
  </div>;
};

// The source frame supplies one measured coordinate. Other points are an illustrative
// local projection relative to that reference, not samples from a live depth stream.
const center = { x: 321, y: 218 };
const clampPixel = (v: number, max: number) => Math.min(max, Math.max(0, Math.round(v)));
function PiperRgbdLab({ lang }: { lang: Lang }) {
  const zh = lang === 'zh';
  const [probe, setProbe] = useState(center);
  const [locked, setLocked] = useState(false);
  const drag = useRef<{ id: number; start: typeof center } | null>(null);
  const dx = probe.x - center.x;
  const dy = probe.y - center.y;
  const reference = dx === 0 && dy === 0;
  const values = [-.1796 + dx * .48 / 640, -.1997 + dy * .34 / 480, .805 - dy * .03 / 480];
  function point(e: React.PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    setProbe({
      x: clampPixel((e.clientX - r.left) / r.width * 640, 639),
      y: clampPixel((e.clientY - r.top) / r.height * 480, 479),
    });
  }
  function cancelProbe(e: React.PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== e.pointerId) return;
    setProbe(drag.current.start);
    drag.current = null;
  }
  function toggleLock() {
    drag.current = null;
    setLocked(v => !v);
  }
  return <div className="lab-probe">
    <div tabIndex={0} role="group" aria-label={zh ? '探测画面，方向键移动，回车锁定或解锁' : 'Probe image, move with arrow keys, Enter to lock or unlock'}
      className="lab-camera" data-locked={locked}
      onPointerDown={e => {
        if (locked || !e.isPrimary || e.button !== 0 || drag.current) return;
        e.currentTarget.focus({ preventScroll: true });
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { id: e.pointerId, start: probe };
        point(e);
      }}
      onPointerMove={e => {
        if (locked || !e.isPrimary) return;
        if (drag.current?.id === e.pointerId || (!drag.current && e.pointerType === 'mouse' && !e.buttons)) point(e);
      }}
      onPointerUp={e => {
        if (drag.current?.id !== e.pointerId) return;
        drag.current = null;
        point(e);
        // Mouse hover keeps sampling until the user clicks. Touch stays put on release.
        if (e.pointerType === 'mouse') setLocked(true);
      }}
      onPointerCancel={cancelProbe} onLostPointerCapture={cancelProbe}
      onKeyDown={e => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent.isComposing) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!e.repeat) toggleLock();
        } else if (!locked && e.key.startsWith('Arrow')) {
          e.preventDefault();
          const step = e.shiftKey ? 10 : 1;
          setProbe(p => ({
            x: clampPixel(p.x + (e.key === 'ArrowRight' ? step : e.key === 'ArrowLeft' ? -step : 0), 639),
            y: clampPixel(p.y + (e.key === 'ArrowDown' ? step : e.key === 'ArrowUp' ? -step : 0), 479),
          }));
        }
      }}>
      <img draggable={false} src="./assets/piper-detection.png" alt={zh ? 'PiPER 方块中心探测原始帧' : 'PiPER cube detection frame'}/>
      <i style={{left: probe.x / 640 * 100 + '%', top: probe.y / 480 * 100 + '%'}}/>
    </div>
    <aside className="lab-stack">
      <div className="lab-heading"><h3>{zh ? '空间坐标' : 'Coordinates'}</h3><span>640 × 480</span></div>
      <div className="lab-source"><Crosshair size={16}/>{reference ? (zh ? '原图记录 · 方块中心' : 'Recorded cube center') : (zh ? '交互估算' : 'Illustrative estimate')}</div>
      <dl className="lab-readout">
        {values.map((v,i) => <div key={i}><dt>{'XYZ'[i]}</dt><dd>{v.toFixed(4)} m</dd></div>)}
        <div><dt>UV</dt><dd>{probe.x}, {probe.y} px</dd></div>
      </dl>
      <div className="lab-actions">
        <button aria-pressed={locked} onClick={toggleLock}><LockKeyhole size={15}/>
          {locked ? (zh ? '解锁' : 'Unlock') : (zh ? '锁定' : 'Lock')}</button>
        <button onClick={() => { drag.current = null; setProbe(center); setLocked(false); }}><RotateCcw size={15}/>{zh ? '回到中心' : 'Recenter'}</button>
      </div>
      <p className="lab-caption">{locked
        ? (zh ? '坐标已锁定，解锁后可继续取样。' : 'Coordinates locked. Unlock to sample again.')
        : (zh ? '轻点或拖动取样，方向键微调。' : 'Tap or drag to sample. Use arrows to fine-tune.')}
        {zh ? '只有方块中心使用原图记录值。' : ' Only the cube center has recorded depth.'}</p>
    </aside>
  </div>;
}

const AgentScopeLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const modules = [
    {
      id: 'globe',
      name: { zh: '架构中枢', en: 'Architecture Globe (3D)' },
      route: '#/',
      stack: '3D Neural Sphere + Diff Queue',
      desc: {
        zh: '按真实目录逐层展开的 3D 旋转神经球：单击锁定球心并平滑缩放至 92% 视口，切换变动热点与护栏覆盖，集中处理红绿结构差异审核。',
        en: 'Interactive 3D rotatable neural globe aligned 1:1 with real directories — click-to-lock zoom, churn heatmaps, guardrail overlays & red/green diff review queue.',
      },
      ledger: 'SQLite::managed_features, diff_queue',
    },
    {
      id: 'features',
      name: { zh: '功能图谱与约束', en: 'Feature Atlas & Guardrails' },
      route: '#/features',
      stack: 'Tree + Canvas + Stop Review',
      desc: {
        zh: '目录、画布与详情共用节点 ID，展示 Agent 约束、功能说明与源码验证状态；Stop Review 锚定精确修改行并拦截反转分支误判。',
        en: 'Synchronized directory tree, canvas & guardrail cards backed by source-anchored Stop Review across TS, Python, C# & Godot .tscn.',
      },
      ledger: 'project-knowledge-tree/*.json',
    },
    {
      id: 'nightshift',
      name: { zh: '定时值守', en: 'Scheduled Night Watch' },
      route: '#/nightshift',
      stack: 'Codex + Antigravity Isolated',
      desc: {
        zh: '按本机计划在隔离项目副本中调度 Codex 或 Antigravity 执行夜间任务，绝不干扰当前桌面会话，产出变更统一回到架构中枢待审。',
        en: 'Schedules unattended Codex & Antigravity CLI runs in isolated project copies with live numbered logs and post-run diff review.',
      },
      ledger: 'SQLite::nightshift_jobs',
    },
    {
      id: 'records',
      name: { zh: '项目回忆录', en: 'Project Memoir' },
      route: '#/records',
      stack: 'Real Git Revision Ranges',
      desc: {
        zh: '按项目周期、月、周回看可核实的阶段成果与活跃足迹，仅记录真实捕获的 Git 提交区间与对话主题，杜绝无依据汇总。',
        en: 'Verifiable milestone timeline grouped by phase, month, and week anchored to real Git revision ranges and confirmed conversation subjects.',
      },
      ledger: 'SQLite::verified_memoirs',
    },
    {
      id: 'settings',
      name: { zh: '模型接入', en: 'Models & Desktop MCP' },
      route: '#/settings',
      stack: 'Hybrid Reduce + DPAPI + MCP',
      desc: {
        zh: 'API 优先 / Codex 与 Antigravity 订阅兜底的混合 Reduce 路由（OpenAiLedger 审计 + Ajv 严格校验 + DPAPI 加密 Key）及稳定桌面端 MCP。',
        en: 'Hybrid Reduce routing (API-first + Codex/Antigravity fallback, OpenAiLedger + Ajv + DPAPI) and stable ~/.agentscope/mcp desktop server.',
      },
      ledger: 'service/service.json (DPAPI)',
    },
    {
      id: 'tools',
      name: { zh: '设置与工具', en: 'Tools & Atomic Checkpoints' },
      route: '#/tools',
      stack: 'Atomic Workspace Rollback',
      desc: {
        zh: '本机保护点同步快照工作区文件、功能图谱与待审队列，确认回退前自动留存当前版本再联动恢复；配套原始会话、Git 分支与一键诊断。',
        en: 'Local Checkpoints snapshot workspace files + pending reviews together for atomic rollback, alongside raw transcripts, Git branches & diagnostics.',
      },
      ledger: 'Local Checkpoints + Backup API',
    },
  ];

  const [selected, setSelected] = useState(modules[0]);
  const zh = lang === 'zh';
  return <div className="lab-stack">
    <div className="lab-heading"><h3>{zh ? '浏览架构模块' : 'Architecture explorer'}</h3>
      <span>{zh ? '项目结构演示' : 'Project walkthrough'}</span>
    </div>
    <div className="lab-split">
      <div className="lab-options">
        {modules.map((module,i) => <button key={module.id} aria-pressed={selected.id === module.id} onClick={() => setSelected(module)}>
          <small>0{i + 1}</small>{module.name[lang]}<ChevronRight size={16}/>
        </button>)}
      </div>
      <div className="lab-detail" aria-live="polite">
        <div className="lab-source"><GitBranch size={16}/> {selected.route}</div>
        <h4>{selected.name[lang]}</h4>
        <p>{selected.desc[lang]}</p>
        <dl>
          <div><dt>{zh ? '组成' : 'Stack'}</dt><dd>{selected.stack}</dd></div>
          <div><dt>{zh ? '存储' : 'Storage'}</dt><dd>{selected.ledger}</dd></div>
        </dl>
      </div>
    </div>
  </div>;
};

const CantoLifeMenuLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const phrases = [
    {
      id: 'seat',
      canto: '一位，唔該。',
      jyutping: 'jat1 wai2, m4 goi1',
      gloss: { zh: '一位，谢谢。', en: 'Table for one, please.' },
      npc: '靚仔，幾多位呀？坐入面，睇吓餐牌先！',
      price: 0,
      tag: { zh: '入座', en: 'Seat' },
    },
    {
      id: 'bread',
      canto: '唔該，一個菠蘿油。',
      jyutping: 'm4 goi1, jat1 go3 bo1 lo4 jau4',
      gloss: { zh: '菠萝油', en: 'Pineapple Bun w/ Butter' },
      npc: '菠蘿油呀？趁熱食，唔好等嚿牛油溶晒呀！',
      price: 16,
      tag: { zh: 'HK$16', en: 'HK$16' },
    },
    {
      id: 'toast',
      canto: '我要一份西多士。',
      jyutping: 'ngo5 jiu3 jat1 fan6 sai1 do1 si2',
      gloss: { zh: '西多士', en: 'HK French Toast' },
      npc: '煉奶自己落，唔好當湯飲喎！',
      price: 24,
      tag: { zh: 'HK$24', en: 'HK$24' },
    },
    {
      id: 'noodles',
      canto: '要一碟乾炒牛河。',
      jyutping: 'jiu3 jat1 dip6 gon1 caau2 ngau4 ho2',
      gloss: { zh: '干炒牛河', en: 'Dry-Fried Beef Hor Fun' },
      npc: '鑊氣夠晒，隔籬枱都聞到呀！',
      price: 58,
      tag: { zh: 'HK$58', en: 'HK$58' },
    },
    {
      id: 'tea',
      canto: '一杯凍奶茶，唔該。',
      jyutping: 'jat1 bui1 dung3 naai5 caa4, m4 goi1',
      gloss: { zh: '冻奶茶', en: 'Iced HK Milk Tea' },
      npc: '凍奶茶一杯！飲完包你眼光光！',
      price: 22,
      tag: { zh: 'HK$22', en: 'HK$22' },
    },
    {
      id: 'bill',
      canto: '唔該，埋單。',
      jyutping: 'm4 goi1, maai4 daan1',
      gloss: { zh: '麻烦结账。', en: 'Check / Bill, please.' },
      npc: '多謝晒！得閒嚟飲茶呀！',
      price: 0,
      tag: { zh: '埋單', en: 'Bill' },
    },
  ];

  const [active, setActive] = useState(phrases[1]);
  const [trayIds, setTrayIds] = useState<string[]>(['bread', 'tea']);
  const [slowMode, setSlowMode] = useState(false);

  const zh = lang === 'zh';
  const [speech, setSpeech] = useState<'idle' | 'playing' | 'unavailable'>('idle');
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  const total = phrases.filter(p => trayIds.includes(p.id)).reduce((sum,p) => sum + p.price, 0);
  const stop = () => {
    if (current.current) {
      current.current = null;
      window.speechSynthesis.cancel();
    }
  };
  useEffect(() => {
    setSpeech('idle');
    return stop;
  }, []);
  function speak() {
    if (speech === 'playing') {
      stop();
      setSpeech('idle');
      return;
    }
    const synth = window.speechSynthesis;
    if (!synth || !window.SpeechSynthesisUtterance) return setSpeech('unavailable');
    const voices = synth.getVoices();
    const voice = voices.find(v => /^(yue|zh[-_]HK|zh[-_]yue)/i.test(v.lang));
    if (voices.length && !voice) return setSpeech('unavailable');
    const line = new SpeechSynthesisUtterance(active.canto);
    if (voice) line.voice = voice;
    line.lang = voice?.lang || 'zh-HK';
    line.rate = slowMode ? .75 : 1;
    current.current = line;
    line.onend = () => { if (current.current === line) setSpeech('idle'); };
    line.onerror = () => { if (current.current === line) setSpeech('unavailable'); };
    setSpeech('playing');
    synth.speak(line);
  }
  return <div className="lab-stack">
    <div className="lab-heading"><h3>{zh ? '茶餐厅点单' : 'Café role play'}</h3>
      <span className="lab-total" aria-live="polite">{zh ? '合计' : 'Total'} HK${total}</span>
    </div>
    <div className="lab-split">
      <div className="lab-options lab-menu">
        {phrases.map(p => {
          const added = trayIds.includes(p.id);
          return <button key={p.id} aria-pressed={active.id === p.id}
            aria-label={p.price ? p.gloss[lang] + ' ' + p.tag[lang] + (added ? (zh ? '，移除' : ', remove') : (zh ? '，加入' : ', add')) : p.gloss[lang]}
            onClick={() => {
              stop();
              setSpeech('idle');
              setActive(p);
              if (p.price) setTrayIds(ids => added ? ids.filter(id => id !== p.id) : [...ids, p.id]);
            }}>
            <span>{p.price ? p.gloss[lang] : p.tag[lang]}
              {p.price > 0 && <small>{p.tag[lang]}</small>}
            </span>
            {p.price === 0 ? <ChevronRight size={16}/> : added ? <Minus size={16}/> : <Plus size={16}/>}
          </button>;
        })}
      </div>
      <div className="lab-detail lab-dialogue">
        <div className="lab-source">{zh ? '我' : 'You'}</div>
        <h4 lang="zh-HK">{active.canto}</h4>
        <p>{active.jyutping}</p>
        <div className="lab-actions">
          <button onClick={speak}>{speech === 'playing' ? <AudioLines size={16}/> : <Volume2 size={16}/>}
            {speech === 'playing' ? (zh ? '停止' : 'Stop') : (zh ? '听粤语' : 'Listen')}</button>
          <button aria-pressed={slowMode} onClick={() => setSlowMode(v => !v)}>0.75×</button>
        </div>
        {speech === 'unavailable' && <p role="status" className="lab-caption">
          {zh ? '当前浏览器未提供可用的粤语语音。' : 'A Cantonese voice is unavailable in this browser.'}
        </p>}
        <div className="lab-source">{zh ? '店员' : 'Waiter'}</div>
        <p lang="zh-HK">{active.npc}</p>
      </div>
    </div>
    <div className="lab-tray">
      <span>{zh ? '已点' : 'Order'}</span>
      {phrases.filter(p => trayIds.includes(p.id)).map(p => <span key={p.id}><Check size={15}/>{p.gloss[lang]}</span>)}
      {!trayIds.length && <span>{zh ? '点击餐品加入' : 'Select an item to add it'}</span>}
    </div>
  </div>;
};

const VitrineRulerLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [budgetUsd, setBudgetUsd] = useState(3400);
  const [currency, setCurrency] = useState<'USD' | 'CNY' | 'EUR'>('USD');
  const rates = { USD: 1, CNY: 7.22, EUR: 0.92 };
  const symbols = { USD: '$', CNY: '¥', EUR: '€' };

  const sampleBags = [
    { name: 'LV Neverfull MM', house: 'Louis Vuitton', usd: 2030 },
    { name: 'Prada Re-Edition 2005', house: 'Prada', usd: 1990 },
    { name: 'Celine Triomphe Classique', house: 'Celine', usd: 3950 },
    { name: 'Loewe Puzzle Small', house: 'Loewe', usd: 3500 },
    { name: 'Dior Saddle Bag', house: 'Dior', usd: 4400 },
    { name: 'Chanel Classic Flap M', house: 'Chanel', usd: 10800 },
  ];

  const fmt = (usd: number) => `${symbols[currency]}${Math.round(usd * rates[currency]).toLocaleString()}`;
  const zh = lang === 'zh';
  const available = sampleBags.filter(bag => bag.usd <= budgetUsd).length;
  return <div className="lab-stack">
    <div className="lab-heading">
      <h3>{zh ? '预算橱窗' : 'Budget explorer'}</h3>
      <div className="lab-actions">
        {(['USD','CNY','EUR'] as const).map(ccy =>
          <button key={ccy} aria-pressed={currency === ccy} onClick={() => setCurrency(ccy)}>{ccy}</button>)}
      </div>
    </div>
    <div className="lab-budget">
      <div className="lab-heading">
        <strong>{fmt(budgetUsd)}</strong>
        <span>{available} / {sampleBags.length} {zh ? '款在预算内' : 'within budget'}</span>
      </div>
      <input type="range" min="1500" max="11500" step="100" value={budgetUsd}
        aria-label={zh ? '预算' : 'Budget'} aria-valuetext={fmt(budgetUsd)}
        onChange={e => setBudgetUsd(e.currentTarget.valueAsNumber)}/>
      <div className="lab-heading"><span>{fmt(1500)}</span><span>{fmt(11500)}</span></div>
    </div>
    <ul className="lab-bags">
      {sampleBags.map(bag => {
        const within = bag.usd <= budgetUsd;
        return <li key={bag.name} data-within={within}>
          <div><small>{bag.house}</small><span>{bag.name}</span></div>
          <strong>{fmt(bag.usd)}</strong>
          <span>{within ? (zh ? '预算内' : 'In budget') : bag.usd <= budgetUsd * 1.28
            ? '+' + fmt(bag.usd - budgetUsd) : (zh ? '超出预算' : 'Over budget')}</span>
        </li>;
      })}
    </ul>
    <p className="lab-caption">{zh ? '价格与汇率均为演示样本。差额在预算的 28% 以内时显示具体金额。' : 'Sample prices and exchange rates. Gaps up to 28% of budget are shown as amounts.'}</p>
  </div>;
};
