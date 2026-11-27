import React, { useEffect, useRef, useState } from 'react';
import { Activity, Cpu, GraduationCap, MapPin, Pause, Play, Zap } from 'lucide-react';
import { EXPERIENCES, ExperienceItem, Lang, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

interface HardwareLabSectionProps {
  lang: Lang;
}

export const HardwareLabSection: React.FC<HardwareLabSectionProps> = ({ lang }) => {
  const [selected, setSelected] = useState<ExperienceItem>(EXPERIENCES[0]);
  const [paused, setPaused] = useState(false);
  const [glitchInject, setGlitchInject] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let phase = 0;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, rect.width);
      const h = Math.max(200, rect.height);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!paused) phase += 0.045;

      // Oscilloscope Dark Phosphor Screen
      ctx.fillStyle = '#050911';
      ctx.fillRect(0, 0, w, h);

      // Graticule grid
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.09)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += w / 10) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += h / 6) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const mode = selected.signalType;

      if (mode === 'FPGA_FSM') {
        // Multi-channel Verilog HDL Logic Analyzer for LN130BSI Image Sensor
        const channels = [
          { name: 'CLK_50M', color: '#22d3ee', type: 'clk' },
          { name: 'FSM_EXP', color: '#f59e0b', type: 'exp' },
          { name: 'LINE_VAL', color: '#10b981', type: 'line' },
          { name: 'DATA[11:0]', color: '#a78bfa', type: 'bus' },
        ];
        const rowH = h / channels.length;
        channels.forEach((ch, idx) => {
          const baseY = rowH * idx + rowH * 0.68;
          const amp = rowH * 0.38;
          ctx.fillStyle = ch.color;
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillText(ch.name, 10, rowH * idx + 15);

          ctx.strokeStyle = ch.color;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          for (let x = 82; x < w - 10; x += 2) {
            const t = (x - 82) * 0.06 + phase * 1.4;
            let level = 0;
            if (ch.type === 'clk') {
              level = Math.sin(t * 2.5) > 0 ? 1 : 0;
            } else if (ch.type === 'exp') {
              level = (t % 12) < 5 ? 1 : 0;
            } else if (ch.type === 'line') {
              level = (t % 12) >= 5.5 && (t % 12) < 10.5 ? 1 : 0;
            } else {
              level = Math.sin(t * 4.2) > 0 ? 1 : 0;
            }
            const y = baseY - level * amp;
            if (x === 82) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
      } else if (mode === 'HARDWARE_SDI') {
        // DJ200 Endoscope Power-Cycle & HD-SDI Oscilloscope with Glitch Capture
        const drawTrace = (
          label: string,
          color: string,
          offsetY: number,
          fn: (t: number) => number
        ) => {
          ctx.fillStyle = color;
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillText(label, 12, offsetY - 26);
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.shadowColor = color;
          ctx.shadowBlur = 6;
          ctx.beginPath();
          for (let x = 10; x < w - 10; x += 2) {
            const t = x * 0.032 + phase;
            const y = offsetY + fn(t);
            if (x === 10) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.shadowBlur = 0;
        };

        drawTrace('CH1 · HD-SDI CLOCK (DJ200)', '#22d3ee', h * 0.34, (t) => {
          const spike = glitchInject && Math.abs((t % 11) - 5.5) < 0.35 ? -26 : 0;
          return Math.sin(t * 3.1) * 18 + Math.sin(t * 9.3) * 4 + spike;
        });

        drawTrace('CH2 · 3V3 RAIL (>90°C SOAK)', '#f59e0b', h * 0.74, (t) => {
          const dip = glitchInject && Math.abs((t % 11) - 5.5) < 0.5 ? 18 : 0;
          return Math.sin(t * 0.9) * 5 + (Math.random() - 0.5) * 1.4 + dip;
        });
      } else if (mode === 'ROBOTICS_VLA') {
        // Dual-arm PiPER Joint Velocity + VLA π0.5 Action Chunk Confidence
        const traces = [
          { label: 'CH1 · PiPER_R J1-J6 IK TRAJ', color: '#22d3ee', amp: 24, freq: 1.4, y: h * 0.33 },
          { label: 'CH2 · π₀.₅ ACTION CHUNK TORQUE', color: '#10b981', amp: 20, freq: 2.3, y: h * 0.72 },
        ];
        traces.forEach((tr) => {
          ctx.fillStyle = tr.color;
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillText(tr.label, 12, tr.y - 28);
          ctx.strokeStyle = tr.color;
          ctx.lineWidth = 2;
          ctx.shadowColor = tr.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          for (let x = 10; x < w - 10; x += 2) {
            const t = x * 0.025 + phase;
            const y = tr.y + Math.sin(t * tr.freq) * tr.amp + Math.cos(t * tr.freq * 2.1) * 7;
            if (x === 10) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.shadowBlur = 0;
        });
      } else {
        // 3-Phase Balanced Power Bus (Jinshi Electric Power Design)
        const phases = [
          { name: 'PHASE A (0°)', color: '#f59e0b', shift: 0 },
          { name: 'PHASE B (120°)', color: '#10b981', shift: (Math.PI * 2) / 3 },
          { name: 'PHASE C (240°)', color: '#ef4444', shift: (Math.PI * 4) / 3 },
        ];
        phases.forEach((ph, i) => {
          ctx.fillStyle = ph.color;
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillText(ph.name, 12 + i * 115, 20);
          ctx.strokeStyle = ph.color;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          for (let x = 10; x < w - 10; x += 2) {
            const t = x * 0.03 + phase;
            const y = h * 0.54 + Math.sin(t + ph.shift) * (h * 0.28);
            if (x === 10) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        });
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [selected, paused, glitchInject]);

  return (
    <section id="hardware" className="py-20 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 font-mono text-xs mb-3">
          <Activity className="w-3.5 h-3.5" />
          <span>{lang === 'zh' ? 'HARDWARE-GROUNDED TIMELINE // 科研与产业履历示波台' : 'HARDWARE-GROUNDED TIMELINE // LIVE SIGNAL DECK'}</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          {lang === 'zh' ? '硬件底层到具身智能：实战履历' : 'Industrial Experience & Hardware Lab'}
        </h2>
        <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-2xl">
          {lang === 'zh'
            ? '切换每一段经历，右侧实时示波器 / Verilog 逻辑分析仪会同步切换为对应工程场景的波形信号。'
            : 'Select any milestone below — the live oscilloscope / Verilog logic analyzer switches to simulate that real engineering domain.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Timeline Selector + HKU Education */}
        <div className="lg:col-span-5 space-y-3">
          {EXPERIENCES.map((exp) => {
            const active = selected.id === exp.id;
            return (
              <button
                key={exp.id}
                onClick={() => {
                  soundEngine.playTick(active ? 540 : 740);
                  setSelected(exp);
                  setGlitchInject(false);
                }}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-br from-slate-900/95 to-cyan-950/35 border-cyan-400/60 shadow-[0_12px_35px_-15px_rgba(34,211,238,0.3)]'
                    : 'bg-slate-950/70 border-slate-800/90 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono border ${
                      active
                        ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    {exp.badge[lang]}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400">{exp.period}</span>
                </div>
                <div className="text-base font-bold text-white">{exp.org[lang]}</div>
                <div className="text-xs text-slate-300 mt-0.5">{exp.role[lang]}</div>
              </button>
            );
          })}

          {/* HKU Education Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0a1322] to-[#080d16] border border-emerald-500/30">
            <div className="flex items-center gap-2 text-emerald-300 font-mono text-xs mb-2">
              <GraduationCap className="w-4 h-4" />
              <span>{lang === 'zh' ? '教育背景 // EDUCATION' : 'EDUCATION'}</span>
            </div>
            <div className="text-base font-bold text-white">{PROFILE.degree[lang]}</div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs font-mono text-slate-400">
              <span>{PROFILE.period}</span>
              <span>•</span>
              <span className="text-emerald-300 font-semibold">GPA {PROFILE.gpa}</span>
            </div>
            <div className="mt-2 text-xs text-slate-400">
              {lang === 'zh'
                ? '目标深造方向：MSc(Eng) Robotics and Intelligent Systems'
                : 'Target Track: MSc(Eng) Robotics and Intelligent Systems'}
            </div>
          </div>
        </div>

        {/* Right: Live Oscilloscope + Role Deep-Dive */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#080C15]/95 overflow-hidden shadow-2xl">
          {/* Oscilloscope Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-slate-950/90 border-b border-slate-800">
            <div className="flex items-center gap-2 font-mono text-xs">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span className="text-slate-200 font-semibold">
                SCOPE::{selected.signalType}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {selected.signalType === 'HARDWARE_SDI' && (
                <button
                  onClick={() => {
                    soundEngine.playServoBlip();
                    setGlitchInject((v) => !v);
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded text-[11px] font-mono border cursor-pointer transition-colors ${
                    glitchInject
                      ? 'bg-rose-500/20 border-rose-400 text-rose-200'
                      : 'bg-slate-900 border-slate-700 text-amber-300 hover:border-amber-400'
                  }`}
                >
                  <Zap className="w-3 h-3" />
                  {glitchInject
                    ? lang === 'zh'
                      ? '异常波形捕获中'
                      : 'ANOMALY CAPTURED'
                    : lang === 'zh'
                    ? '注入偶发异常测试'
                    : 'INJECT GLITCH'}
                </button>
              )}
              <button
                onClick={() => {
                  soundEngine.playTick(680);
                  setPaused((p) => !p);
                }}
                className="flex items-center gap-1 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-[11px] font-mono text-slate-300 hover:text-white cursor-pointer"
              >
                {paused ? <Play className="w-3 h-3 text-emerald-400" /> : <Pause className="w-3 h-3 text-cyan-400" />}
                <span>{paused ? 'RUN' : 'HOLD'}</span>
              </button>
            </div>
          </div>

          {/* Canvas */}
          <div className="relative h-52 w-full border-b border-slate-800 hud-scanline">
            <canvas ref={canvasRef} className="w-full h-full block" />
          </div>

          {/* Telemetry Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-4 bg-slate-950/60 border-b border-slate-800/80">
            {selected.telemetryMetrics.map((m) => (
              <div key={m.label} className="rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2 font-mono">
                <div className="text-[9px] text-slate-500">{m.label}</div>
                <div className="text-sm font-bold text-cyan-300">
                  {m.value} <span className="text-[10px] text-slate-400">{m.unit}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Role Breakdown */}
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xl font-bold text-white">{selected.org[lang]}</h3>
                <div className="text-sm text-cyan-300 font-medium mt-0.5">{selected.role[lang]}</div>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-amber-400" />
                {selected.location[lang]}
              </span>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">{selected.summary[lang]}</p>

            <ul className="space-y-2.5">
              {selected.bullets[lang].map((b, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
