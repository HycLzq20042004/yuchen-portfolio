import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Copy, Github, Globe, Printer, X } from 'lucide-react';
import { EXPERIENCES, Lang, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface CVModalProps {
  open: boolean;
  lang: Lang;
  onToggleLang: () => void;
  onClose: () => void;
}

export const CVModal: React.FC<CVModalProps> = ({ open, lang, onToggleLang, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    soundEngine.playConfirm();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="cv-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="cv-print-root fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            id="printable-cv" role="dialog" aria-modal="true" aria-label={lang === 'zh' ? '个人简历' : 'CV'}
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#101113] border border-[var(--edge)] shadow-2xl"
          >
        {/* Top Toolbar (hidden on print) */}
        <div className="cv-tools sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-[#101113]/95 backdrop-blur-xl border-b border-slate-800 print:hidden">
          <div className="font-mono text-xs text-[var(--accent-main)]">
            CURRICULUM VITAE // {lang === 'zh' ? '最新中文版 (2026.12)' : 'LATEST ENGLISH CV (DEC 2026)'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundEngine.playTick(700);
                onToggleLang();
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 hover:text-white cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'zh' ? 'EN' : '中文'}
            </button>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-slate-200 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied' : 'Email'}
            </button>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[var(--accent-main)]/60 bg-[var(--accent-aura)] text-xs font-mono text-[var(--accent-main)] hover:brightness-110 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{lang === 'zh' ? '打印 / 存 PDF' : 'Print / PDF'}</span>
              <span className="sm:hidden">PDF</span>
            </button>
            <button
              autoFocus aria-label={lang === 'zh' ? '关闭简历' : 'Close CV'}
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-200 print:text-slate-900">
          {/* Header */}
          <div className="border-b border-slate-800 print:border-slate-300 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white print:text-black">
                {lang === 'zh' ? '黄宇辰 · Yuchen Huang' : 'YUCHEN HUANG'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--accent-main)] print:text-slate-700 font-mono mt-1">
                {lang === 'zh'
                  ? '香港大学电子工程 (BEng) · 申请 MSc(Eng) Robotics and Intelligent Systems'
                  : 'BEng Electronic Engineering, HKU · MSc(Eng) Robotics and Intelligent Systems Applicant'}
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 print:text-slate-600 space-y-0.5 sm:text-right sm:shrink-0 sm:whitespace-nowrap">
              <div>{PROFILE.location[lang]}</div>
              <div>{PROFILE.email}</div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--accent-main)] print:text-slate-800 hover:underline"
              >
                <Github className="w-3 h-3" /> github.com/{PROFILE.handle}
              </a>
            </div>
          </div>

          {/* Education */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent-main)] print:text-slate-800">
              {lang === 'zh' ? '教育背景 · EDUCATION' : 'EDUCATION'}
            </h3>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="font-semibold text-white print:text-black">{PROFILE.degree[lang]}</div>
              <div className="font-mono text-xs text-slate-400 print:text-slate-600">{PROFILE.period}</div>
            </div>
            <div className="text-xs font-mono text-emerald-300 print:text-slate-700">
              Cumulative GPA: {PROFILE.gpa} (Official Transcript)
            </div>
          </section>

          {/* Flagship Projects */}
          <section className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent-main)] print:text-slate-800">
              {lang === 'zh' ? '核心科研与技术项目 · SELECTED PROJECTS' : 'SELECTED ROBOTICS & TECHNICAL PROJECTS'}
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <div className="font-semibold text-white print:text-black">
                    {lang === 'zh'
                      ? 'Emerge Robotics — AgileX PiPER 双臂仿真栈（Isaac Sim v2 / MuJoCo / Isaac Lab v3.0 · 3 开源仓库）'
                      : 'Emerge Robotics — AgileX PiPER Bimanual Stack (Isaac Sim v2 / MuJoCo / Isaac Lab v3.0 · 3 Public Repos)'}
                  </div>
                  <div className="font-mono text-xs text-slate-400">2026 – Present</div>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs sm:text-sm text-slate-300 print:text-slate-700 list-disc pl-5">
                  {EXPERIENCES[0].bullets[lang].map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                  <li>
                    {lang === 'zh'
                      ? '开源三套独立机器人仿真与控制仓库：piper-digital-twin-v2（1:1 四臂 Tracer2 USD、闭环双臂 T 恤揉团-展开-收袖-Bézier 翻下摆-撤手复查与 50ms HDF5 采集）、piper-mujoco-twin（原生 MuJoCo 网页示教台 + ZeroMQ/HTTP 远程 4090 VLA 协议与 500ms 看门狗）、piper-reach（Isaac Lab v3.0 / Newton 512 并行 PPO 任务套件）。'
                      : 'Open-sourced 3 standalone robotics repos: piper-digital-twin-v2 (1:1 4-arm Tracer2 USD, closed-loop dual-arm T-shirt scrambling/unfolding/Bézier folding & post-release verified 50ms HDF5 capture), piper-mujoco-twin (native MuJoCo web console + ZeroMQ/HTTP remote 4090 VLA bridge & 500ms watchdog), and piper-reach (Isaac Lab v3.0 / Newton 512-env PPO suite).'}
                  </li>
                </ul>
              </div>
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <div className="font-semibold text-white print:text-black">
                    {lang === 'zh'
                      ? 'AgentScope — 智能体开发工作台（香港大学毕业设计 · 导师 Prof. Edith Ngai）'
                      : 'AgentScope — Agentic AI Workbench (Final-Year Design Project · Supervisor: Prof. Edith Ngai)'}
                  </div>
                  <div className="font-mono text-xs text-slate-400">2026 – Present</div>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs sm:text-sm text-slate-300 print:text-slate-700 list-disc pl-5">
                  <li>
                    {lang === 'zh'
                      ? '负责需求分析与交互设计，构建 React 前端六大核心分区，实现任务、知识树与开发记录全周期管理。'
                      : 'Conduct requirements analysis & interaction design, developing React-based interfaces for task, knowledge and development-record management.'}
                  </li>
                  <li>
                    {lang === 'zh'
                      ? '演进至 Phase 7C「深空遥测」4+2 架构，构建 3D 旋转架构神经球、源码锚定行级 Stop Review（TS/Python/C#/Godot）、隔离副本定时值守、工作区与待审队列原子保护点回退及稳定桌面端 MCP 护栏服务（Codex & Antigravity）。'
                      : 'Evolved to Phase 7C Dark Telemetry 4+2 architecture with a 3D Architecture Globe, source-anchored exact-line Stop Review (TS/Python/C#/Godot), isolated Scheduled Night Watch, atomic workspace+review Checkpoints rollback & desktop MCP guardrail server.'}
                  </li>
                </ul>
              </div>
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <div className="font-semibold text-white print:text-black">
                    {lang === 'zh'
                      ? 'Qwen3.5-2B ChartQA LoRA — 多模态 BF16 微调与模块范围消融 (HKU ELEC4542 · MIT 开源)'
                      : 'Qwen3.5-2B ChartQA LoRA — Controlled BF16 Fine-Tuning & Module-Scope Ablation (HKU ELEC4542 · MIT)'}
                  </div>
                  <div className="font-mono text-xs text-slate-400">Nov 2026</div>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs sm:text-sm text-slate-300 print:text-slate-700 list-disc pl-5">
                  <li>
                    {lang === 'zh'
                      ? '在 16GB 显存 RTX 5080 上对 Qwen3.5-2B 开展严格控变量三组消融（llm_only / llm_and_vision / full），Pareto 最优 Exp 2（0.764% 参数、6.38 GB 峰值显存）将完整 2,500 样本测试集准确率从 76.48% 提至 83.24%（Human +10.64 pp，总错误 -28.7%）。'
                      : 'Executed controlled 3-scope BF16 LoRA ablation on a 16GB RTX 5080 (sm_120); Pareto-optimal Exp 2 (0.764% params, 6.38 GB peak VRAM) lifted full n=2,500 ChartQA Test Accuracy from 76.48% to 83.24% (+10.64 pp Human, -28.7% errors).'}
                  </li>
                  <li>
                    {lang === 'zh'
                      ? '构建单基座权重共享的低显存 Gradio 对比演示（~4.4 GB VRAM）、18 项 Relaxed Accuracy 单元测试与 4 张论文级图表。'
                      : 'Built a ~4.4 GB VRAM side-by-side Gradio demo via single-base adapter toggling, 18/18 pytest metric boundary tests, and camera-ready paper figures.'}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Industrial Internships */}
          <section className="space-y-3">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent-main)] print:text-slate-800">
              {lang === 'zh' ? '产业实习经历 · INDUSTRIAL EXPERIENCE' : 'INDUSTRIAL EXPERIENCE'}
            </h3>
            <div className="space-y-4">
              {EXPERIENCES.slice(1).map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <div className="font-semibold text-white print:text-black">
                      {exp.org[lang]} — <span className="text-[var(--accent-main)] print:text-slate-800">{exp.role[lang]}</span>
                    </div>
                    <div className="font-mono text-xs text-slate-400">{exp.period}</div>
                  </div>
                  <ul className="mt-1 space-y-1 text-xs sm:text-sm text-slate-300 print:text-slate-700 list-disc pl-5">
                    {exp.bullets[lang].map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[var(--accent-main)] print:text-slate-800">
              {lang === 'zh' ? '专业技能 · TECHNICAL SKILLS' : 'TECHNICAL SKILLS'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-slate-700">
              <div>
                <strong className="text-white print:text-black">Robotics &amp; VLA: </strong>
                NVIDIA Isaac Sim 6.2 (GPU Cloth), Isaac Lab v3.0 (Newton / MJWarp), MuJoCo, ZeroMQ VLA, π₀.₅, Real-Robot Teleop
              </div>
              <div>
                <strong className="text-white print:text-black">VLM &amp; Hardware: </strong>
                PyTorch BF16 LoRA (Qwen3.5-2B), Verilog HDL, FSM, Xilinx Vivado, Oscilloscope, FPGA/MCU Flashing, KiCad PCB
              </div>
              <div>
                <strong className="text-white print:text-black">Software &amp; Systems: </strong>
                Python, TypeScript, Bun (Harness Lab), React 19, Fastify, SQLite WAL, WebSocket, MCP, Sherpa-ONNX ASR, C# / .NET 8 WPF, Godot 4.7 (3D/C#), Cocos 3.8, Flutter v1.0
              </div>
              <div>
                <strong className="text-white print:text-black">Data &amp; Media Tools: </strong>
                MATLAB Image Processing, LabVIEW, AutoCAD, OpenSCAD / Parametric STL, Linux/SSH, Playwright, Seedance V2 AI Video Pipeline
              </div>
            </div>
          </section>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
