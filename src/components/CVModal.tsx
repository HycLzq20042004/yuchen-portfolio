import React, { useEffect } from 'react';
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

  if (!open) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    soundEngine.playConfirm();
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        id="printable-cv"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0A0F1A] border border-cyan-500/30 shadow-2xl"
      >
        {/* Top Toolbar (hidden on print) */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 bg-[#0A0F1A]/95 backdrop-blur-xl border-b border-slate-800 print:hidden">
          <div className="font-mono text-xs text-cyan-300">
            CURRICULUM VITAE // {lang === 'zh' ? '最新中文版 (2026.11)' : 'LATEST ENGLISH CV (NOV 2026)'}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundEngine.playTick(700);
                onToggleLang();
              }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-amber-300 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'zh' ? 'Switch to EN CV' : '切换中文简历'}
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
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/20 border border-cyan-400/60 text-xs font-mono text-cyan-200 hover:bg-cyan-500/30 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              {lang === 'zh' ? '打印 / 存 PDF' : 'Print / PDF'}
            </button>
            <button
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
              <p className="text-xs sm:text-sm text-cyan-300 print:text-slate-700 font-mono mt-1">
                {lang === 'zh'
                  ? '香港大学电子工程 (BEng) · 申请 MSc(Eng) Robotics and Intelligent Systems'
                  : 'BEng Electronic Engineering, HKU · MSc(Eng) Robotics and Intelligent Systems Applicant'}
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 print:text-slate-600 space-y-0.5 sm:text-right">
              <div>{PROFILE.location[lang]}</div>
              <div>{PROFILE.email}</div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-cyan-300 print:text-slate-800 hover:underline"
              >
                <Github className="w-3 h-3" /> github.com/{PROFILE.handle}
              </a>
            </div>
          </div>

          {/* Education */}
          <section className="space-y-1.5">
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 print:text-slate-800">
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
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 print:text-slate-800">
              {lang === 'zh' ? '核心科研与技术项目 · SELECTED PROJECTS' : 'SELECTED ROBOTICS & TECHNICAL PROJECTS'}
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <div className="font-semibold text-white print:text-black">
                    {lang === 'zh'
                      ? 'Emerge Robotics — AgileX PiPER 双臂机器人仿真与 VLA 操控'
                      : 'Emerge Robotics — Bimanual Robotic Manipulation (HKU InnoWing)'}
                  </div>
                  <div className="font-mono text-xs text-slate-400">2026 – Present</div>
                </div>
                <ul className="mt-1.5 space-y-1 text-xs sm:text-sm text-slate-300 print:text-slate-700 list-disc pl-5">
                  {EXPERIENCES[0].bullets[lang].map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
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
                      ? '推进本地 Fastify / SQLite 后端与结构化信息提炼流程，在合成数据、Mock 模型及《裂土之誓》真实副本中完成闭环验收。'
                      : 'Contribute to a local Fastify/SQLite backend and structured information-extraction workflow; validated core flows using synthetic data, mock models, and real codebase acceptance.'}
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
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 print:text-slate-800">
              {lang === 'zh' ? '产业实习经历 · INDUSTRIAL EXPERIENCE' : 'INDUSTRIAL EXPERIENCE'}
            </h3>
            <div className="space-y-4">
              {EXPERIENCES.slice(1).map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <div className="font-semibold text-white print:text-black">
                      {exp.org[lang]} — <span className="text-cyan-300 print:text-slate-800">{exp.role[lang]}</span>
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
            <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 print:text-slate-800">
              {lang === 'zh' ? '专业技能 · TECHNICAL SKILLS' : 'TECHNICAL SKILLS'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 print:text-slate-700">
              <div>
                <strong className="text-white print:text-black">Robotics & VLA: </strong>
                NVIDIA Isaac Sim, Isaac Lab, Digital-Twin Workcells, π₀.₅ VLA Workflow, Real-Robot Demo Collection
              </div>
              <div>
                <strong className="text-white print:text-black">Digital & Hardware: </strong>
                Verilog HDL, FSM, Xilinx Vivado, Oscilloscope, Multimeter, FPGA/MCU Flashing, KiCad PCB, PSpice
              </div>
              <div>
                <strong className="text-white print:text-black">Software & Full-Stack: </strong>
                Python, TypeScript, React 19, Fastify, SQLite, C# (.NET 8), Godot 4.7, Dart/Flutter, Electron
              </div>
              <div>
                <strong className="text-white print:text-black">Data & Media Tools: </strong>
                MATLAB Image Processing, LabVIEW, AutoCAD, Linux/SSH, Playwright, Seedance V2 AI Video Pipeline
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
