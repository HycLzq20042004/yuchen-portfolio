import { useEffect, useRef, useState } from 'react';
import { Activity, GraduationCap, MapPin, Pause, Play, Zap } from 'lucide-react';
import { EXPERIENCES, ExperienceItem, Lang, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';
import { context2D } from '../utils/canvas';
import './Engineering.css';

type Signal = ExperienceItem['signalType'];
const titles = {
  ROBOTICS_VLA: { zh: '双臂运动', en: 'Arm motion' },
  HARDWARE_SDI: { zh: '视频与供电', en: 'Video & power' },
  FPGA_FSM: { zh: '传感器时序', en: 'Sensor timing' },
  POWER_BUS: { zh: '三相交流电', en: 'Three-phase AC' },
};

function Scope({ mode, paused, glitch, label }: { mode: Signal; paused: boolean; glitch: boolean; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = context2D(canvas);
    if (!canvas || !ctx) return;

    let frame = 0;
    let visible = false;
    let previous = 0;
    let width = 0, height = 0;
    let accent = '', mono = '';

    const draw = (now: number) => {
      const w = width, h = height;
      if (!paused && previous) phaseRef.current += Math.min(50, now - previous) * .0027;
      previous = now;
      const phase = phaseRef.current;
      ctx.clearRect(0, 0, w, h);
      ctx.font = '500 12px ' + mono;
      ctx.lineWidth = 1.8;
      ctx.lineJoin = 'round';

      const trace = (color: string, start: number, y: (x: number) => number) => {
        ctx.strokeStyle = color;
        ctx.beginPath();
        for (let x = start; x <= w - 14; x++) ctx.lineTo(x, y(x));
        ctx.stroke();
      };
      const text = (name: string, x: number, y: number, color: string) => {
        ctx.fillStyle = color;
        ctx.fillText(name, x, y);
      };
      const secondary = '#d8d9de';

      if (mode === 'FPGA_FSM') {
        const channels = ['CLK_50M', 'FSM_EXP', 'LINE_VAL', 'DATA[11:0]'];
        channels.forEach((name, i) => {
          const center = (i + .5) * h / channels.length;
          const color = i % 2 ? secondary : accent;
          text(name, 14, center + 4, color);
          trace(color, 98, x => {
            const t = (x - 98) * .06 + phase * 1.4;
            const high = [Math.sin(t * 2.5) > 0, t % 12 < 5, t % 12 >= 5.5 && t % 12 < 10.5, Math.sin(t * 4.2) > 0];
            return center + (high[i] ? -11 : 11);
          });
        });
      } else if (mode === 'POWER_BUS') {
        [accent, secondary, '#9698a2'].forEach((color, i) => {
          text(['A · 0°', 'B · 120°', 'C · 240°'][i], 14 + i * (w - 16) / 3, 24, color);
          trace(color, 14, x => h * (.55 + .28 * Math.sin(x * .03 + phase + i * Math.PI * 2 / 3)));
        });
      } else if (mode === 'HARDWARE_SDI') {
        text('01   HD-SDI clock  /  DJ200', 14, 24, accent);
        text('02   3V3 rail  /  >90°C', 14, h / 2 + 24, secondary);
        trace(accent, 14, x => {
          const t = x * .032 + phase;
          const spike = glitch && Math.abs(t % 11 - 5.5) < .35 ? -24 : 0;
          return h * .34 + Math.sin(t * 3.1) * 18 + Math.sin(t * 9.3) * 4 + spike;
        });
        trace(secondary, 14, x => {
          const t = x * .032 + phase;
          const dip = glitch && Math.abs(t % 11 - 5.5) < .5 ? 18 : 0;
          return h * .81 + Math.sin(t * .9) * 5 + Math.sin(t * 32) * .7 + dip;
        });
      } else {
        text('01   PiPER R  /  J1–J6 IK', 14, 24, accent);
        text('02   π₀.₅  /  Action chunk torque', 14, h / 2 + 24, secondary);
        [accent, secondary].forEach((color, i) => {
          trace(color, 14, x => {
            const t = (x * .025 + phase) * (i ? 2.3 : 1.4);
            return h * (.31 + .5 * i) + Math.sin(t) * (i ? 20 : 24) + Math.cos(t * 2.1) * 7;
          });
        });
      }
      if (!paused) frame = requestAnimationFrame(draw);
    };

    // Redraw a held frame on theme/size changes without advancing the signal.
    const refresh = () => {
      cancelAnimationFrame(frame);
      if (!visible) return;
      const css = getComputedStyle(canvas);
      accent = css.getPropertyValue('--accent-main').trim();
      mono = css.getPropertyValue('--mono').trim();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      previous = 0;
      frame = requestAnimationFrame(draw);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      refresh();
    });
    const resize = new ResizeObserver(refresh);
    const theme = new MutationObserver(refresh);
    visibility.observe(canvas);
    resize.observe(canvas);
    theme.observe(document.documentElement, { attributeFilter: ['data-accent'] });
    return () => {
      visibility.disconnect();
      resize.disconnect();
      theme.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [mode, paused, glitch]);

  return <canvas ref={canvasRef} className="eng-scope" aria-label={label} role="img" />;
}

export function HardwareLabSection({ lang }: { lang: Lang }) {
  const zh = lang === 'zh';
  const [selected, setSelected] = useState(EXPERIENCES[0]);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [glitch, setGlitch] = useState(false);
  const title = titles[selected.signalType][lang] + (zh ? ' · 波形模拟' : ' · Simulation');

  return (
    <section id="hardware" className="eng-section">
      <div className="folio-section-head">
        <h2>{zh ? '科研与实习' : 'Research & Experience'}</h2>
        <span className="folio-index">EXPERIENCE</span>
      </div>
      <div className="eng-layout">
        <div className="eng-panel eng-selector">
          {EXPERIENCES.map(exp => (
            <button key={exp.id} aria-pressed={selected.id === exp.id} aria-controls="eng-experience" onClick={() => {
              soundEngine.playTick(selected.id === exp.id ? 540 : 740);
              setSelected(exp);
              setGlitch(false);
            }}>
              <span className="eng-line"><span>{exp.badge[lang]}</span><time>{exp.period}</time></span>
              <strong>{exp.org[lang]}</strong>
              <span>{exp.role[lang]}</span>
            </button>
          ))}
        </div>

        <article id="eng-experience" className="eng-panel eng-detail">
          <div className="eng-toolbar">
            <h3><Activity size={17} />{title}</h3>
            <div className="eng-actions">
              {selected.signalType === 'HARDWARE_SDI' && (
                <button className="eng-btn" aria-pressed={glitch} onClick={() => {
                  soundEngine.playServoBlip();
                  setGlitch(v => !v);
                }}>
                  <Zap size={14} />
                  {glitch ? (zh ? '恢复正常' : 'Clear glitch') : (zh ? '注入异常' : 'Inject glitch')}
                </button>
              )}
              <button className="eng-btn" onClick={() => {
                soundEngine.playTick(680);
                setPaused(v => !v);
              }}>
                {paused ? <Play size={14} /> : <Pause size={14} />}
                {paused ? (zh ? '播放' : 'Play') : (zh ? '暂停' : 'Pause')}
              </button>
            </div>
          </div>
          <Scope mode={selected.signalType} paused={paused} glitch={glitch} label={title} />
          <dl className="eng-metrics">
            {selected.telemetryMetrics.map(m => (
              <div key={m.label}><dt>{m.label}</dt><dd>{m.value} <small>{m.unit}</small></dd></div>
            ))}
          </dl>
          <div className="eng-copy">
            <div className="eng-line">
              <h3 aria-live="polite">{selected.org[lang]}</h3>
              <span><MapPin size={14} />{selected.location[lang]}<time className="eng-mobile-date">{selected.period}</time></span>
            </div>
            <strong>{selected.role[lang]}</strong>
            <p>{selected.summary[lang]}</p>
            <ul>{selected.bullets[lang].map(b => <li key={b}>{b}</li>)}</ul>
            <div className="eng-tags">{selected.tech.map(t => <span key={t}>{t}</span>)}</div>
          </div>
        </article>

        <div className="eng-panel eng-education">
          <div className="eng-line">
            <span><GraduationCap size={17} />{zh ? '教育背景' : 'Education'}</span>
            <span>GPA {PROFILE.gpa}</span>
          </div>
          <h3>{PROFILE.degree[lang]}</h3>
          <time>{PROFILE.period}</time>
          <p>{zh ? '目标深造方向 · ' : 'Target track · '}MSc(Eng) Robotics and Intelligent Systems</p>
        </div>
      </div>
    </section>
  );
}
