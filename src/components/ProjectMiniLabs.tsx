import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eraser, Film, Heart, Layers, Sparkles, Sliders, Cpu, Volume2 } from 'lucide-react';
import { FILM_SHOTS, Lang, MiniLabType } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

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

/* 1B. Qwen3.5-2B ChartQA Interactive LoRA Scope Ablation Explorer */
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
      tag: 'Exp 2 ★',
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
        zh: '★ Pareto 最优解：仅多微调 2 层 visual.merger（+0.010% 参数、+0.8% 耗时），保持 24 层 ViT 冻结保护精细 OCR，总错误降至 419（-28.7%），Val 与 Test 双第一！',
        en: '★ Pareto-Optimal: Adding just 2 visual.merger layers (+0.010% params, +0.8% time) boosts Human +10.64 pp while keeping the 24L ViT frozen to protect OCR, cutting errors 588 -> 419 (-28.7%).',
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

  return (
    <div className="space-y-4 rounded-xl border border-violet-500/30 bg-slate-950/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-mono text-violet-300 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5" />
          {lang === 'zh'
            ? '切换消融配置：实时透视 Qwen3.5-2B 模块解冻范围与 ChartQA 2,500 样本指标'
            : 'Toggle LoRA scopes to inspect Qwen3.5-2B trainable blocks & n=2,500 ChartQA metrics'}
        </span>
        <span className="text-[11px] font-mono text-emerald-300">
          RTX 5080 (sm_120) · seed=42
        </span>
      </div>

      {/* Scope Toggle Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {runs.map((r) => {
          const active = r.id === selected.id;
          return (
            <button
              key={r.id}
              onClick={() => {
                soundEngine.playTick(r.id === 'exp2' ? 840 : 680);
                setSelected(r);
              }}
              className={`p-2.5 rounded-xl border text-left font-mono transition-all cursor-pointer ${
                active
                  ? 'bg-violet-500/20 border-violet-400 text-white shadow-[0_0_16px_rgba(167,139,250,0.28)]'
                  : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="text-xs font-bold flex items-center justify-between">
                <span>{r.tag}</span>
                <span className={active ? 'text-cyan-300' : 'text-slate-500'}>{r.overall}%</span>
              </div>
              <div className="text-[10px] opacity-80 truncate mt-0.5">{r.scope}</div>
            </button>
          );
        })}
      </div>

      {/* Live Qwen3.5-2B Modular Pipeline Schematic */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">
        {[
          {
            key: 'vit',
            name: '24-Layer ViT Encoder',
            sub: 'Pretrained Visual OCR',
            on: selected.activeBlocks.vit,
          },
          {
            key: 'merger',
            name: '2-Layer Visual Merger',
            sub: 'Cross-Modal Projector',
            on: selected.activeBlocks.merger,
          },
          {
            key: 'llm',
            name: 'Hybrid LLM Backbone',
            sub: '18L DeltaNet + 6L Full Attn',
            on: selected.activeBlocks.llm,
          },
        ].map((blk) => (
          <div
            key={blk.key}
            className={`rounded-xl p-3 border transition-all ${
              blk.on
                ? 'bg-emerald-500/12 border-emerald-400/60 text-emerald-200'
                : 'bg-slate-900/60 border-slate-800 text-slate-400'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-[11px]">{blk.name}</span>
              <span
                className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                  blk.on ? 'bg-emerald-400 text-slate-950' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {blk.on ? 'LoRA r=16' : 'FROZEN'}
              </span>
            </div>
            <div className="text-[10px] opacity-75 mt-1">{blk.sub}</div>
          </div>
        ))}
      </div>

      {/* Animated Accuracy Bars */}
      <div className="space-y-2.5 bg-slate-900/75 border border-slate-800 rounded-xl p-3.5 font-mono">
        {[
          {
            label: lang === 'zh' ? 'Test Overall (n=2,500)' : 'Test Overall (n=2,500)',
            val: selected.overall,
            delta: selected.deltaOverall,
            color: 'from-cyan-400 to-violet-400',
          },
          {
            label: lang === 'zh' ? 'Test Human (高难推理)' : 'Test Human (Hard Reasoning)',
            val: selected.human,
            delta: selected.deltaHuman,
            color: 'from-amber-400 to-rose-400',
          },
          {
            label: lang === 'zh' ? 'Test Augmented (OCR 读数)' : 'Test Augmented (OCR)',
            val: selected.aug,
            delta: `${(selected.aug - 92.16 >= 0 ? '+' : '')}${(selected.aug - 92.16).toFixed(2)} pp`,
            color: 'from-emerald-400 to-cyan-400',
          },
        ].map((bar) => (
          <div key={bar.label} className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-slate-300">{bar.label}</span>
              <span className="text-white font-bold">
                {bar.val.toFixed(2)}%{' '}
                <span className="text-emerald-300 font-normal">({bar.delta})</span>
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${bar.color} transition-all duration-300`}
                style={{ width: `${bar.val}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Efficiency Strip & Insight */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
        <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2">
          <div className="text-[9px] text-slate-500">TRAINABLE</div>
          <div className="text-cyan-300 font-bold">{selected.paramsPct} ({selected.modules})</div>
        </div>
        <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2">
          <div className="text-[9px] text-slate-500">TRAIN TIME</div>
          <div className="text-amber-300 font-bold">{selected.timeMin}</div>
        </div>
        <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2">
          <div className="text-[9px] text-slate-500">PEAK VRAM</div>
          <div className="text-emerald-300 font-bold">{selected.vram}</div>
        </div>
        <div className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2">
          <div className="text-[9px] text-slate-500">TEST ERRORS</div>
          <div className="text-rose-300 font-bold">{selected.errors} / 2,500</div>
        </div>
      </div>

      <p className="text-xs text-slate-300 leading-relaxed">{selected.note[lang]}</p>
    </div>
  );
};

/* 1. PiPER RGB-D Interactive Depth Probe */
const PiperRgbdLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [probe, setProbe] = useState({ px: 50, py: 45, x: -0.1796, y: -0.1997, z: 0.805 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const u = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const v = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const nearCube = Math.hypot(u - 0.5, v - 0.45) < 0.08;
    const x = nearCube ? -0.1796 : -0.42 + u * 0.48;
    const y = nearCube ? -0.1997 : -0.36 + v * 0.34;
    const z = nearCube ? 0.805 : 0.788 + (1 - v) * 0.03;
    setProbe({ px: u * 100, py: v * 100, x, y, z });
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-mono text-slate-400">
        <span className="flex items-center gap-1.5 text-cyan-300">
          <Cpu className="w-3.5 h-3.5" />
          {lang === 'zh' ? '移动光标探测真实 Isaac Sim RGB-D 深度坐标' : 'Hover to probe real Isaac Sim RGB-D world coordinates'}
        </span>
        <span className="text-amber-300">
          XYZ: ({probe.x.toFixed(4)}, {probe.y.toFixed(4)}, {probe.z.toFixed(4)}) m
        </span>
      </div>
      <div
        onMouseMove={handleMove}
        className="relative rounded-xl overflow-hidden border border-cyan-500/30 cursor-crosshair select-none bg-slate-950"
      >
        <img src="./assets/piper-detection.png" alt="PiPER RGB-D Detection" className="w-full h-60 object-cover" />
        {/* Live Probe Reticle */}
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${probe.px}%`, top: `${probe.py}%` }}
        >
          <div className="w-9 h-9 rounded-full border border-cyan-400/90 flex items-center justify-center shadow-[0_0_16px_rgba(34,211,238,0.65)]">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
          <div className="mt-1 px-2 py-0.5 rounded bg-slate-950/90 border border-cyan-400/50 text-[10px] font-mono text-cyan-200 whitespace-nowrap">
            Z={probe.z.toFixed(3)}m · IK OK
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. AgentScope Phase 7C 4+2 Architecture Explorer */
const AgentScopeLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const modules = [
    {
      id: 'globe',
      name: { zh: '架构中枢 Architecture Globe', en: 'Architecture Globe (3D)' },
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
      name: { zh: '功能图谱与约束 Feature Atlas', en: 'Feature Atlas & Guardrails' },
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
      name: { zh: '定时值守 Night Watch', en: 'Scheduled Night Watch' },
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
      name: { zh: '项目回忆录 Project Memoir', en: 'Project Memoir' },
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
      name: { zh: '模型接入 Models & MCP', en: 'Models & Desktop MCP' },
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
      name: { zh: '设置与工具 Checkpoints & Git', en: 'Tools & Atomic Checkpoints' },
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

  return (
    <div className="space-y-3">
      <div className="text-xs font-mono text-emerald-300 flex items-center gap-1.5">
        <Layers className="w-3.5 h-3.5" />
        {lang === 'zh'
          ? '点击左侧 Phase 7C「深空遥测」4+2 工作台模块，检视 3D 架构球、MCP 与保护点回退设计'
          : 'Click any Phase 7C Dark Telemetry 4+2 module to inspect the 3D Globe, MCP & Checkpoint architecture'}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 rounded-xl border border-emerald-500/25 bg-slate-950/90 p-3">
        <div className="sm:col-span-5 space-y-1.5">
          {modules.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                soundEngine.playTick(720);
                setSelected(m);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg font-mono text-xs transition-all cursor-pointer border ${
                selected.id === m.id
                  ? 'bg-emerald-500/15 border-emerald-400/60 text-emerald-200'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {m.name[lang]}
            </button>
          ))}
        </div>
        <div className="sm:col-span-7 rounded-lg bg-slate-900/80 border border-slate-800 p-4 flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-mono text-xs text-emerald-300 font-semibold">{selected.route}</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-cyan-300">{selected.stack}</span>
            </div>
            <h4 className="text-sm font-semibold text-white mb-2">{selected.name[lang]}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{selected.desc[lang]}</p>
          </div>
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>STORE: {selected.ledger}</span>
            <span className="text-emerald-400 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> PORT 5189
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2B. CantoLife Interactive Wong Kee Cha Chaan Teng Cantonese Phrase & Ordering Lab */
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

  const speakPhrase = (text: string, slow: boolean) => {
    soundEngine.playTick(slow ? 620 : 780);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'zh-HK';
        utter.rate = slow ? 0.75 : 1.0;
        window.speechSynthesis.speak(utter);
      } catch {
        // Fallback silently if browser voice unavailable
      }
    }
  };

  const toggleItem = (p: (typeof phrases)[number]) => {
    setActive(p);
    soundEngine.playConfirm();
    if (p.price > 0) {
      setTrayIds((prev) => (prev.includes(p.id) ? prev.filter((id) => id !== p.id) : [...prev, p.id]));
    }
  };

  const totalHkd = phrases.filter((p) => trayIds.includes(p.id)).reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="space-y-3 rounded-xl border border-rose-500/30 bg-slate-950/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-rose-300 flex items-center gap-1.5">
          <Volume2 className="w-3.5 h-3.5" />
          {lang === 'zh'
            ? '旺記茶餐廳（深水埗）交互粤语点单台 · 点击餐牌试听粤拼与昌叔回应'
            : 'Wong Kee Cha Chaan Teng Lab · Click menu phrases for Jyutping & Uncle Cheung replies'}
        </span>
        <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/40 text-amber-200">
          {lang === 'zh' ? `当前账单 HK$${totalHkd}` : `Bill: HK$${totalHkd}`}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {phrases.map((p) => {
          const isCurrent = active.id === p.id;
          const ordered = trayIds.includes(p.id);
          return (
            <button
              key={p.id}
              onClick={() => toggleItem(p)}
              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-rose-500/18 border-rose-400 text-white shadow-[0_0_16px_rgba(251,113,133,0.22)]'
                  : ordered
                  ? 'bg-amber-500/10 border-amber-400/45 text-amber-100'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-xs font-semibold">
                <span className="truncate">{p.gloss[lang]}</span>
                <span className="text-[10px] font-mono text-amber-300 shrink-0">{p.tag[lang]}</span>
              </div>
              <div className="text-[11px] text-slate-400 truncate mt-0.5">{p.canto}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl bg-[#0B1C1B]/95 border border-emerald-500/35 p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-base font-bold text-white">{active.canto}</div>
            <div className="text-xs font-mono text-cyan-300 mt-0.5">{active.jyutping}</div>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                setSlowMode(false);
                speakPhrase(active.canto, false);
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-[11px] font-mono text-emerald-200 cursor-pointer"
            >
              ▶ {lang === 'zh' ? '听示范' : 'Speak'}
            </button>
            <button
              onClick={() => {
                setSlowMode(true);
                speakPhrase(active.canto, true);
              }}
              className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono cursor-pointer ${
                slowMode
                  ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                  : 'bg-slate-900 border-slate-700 text-slate-300 hover:text-white'
              }`}
            >
              0.75× {lang === 'zh' ? '慢读' : 'Slow'}
            </button>
          </div>
        </div>
        <div className="pt-2 border-t border-emerald-500/20 text-xs text-slate-200 flex items-start gap-2">
          <span className="px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300 font-mono text-[10px] shrink-0">
            昌叔
          </span>
          <span className="leading-relaxed">{active.npc}</span>
        </div>
      </div>
    </div>
  );
};

/* 3. LA VITRINE Interactive Budget Slider Mini-Demo */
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

  return (
    <div className="space-y-3 rounded-xl border border-amber-500/25 bg-slate-950/90 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
          <Sliders className="w-3.5 h-3.5" />
          <span>{lang === 'zh' ? '拖动预算标尺，实时切分橱窗陈列' : 'Slide budget to partition the vitrine in real time'}</span>
        </div>
        <div className="flex items-center gap-1">
          {(['USD', 'CNY', 'EUR'] as const).map((c) => (
            <button
              key={c}
              onClick={() => {
                soundEngine.playTick(700);
                setCurrency(c);
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-mono cursor-pointer ${
                currency === c ? 'bg-amber-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-slate-400">{lang === 'zh' ? '你的预算' : 'YOUR BUDGET'}</span>
          <span className="text-amber-300 font-bold text-sm">{fmt(budgetUsd)}</span>
        </div>
        <input
          type="range"
          min={1500}
          max={11500}
          step={100}
          value={budgetUsd}
          onChange={(e) => setBudgetUsd(Number(e.target.value))}
          className="w-full accent-amber-400 cursor-pointer"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {sampleBags.map((bag) => {
          const inBudget = bag.usd <= budgetUsd;
          const stretch = !inBudget && bag.usd <= budgetUsd * 1.28;
          return (
            <div
              key={bag.name}
              className={`p-2.5 rounded-lg border transition-all ${
                inBudget
                  ? 'bg-emerald-500/10 border-emerald-400/50'
                  : stretch
                  ? 'bg-amber-500/10 border-amber-400/50'
                  : 'bg-slate-900/50 border-slate-800 opacity-45'
              }`}
            >
              <div className="text-[10px] font-mono text-slate-400 uppercase">{bag.house}</div>
              <div className="text-xs font-semibold text-slate-100 truncate">{bag.name}</div>
              <div className="mt-1 flex items-center justify-between text-[11px] font-mono">
                <span className="text-slate-200">{fmt(bag.usd)}</span>
                <span
                  className={
                    inBudget ? 'text-emerald-400' : stretch ? 'text-amber-300' : 'text-slate-500'
                  }
                >
                  {inBudget
                    ? lang === 'zh'
                      ? '预算内'
                      : 'IN'
                    : stretch
                    ? lang === 'zh'
                      ? '差一点'
                      : 'STRETCH'
                    : '—'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* 4. Blackboard Interactive Chalkboard Mini-Pad */
const BlackboardMiniLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [chalk, setChalk] = useState('#f8fafc');
  const colors = ['#f8fafc', '#fde047', '#67e8f9', '#86efac', '#fda4af', '#fdba74'];

  const clearBoard = () => {
    soundEngine.playTick(500);
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
  };

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText(lang === 'zh' ? '试试在这里用粉笔涂鸦 →' : 'Try sketching with chalk here ->', 18, 30);
  }, [lang]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
      y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
    };
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {colors.map((col) => (
            <button
              key={col}
              onClick={() => {
                soundEngine.playTick(760);
                setChalk(col);
              }}
              className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                chalk === col ? 'scale-125 border-white' : 'border-slate-700'
              }`}
              style={{ backgroundColor: col }}
              aria-label={`Chalk ${col}`}
            />
          ))}
        </div>
        <button
          onClick={clearBoard}
          className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
        >
          <Eraser className="w-3.5 h-3.5" />
          {lang === 'zh' ? '擦黑板' : 'Erase'}
        </button>
      </div>
      <div className="rounded-xl p-2 bg-gradient-to-br from-amber-900/70 to-amber-950/90 border border-amber-700/60 shadow-inner">
        <canvas
          ref={canvasRef}
          width={640}
          height={210}
          onPointerDown={(e) => {
            drawing.current = true;
            last.current = getPos(e);
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (!drawing.current || !last.current) return;
            const c = canvasRef.current;
            const ctx = c?.getContext('2d');
            if (!ctx) return;
            const pos = getPos(e);
            ctx.strokeStyle = chalk;
            ctx.lineWidth = 3.2;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.shadowColor = chalk;
            ctx.shadowBlur = 1.5;
            ctx.beginPath();
            ctx.moveTo(last.current.x, last.current.y);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
            last.current = pos;
          }}
          onPointerUp={() => {
            drawing.current = false;
            last.current = null;
          }}
          className="w-full h-44 rounded-lg bg-[#163327] cursor-crosshair touch-none block"
        />
      </div>
    </div>
  );
};

/* 5. 8:00 AM Interactive 5-Act / 24-Shot Seedance Timeline */
const FilmTimelineLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [idx, setIdx] = useState(0);
  const current = FILM_SHOTS[idx];

  return (
    <div className="space-y-3 rounded-xl border border-rose-500/25 bg-slate-950/90 p-4">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-rose-300 flex items-center gap-1.5">
          <Film className="w-3.5 h-3.5" />
          {lang === 'zh' ? '24 组 Seedance V2 镜号交互时间轴' : 'Interactive 24-Shot Seedance V2 Timeline'}
        </span>
        <span className="text-slate-400">
          {current.act} · {current.id}
        </span>
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {FILM_SHOTS.map((shot, i) => (
          <button
            key={shot.id}
            onClick={() => {
              soundEngine.playTick(600 + i * 55);
              setIdx(i);
            }}
            className={`px-2 py-2 rounded-lg font-mono text-[11px] border transition-all cursor-pointer ${
              i === idx
                ? 'bg-rose-500/20 border-rose-400 text-rose-200 font-semibold'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <div>{shot.act}</div>
            <div className="text-[10px] opacity-80">{shot.id}</div>
          </button>
        ))}
      </div>
      <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-3.5">
        <div className="text-sm font-semibold text-white mb-1">{current.title[lang]}</div>
        <p className="text-xs text-slate-300 leading-relaxed">{current.desc[lang]}</p>
      </div>
    </div>
  );
};

/* 6. Tiny Break Procedural Desktop Pet Toy */
const TinyBreakPetLab: React.FC<{ lang: Lang }> = ({ lang }) => {
  const [petType, setPetType] = useState<'cat' | 'capybara' | 'fox'>('cat');
  const [intimacy, setIntimacy] = useState(42);
  const [purr, setPurr] = useState(false);

  const handlePet = () => {
    soundEngine.playConfirm();
    setIntimacy((v) => v + 1);
    setPurr(true);
    setTimeout(() => setPurr(false), 750);
  };

  const palette = {
    cat: { body: '#f59e0b', ear: '#fbbf24', belly: '#fef3c7', label: lang === 'zh' ? '小橘猫' : 'Orange Cat' },
    capybara: { body: '#92623a', ear: '#784c29', belly: '#d6b492', label: lang === 'zh' ? '水豚' : 'Capybara' },
    fox: { body: '#ea580c', ear: '#9a3412', belly: '#fff7ed', label: lang === 'zh' ? '小狐狸' : 'Little Fox' },
  }[petType];

  return (
    <div className="rounded-xl border border-amber-500/25 bg-slate-950/90 p-4 flex flex-col sm:flex-row items-center gap-4">
      <button
        onClick={handlePet}
        className="relative group w-32 h-32 rounded-2xl bg-slate-900/90 border border-amber-500/30 flex items-center justify-center cursor-pointer hover:border-amber-400 transition-all shrink-0"
        title={lang === 'zh' ? '点我摸摸头！' : 'Click to pet!'}
      >
        {/* 100% Procedural SVG Pet matching Tiny Break zero-bitmap philosophy */}
        <svg viewBox="0 0 120 120" className={`w-24 h-24 transition-transform ${purr ? 'scale-110 -translate-y-1' : 'group-hover:scale-105'}`}>
          {/* Ears */}
          <polygon points="28,46 36,18 54,36" fill={palette.ear} />
          <polygon points="92,46 84,18 66,36" fill={palette.ear} />
          {/* Body */}
          <ellipse cx="60" cy="70" rx="34" ry="30" fill={palette.body} />
          <ellipse cx="60" cy="78" rx="20" ry="16" fill={palette.belly} />
          {/* Eyes */}
          {purr ? (
            <>
              <path d="M42 60 Q48 54 54 60" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M66 60 Q72 54 78 60" stroke="#1e293b" strokeWidth="3" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="48" cy="59" r="4" fill="#0f172a" />
              <circle cx="72" cy="59" r="4" fill="#0f172a" />
              <circle cx="49.5" cy="57.5" r="1.4" fill="#fff" />
              <circle cx="73.5" cy="57.5" r="1.4" fill="#fff" />
            </>
          )}
          {/* Nose & Smile */}
          <polygon points="57,66 63,66 60,70" fill="#fb7185" />
          <path d="M54 72 Q60 77 66 72" stroke="#1e293b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
        {purr && (
          <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-mono flex items-center gap-1 animate-bounce">
            <Heart className="w-3 h-3 fill-white" /> +1
          </span>
        )}
      </button>

      <div className="flex-1 space-y-2.5 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-mono text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{lang === 'zh' ? '零位图程序化渲染体验 · 点它摸摸头' : 'Zero-Bitmap Procedural Pet Demo · Click to Pet'}</span>
        </div>
        <div className="text-xs text-slate-300">
          {lang === 'zh'
            ? `当前伙伴：${palette.label} · 亲密度 Lv.4 (${intimacy} ★) — 记得每 45 分钟起身活动一下哦！`
            : `Active Companion: ${palette.label} · Intimacy Lv.4 (${intimacy} ★) — Take a healthy break every 45 min!`}
        </div>
        <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
          {(['cat', 'capybara', 'fox'] as const).map((k) => (
            <button
              key={k}
              onClick={() => {
                soundEngine.playTick(740);
                setPetType(k);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-mono cursor-pointer border ${
                petType === k
                  ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                  : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              {k === 'cat' ? (lang === 'zh' ? '小橘猫' : 'Cat') : k === 'capybara' ? (lang === 'zh' ? '水豚' : 'Capybara') : lang === 'zh' ? '小狐狸' : 'Fox'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
