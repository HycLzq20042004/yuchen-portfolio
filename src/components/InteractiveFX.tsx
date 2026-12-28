import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { context2D } from '../utils/canvas';

export type AccentTheme = 'cyan' | 'amber' | 'emerald';

const THEME_PALETTES: Record<
  AccentTheme,
  { p1: string; p2: string; p3: string; line: string }
> = {
  cyan: { p1: '#22d3ee', p2: '#10b981', p3: '#f59e0b', line: '34, 211, 238' },
  amber: { p1: '#f59e0b', p2: '#fb7185', p3: '#22d3ee', line: '245, 158, 11' },
  emerald: { p1: '#10b981', p2: '#38bdf8', p3: '#a78bfa', line: '16, 185, 129' },
};

/* 1. Interactive Magnetic Constellation Canvas + Click Telemetry Ping Bursts */
export const AmbientConstellation: React.FC<{ accent: AccentTheme }> = ({ accent }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const accentRef = useRef<AccentTheme>(accent);

  useEffect(() => {
    accentRef.current = accent;
  }, [accent]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = context2D(canvas);
    if (!ctx) return;

    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const pointer = { x: -9999, y: -9999, active: false };
    const pings: { x: number; y: number; r: number; alpha: number; color: string }[] = [];

    const NODE_COUNT = Math.min(54, Math.max(26, Math.floor((w * h) / 28000)));
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.1 + Math.random() * 1.6,
      slot: i % 3,
    }));

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, textarea, select')) return;
      const palette = THEME_PALETTES[accentRef.current];
      pings.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 0.72, color: palette.line });
      if (pings.length > 6) pings.shift();
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave, { passive: true });
    window.addEventListener('click', onClick);

    const draw = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const pal = THEME_PALETTES[accentRef.current];
      const colors = [pal.p1, pal.p2, pal.p3];

      ctx.clearRect(0, 0, w, h);

      // Update nodes with subtle pointer magnetic drift
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -10) n.x = w + 10;
        if (n.x > w + 10) n.x = -10;
        if (n.y < -10) n.y = h + 10;
        if (n.y > h + 10) n.y = -10;

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 18 && dist < 175) {
            const force = ((175 - dist) / 175) * 0.018;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }

        // Mild speed damping to keep glide silky
        const speed = Math.hypot(n.vx, n.vy);
        if (speed > 0.65) {
          n.vx *= 0.96;
          n.vy *= 0.96;
        }
      }

      // Draw proximity telemetry links
      const maxDist = 132;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.14;
            ctx.strokeStyle = `rgba(${pal.line}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Link to cursor
        if (pointer.active) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const d = Math.hypot(dx, dy);
          if (d < 168) {
            const alpha = (1 - d / 168) * 0.28;
            ctx.strokeStyle = `rgba(${pal.line}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw node dots
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = colors[n.slot];
        ctx.globalAlpha = 0.36;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Draw click telemetry sonar pings
      for (let i = pings.length - 1; i >= 0; i--) {
        const p = pings[i];
        p.r += 3.6;
        p.alpha *= 0.94;
        if (p.alpha < 0.025) {
          pings.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.stroke();

        // Tiny inner crosshair ticks
        if (p.r < 42) {
          ctx.strokeStyle = `rgba(${p.color}, ${(p.alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x - 10, p.y);
          ctx.lineTo(p.x - 4, p.y);
          ctx.moveTo(p.x + 4, p.y);
          ctx.lineTo(p.x + 10, p.y);
          ctx.moveTo(p.x, p.y - 10);
          ctx.lineTo(p.x, p.y - 4);
          ctx.moveTo(p.x, p.y + 4);
          ctx.lineTo(p.x, p.y + 10);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none opacity-85"
      aria-hidden="true"
    />
  );
};

/* 2. Cyber-Telemetry Text Scramble Reveal */
const SCRAMBLE_GLYPHS = '0123456789ABCDEF/+*#%@';

export const ScrambleText: React.FC<{
  text: string;
  className?: string;
  durationMs?: number;
}> = ({ text, className = '', durationMs = 520 }) => {
  const [output, setOutput] = useState(text);
  const frameRef = useRef<number>(0);

  const trigger = () => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOutput(text);
      return;
    }
    const start = performance.now();
    cancelAnimationFrame(frameRef.current);

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const revealedCount = Math.floor(progress * text.length);
      let next = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (i < revealedCount || ch === ' ' || ch === '·' || ch === '/' || ch === '—') {
          next += ch;
        } else {
          // Keep CJK characters visually compact while scrambling ASCII/numbers
          const code = ch.charCodeAt(0);
          next += code > 127 ? ch : SCRAMBLE_GLYPHS[(Math.floor(now / 36) + i * 7) % SCRAMBLE_GLYPHS.length];
        }
      }
      setOutput(next);
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step);
      } else {
        setOutput(text);
      }
    };
    frameRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    trigger();
    return () => cancelAnimationFrame(frameRef.current);
  }, [text]);

  return (
    <span className={className} onMouseEnter={trigger}>
      {output}
    </span>
  );
};

/* 3. Magnetic Cursor-Pull Wrapper */
export const MagneticWrapper: React.FC<{
  children: React.ReactNode;
  strength?: number;
  className?: string;
}> = ({ children, strength = 0.24, className = '' }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 22, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 320, damping: 22, mass: 0.5 });

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* 4. Animated Roll-Up Telemetry Counter */
export const CountUpNumber: React.FC<{
  value: number;
  suffix?: string;
  className?: string;
}> = ({ value, suffix = '', className = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }
    const start = performance.now();
    const duration = 760;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(value * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

/* 5. Infinite Hardware / Stack Telemetry Ticker Marquee */
const STACK_ITEMS = [
  'ISAAC SIM 6.2 · GPU CLOTH',
  'ISAAC LAB v3.0 · 512 PPO',
  'MUJOCO · REMOTE 4090 VLA',
  'π₀.₅ BIMANUAL MANIPULATION',
  'QWEN3.5-2B · CHARTQA 83.24%',
  'AGENTSCOPE · 3D GLOBE + MCP',
  'HARNESS-LAB · PARALLEL ARENA',
  'GODOT 4.7 · 6-DISTRICT HK 3D',
  'SHERPA-ONNX · OFFLINE YUE ASR',
  'COCOS 3.8.8 · WECHAT 5-SUB',
  'VERILOG HDL · VIVADO FSM',
  'DJ200 SURGICAL HARDWARE',
  'FOAM GLIDER · PARAMETRIC STL',
  'REACT 19 · FASTIFY · SQLITE WAL',
];

export const TelemetryMarquee: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden border-y border-slate-800/75 bg-[#060a13]/75 backdrop-blur-sm py-3 select-none">
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#05070C] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#05070C] to-transparent z-10" />
      <div className="marquee-track flex w-max gap-6">
        {[...STACK_ITEMS, ...STACK_ITEMS].map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-2.5 text-[11px] font-mono tracking-[0.14em] text-slate-400 whitespace-nowrap"
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor:
                  idx % 3 === 0 ? 'var(--accent-main)' : idx % 3 === 1 ? '#10b981' : '#f59e0b',
              }}
            />
            <span className="hover:text-white transition-colors">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
