import React, { useEffect, useRef, useState } from 'react';
import { Repeat2, Hand, Layers, RotateCcw, Pause, Play } from 'lucide-react';
import { Lang } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';
import { context2D } from '../utils/canvas';

import './RoboticsHeroCanvas.css';

type WorkcellMode = 'vla' | 'manual' | 'depth';

interface TelemetryReadout {
  x: string;
  y: string;
  j1: string;
  j2: string;
  grip: string;
  placed: boolean;
  phase: number;
  cycles: number;
}

interface RoboticsHeroCanvasProps {
  lang: Lang;
}

interface Vec2 {
  x: number;
  y: number;
}

interface BlockGesture {
  id: number;
  start: Vec2;
  moved: boolean;
  carrying: boolean;
}

function pointerPosition(e: React.PointerEvent<HTMLCanvasElement>): Vec2 {
  const rect = e.currentTarget.getBoundingClientRect();
  return { x: e.clientX - rect.left, y: e.clientY - rect.top };
}

// The controlled point is the center between the jaws, below the wrist joint.
const jawOffset = 22;
const reachFactor = 0.96;
const mouseGrabRadius = 24;

// Analytical 2-link planar IK solver with smooth reach clamping
function solveTwoLinkIK(base: Vec2, target: Vec2, L1: number, L2: number, bendDir: 1 | -1) {
  const dx = target.x - base.x;
  const dy = target.y - base.y;
  const maxReach = (L1 + L2) * reachFactor;
  const minReach = Math.abs(L1 - L2) + 12;
  let dist = Math.hypot(dx, dy);
  dist = Math.max(minReach, Math.min(maxReach, dist));

  const baseAngle = Math.atan2(dy, dx);
  const cosA = (L1 * L1 + dist * dist - L2 * L2) / (2 * L1 * dist);
  const angleA = Math.acos(Math.max(-1, Math.min(1, cosA)));
  const theta1 = baseAngle + bendDir * angleA;

  const elbow: Vec2 = {
    x: base.x + Math.cos(theta1) * L1,
    y: base.y + Math.sin(theta1) * L1,
  };
  const end: Vec2 = {
    x: base.x + (dx / Math.max(0.001, Math.hypot(dx, dy))) * dist,
    y: base.y + (dy / Math.max(0.001, Math.hypot(dx, dy))) * dist,
  };
  const relative = Math.atan2(end.y - elbow.y, end.x - elbow.x) - theta1;
  const theta2 = Math.atan2(Math.sin(relative), Math.cos(relative));
  return { elbow, end, theta1, theta2 };
}

export const RoboticsHeroCanvas: React.FC<RoboticsHeroCanvasProps> = ({ lang }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const instructions = React.useId();
  const [mode, setMode] = useState<WorkcellMode>('vla');
  const gesture = useRef<BlockGesture | null>(null);
  const modeRef = useRef<WorkcellMode>('vla');
  const [readout, setReadout] = useState<TelemetryReadout>({
    x: '—',
    y: '—',
    j1: '—',
    j2: '—',
    grip: 'OPEN',
    placed: false,
    phase: 0,
    cycles: 0,
  });

  // Keep the scene and its timing while the project dialog shows another view.
  const simRef = useRef({
    width: 0, height: 0, elapsed: 0,
    mouse: { x: 0, y: 0, inside: false, down: false },
    pointer: null as Vec2 | null,
    followPointer: false,
    drop: null as Vec2 | null,
    eeRight: { x: 0, y: 0 },
    eeLeft: { x: 0, y: 0 },
    cube: { x: 0, y: 0, grabbed: false, inTray: false },
    tray: { x: 0, y: 0, w: 0, h: 0 },
    resetRequested: true,
    grabAfterReset: false,
    particles: [] as { x: number; y: number; vx: number; vy: number; life: number; color: string }[],
    vlaTimer: 0,
    vlaStage: 0, // approach, descend, lift, transfer, place, retract
    gripperOpen: 1, // 1 = open, 0 = closed
    cycles: 0,
    lastUiSync: 0,
  });

  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pauseRef = useRef(paused);
  const changePause = (value: boolean) => {
    pauseRef.current = value;
    setPaused(value);
  };

  const switchMode = (next: WorkcellMode) => {
    const s = simRef.current;
    if (pauseRef.current) changePause(false);
    if (modeRef.current === 'manual' && next !== 'manual') {
      gesture.current = null;
      s.mouse.down = s.mouse.inside = false;
      s.followPointer = false;
      // Resume the scripted cycle from the state of the jaws, without respawning the block.
      s.vlaStage = s.cube.grabbed ? 2 : s.cube.inTray ? 5 : 0;
      s.vlaTimer = 0;
    } else if (modeRef.current !== 'manual' && next === 'manual' && s.cube.grabbed) {
      s.mouse = { x: s.cube.x, y: s.cube.y, inside: true, down: true };
      s.followPointer = false;
    }
    modeRef.current = next;
    setMode(next);
  };

  const resetCube = () => {
    soundEngine.playServoBlip();
    gesture.current = null;
    const s = simRef.current;
    s.resetRequested = true;
    s.grabAfterReset = false;
    s.mouse.down = s.mouse.inside = false;
    s.followPointer = false;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = context2D(canvas);
    if (!ctx) return;

    let animId = 0;
    let { width, height } = simRef.current;
    const backdrop = document.createElement('canvas');
    const background = context2D(backdrop);
    let cachedDepth: boolean | undefined;
    let redraw = true;

    const root = document.documentElement;
    const getAccent = () => getComputedStyle(root).getPropertyValue('--accent-main').trim() || '#ff793d';
    let accent = getAccent();
    const themeObserver = new MutationObserver(() => { accent = getAccent(); cachedDepth = undefined; });
    themeObserver.observe(root, { attributeFilter: ['data-accent'] });

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (width !== rect.width || height !== rect.height) {
        const s = simRef.current;
        // Preserve the grasp and the current phase across resizing and rotation.
        if (width && height) {
          for (const point of [s.eeRight, s.eeLeft, s.cube, s.mouse, s.drop, gesture.current?.start]) {
            if (!point) continue;
            point.x *= rect.width / width;
            point.y *= rect.height / height;
          }
        } else {
          s.eeRight = { x: rect.width * 0.62, y: rect.height * 0.56 };
          s.eeLeft = { x: rect.width * 0.28, y: rect.height * 0.55 };
        }
        width = s.width = rect.width;
        height = s.height = rect.height;
        cachedDepth = undefined;
        redraw = true;
        s.pointer = null;
        s.particles = [];
      }
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        cachedDepth = undefined;
        redraw = true;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    window.addEventListener('resize', resize);

    const spawnBurst = (x: number, y: number, color: string) => {
      for (let i = 0; i < 18; i++) {
        const a = (Math.PI * 2 * i) / 18 + Math.random() * 0.3;
        const sp = 1.2 + Math.random() * 2.8;
        simRef.current.particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 1,
          color,
        });
      }
    };

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    let now = simRef.current.elapsed;
    let previous = 0;
    const frame = (time: number) => {
      // Advance in reference-frame units so timing is stable across refresh rates.
      const frozen = pauseRef.current && !simRef.current.resetRequested;
      const dt = frozen ? 0 : previous ? Math.min(90, time - previous) : 1000 / 60;
      previous = time;
      if (!width || !height || (frozen && !redraw)) {
        animId = requestAnimationFrame(frame);
        return;
      }
      const s = simRef.current;
      now += dt;
      s.elapsed = now;
      const ticks = dt * .06;
      const damp = (amount: number) => 1 - (1 - amount) ** ticks;
      const curMode = modeRef.current;
      const isDepth = curMode === 'depth';

      // Proportional workcell geometry
      const tableX = width * 0.08;
      const tableY = height * 0.58;
      const tableW = width * 0.84;
      const tableH = height * 0.33;

      const leftBase: Vec2 = { x: width * 0.32, y: height * 0.355 };
      const rightBase: Vec2 = { x: width * 0.68, y: leftBase.y };
      // Even a fully folded elbow needs room for its joint and stroke.
      const L1 = Math.min(leftBase.x - 12, height * 0.30);
      const L2 = L1 * 1.12;
      const reach = (L1 + L2) * reachFactor;

      s.tray.x = tableX + tableW * 0.75;
      s.tray.y = tableY + tableH * 0.52;
      s.tray.w = Math.min(tableW * 0.40, Math.max(64, tableW * 0.21));
      s.tray.h = tableH * 0.44;

      // Intersect the tabletop with the wrist's actual reach at this height.
      const reachable = (point: Vec2, onTable = false): Vec2 => {
        const centerY = rightBase.y + jawOffset;
        const minY = onTable ? tableY + 18 : centerY + Math.abs(L1 - L2) + 12;
        const y = Math.min(Math.max(point.y, minY), tableY + tableH - 18, centerY + reach - 1);
        const span = Math.sqrt(Math.max(0, reach ** 2 - (y - centerY) ** 2));
        const minX = Math.max(tableX + 19, rightBase.x - span);
        const maxX = Math.min(tableX + tableW - 19, rightBase.x + span);
        return { x: Math.max(minX, Math.min(maxX, point.x)), y };
      };
      const spawnCube = () => {
        const point = reachable({
          x: Math.min(width * (0.38 + Math.random() * 0.15), s.tray.x - s.tray.w / 2 - 22),
          y: tableY + tableH * (0.20 + Math.random() * 0.30),
        }, true);
        s.cube = { ...point, grabbed: false, inTray: false };
      };
      if (redraw) {
        redraw = false;
        s.lastUiSync = -Infinity;
        if (!s.cube.grabbed && !s.resetRequested) Object.assign(s.cube, reachable(s.cube, true));
      }
      if (s.resetRequested) {
        spawnCube();
        // Accept Enter even when the new block has not been drawn yet.
        if (s.grabAfterReset && curMode === 'manual') {
          s.mouse = { x: s.cube.x, y: s.cube.y, inside: true, down: true };
          s.cube.grabbed = true;
        }
        s.grabAfterReset = false;
        s.drop = null;
        s.lastUiSync = -Infinity;
        s.resetRequested = false;
        s.vlaStage = 0;
        s.vlaTimer = 0;
        s.gripperOpen = 1;
      }

      // Compute desired End-Effector targets
      let targetRight: Vec2 = { x: s.eeRight.x, y: s.eeRight.y };
      let targetLeft: Vec2 = {
        x: leftBase.x - 16 + Math.sin(now * 0.0014) * 18,
        y: leftBase.y + height * .265 + Math.cos(now * 0.0011) * 14,
      };

      let desiredGrip = 1;

      if (curMode === 'manual') {
        if (s.mouse.inside) {
          targetRight = { x: s.mouse.x, y: s.mouse.y };
          // Left arm subtly tracks counter-balance
          targetLeft = {
            x: leftBase.x + (s.mouse.x - rightBase.x) * 0.14,
            y: leftBase.y + height * .23 + (s.mouse.y - rightBase.y) * 0.12,
          };

        } else {
          targetRight = { x: s.cube.x, y: s.cube.y - 42 };

        }
        desiredGrip = s.cube.grabbed && s.mouse.down ? 0 : 1;
        if (!s.mouse.down && s.cube.grabbed) {
          // Use the release event, even when a quick touch ends between frames.
          const point = reachable(s.drop ?? s.eeRight, true);
          s.cube.grabbed = false;
          const insideTray =
            Math.abs(point.x - s.tray.x) <= s.tray.w / 2 &&
            Math.abs(point.y - s.tray.y) <= s.tray.h / 2;
          s.cube.x = insideTray ? s.tray.x : point.x;
          s.cube.y = insideTray ? s.tray.y : point.y;
          s.eeRight = { x: s.cube.x, y: s.cube.y };
          if (insideTray && !s.cube.inTray) {
            s.cycles += 1;
            spawnBurst(s.tray.x, s.tray.y, '#80bb9a');
            soundEngine.playConfirm();
          }
          s.cube.inTray = insideTray;
          s.drop = null;
        }
      } else {
        // Scripted six-step pick-and-place demonstration, also used in the depth view.
        s.vlaTimer += ticks;
        if (s.vlaStage === 0) {
          // Hover over cube
          targetRight = reachable({ x: s.cube.x, y: s.cube.y - 54 });
          desiredGrip = 1;

          if (Math.hypot(s.eeRight.x - targetRight.x, s.eeRight.y - targetRight.y) < 6 && s.vlaTimer > 38) {
            s.vlaStage = 1;
            s.vlaTimer = 0;
          }
        } else if (s.vlaStage === 1) {
          // Descend onto cube
          targetRight = { x: s.cube.x, y: s.cube.y };
          desiredGrip = 1;

          if (Math.hypot(s.eeRight.x - targetRight.x, s.eeRight.y - targetRight.y) < 1.5 && s.vlaTimer > 22) {
            s.vlaStage = 2;
            s.vlaTimer = 0;
            s.cube.grabbed = true;
          }
        } else if (s.vlaStage === 2) {
          // Close around the block before lifting.
          // A short landscape canvas can put the nominal lift above the wrist's
          // workspace. Check arrival at the same reachable point used for motion.
          targetRight = reachable({ x: s.cube.x, y: s.vlaTimer < 9 ? s.cube.y : tableY - 22 });
          desiredGrip = 0;

          if (Math.hypot(s.eeRight.x - targetRight.x, s.eeRight.y - targetRight.y) < 3 && s.vlaTimer > 28) {
            s.vlaStage = 3;
            s.vlaTimer = 0;
          }
        } else if (s.vlaStage === 3) {
          // Arc over to green tray
          targetRight = reachable({ x: s.tray.x, y: tableY - 24 });
          desiredGrip = 0;

          if (Math.hypot(s.eeRight.x - targetRight.x, s.eeRight.y - targetRight.y) < 8 && s.vlaTimer > 36) {
            s.vlaStage = 4;
            s.vlaTimer = 0;
          }
        } else if (s.vlaStage === 4) {
          // Lower into green tray & release
          targetRight = { x: s.tray.x, y: s.tray.y };

          if (s.cube.grabbed && Math.hypot(s.eeRight.x - s.tray.x, s.eeRight.y - s.tray.y) < 1.5) {
            s.cube.grabbed = false;
            s.cube.inTray = true;
            s.cube.x = s.tray.x;
            s.cube.y = s.tray.y;
            s.vlaTimer = 0;
            s.cycles += 1;
            spawnBurst(s.tray.x, s.tray.y, '#80bb9a');
          }
          desiredGrip = s.cube.grabbed ? 0 : 1;
          if (!s.cube.grabbed && s.cube.inTray && s.vlaTimer > 16) {
            s.vlaStage = 5;
            s.vlaTimer = 0;
          }
        } else {
          // Retract & respawn cube at fresh workspace coordinate
          targetRight = { x: rightBase.x - 24, y: rightBase.y + 90 };
          desiredGrip = 1;

          if (s.vlaTimer >= 34 && s.cube.inTray) spawnCube();
          if (s.vlaTimer > 58) {
            s.vlaStage = 0;
            s.vlaTimer = 0;
          }
        }

        // Left arm assists visually by inspecting cube area
        targetLeft = {
          x: leftBase.x - width * 0.07 + (s.cube.x - leftBase.x) * 0.08,
          y: leftBase.y + height * 0.19 + Math.sin(now * 0.002) * 8,
        };
      }

      // Smooth spring-damped end effector motion
      targetRight = reachable(targetRight);
      if (s.mouse.down && !gesture.current && !s.followPointer) {
        // Clamp held arrow keys before the next repeat, even along the reach boundary.
        s.mouse.x = targetRight.x;
        s.mouse.y = targetRight.y;
      }
      const followRate = damp(curMode === 'manual' ? (s.cube.grabbed ? 1 : 0.2) : 0.09);
      s.eeRight.x = lerp(s.eeRight.x, targetRight.x, followRate);
      s.eeRight.y = lerp(s.eeRight.y, targetRight.y, followRate);
      s.eeLeft.x = lerp(s.eeLeft.x, targetLeft.x, damp(0.08));
      s.eeLeft.y = lerp(s.eeLeft.y, targetLeft.y, damp(0.08));
      s.gripperOpen = lerp(s.gripperOpen, desiredGrip, damp(0.22));

      const wrist = { x: s.eeRight.x, y: s.eeRight.y - jawOffset };
      const rightIK = solveTwoLinkIK(rightBase, wrist, L1, L2, -1);
      const leftIK = solveTwoLinkIK(leftBase, s.eeLeft, L1, L2, 1);
      s.eeRight.x = rightIK.end.x;
      s.eeRight.y = rightIK.end.y + jawOffset;
      if (s.cube.grabbed) {
        s.cube.x = s.eeRight.x;
        s.cube.y = s.eeRight.y;
      }


      // The depth view maps the table's simulated Y axis from dark to light.

      type Paint = string | CanvasGradient;
      const ramp = (g: CanvasGradient, colors: string[]) => {
        colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
        return g;
      };
      const shade = (y1: number, y2: number, ...colors: string[]) =>
        ramp(ctx.createLinearGradient(0, y1, 0, y2), colors);
      const box = (x: number, y: number, w: number, h: number, r: number, fill: Paint, edge?: string) => {
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        ctx.fillStyle = fill;
        ctx.fill();
        if (edge) {
          ctx.strokeStyle = edge;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      };
      const disk = (x: number, y: number, r: number, fill: Paint) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      };
      const stroke = (color: Paint, size = 1) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = size;
        ctx.stroke();
      };
      const depthColor = (y: number) => {
        const level = Math.max(0, Math.min(1, y / height));
        return `hsl(${24 + 19 * level} 72% ${18 + 74 * level}%)`;
      };

      const center = width / 2;
      const tray = s.tray;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // Only the arms and the crystal move. Reuse the calibrated workbench.
      if (cachedDepth === isDepth) {
        ctx.drawImage(backdrop, 0, 0, width, height);
      } else {
        const light = ramp(ctx.createRadialGradient(center, 0, 0, center, 0, height * 1.23),
          isDepth ? ['#24211f', '#100f10', '#080808'] : ['#242529', '#121315', '#070809']);
        ctx.fillStyle = light;
        ctx.fillRect(0, 0, width, height);
        // Calibrated backdrop with a fine etched reticle.
        for (const r of [height * 0.33, height * 0.39]) {
          ctx.beginPath();
          ctx.arc(center, height * 0.51, r, Math.PI, Math.PI * 2);
          stroke('#ffffff13');
        }
        ctx.beginPath();
        for (let i = -18; i <= 18; i++) {
          const a = i / 18 * Math.PI / 2;
          const rad = height * 0.39;
          const len = i % 6 === 0 ? 8 : 3;
          ctx.moveTo(center + rad * Math.sin(a), height * 0.51 - rad * Math.cos(a));
          ctx.lineTo(center + (rad + len) * Math.sin(a), height * 0.51 - (rad + len) * Math.cos(a));
        }
        stroke('#ffffff30');
        // Low, bevelled graphite platen and recessed registration holes.
        box(tableX, tableY + 7, tableW, tableH, 13, '#090909', '#3a3938');
        box(tableX, tableY, tableW, tableH, 13,
          isDepth ? shade(tableY, tableY + tableH, '#38251c', '#684126', '#a77347') :
          shade(tableY, tableY + tableH, '#353638', '#262729', '#1c1d1f'), '#676665');
        for (let x = center % 24 + Math.ceil((tableX + 12 - center % 24) / 24) * 24; x < tableX + tableW - 10; x += 24) {
          for (let y = tableY + 13; y < tableY + tableH - 7; y += 24) {
            disk(x, y + .8, 1.4, '#ffffff20');
            disk(x, y, 1.35, '#0009');
          }
        }
        const railW = rightBase.x - leftBase.x + 42;
        box(leftBase.x - 21, leftBase.y - 10, railW, 20, 5,
          shade(leftBase.y - 10, leftBase.y + 10, '#707070', '#28292b', '#090909', '#303030'), '#757270');
        box(leftBase.x - 21, leftBase.y - 3, railW, 6, 3, '#0a0b0c', '#494949');
        // Center-mounted stereo camera.
        ctx.save();
        ctx.translate(center, leftBase.y);
        box(-21, -11, 42, 22, 7, shade(-11, 11, '#777', '#232426', '#0b0b0c'), '#888');
        box(-18, -8, 36, 16, 6, '#111213', '#070707');
        for (const x of [-10, 10]) {
          disk(x, 0, 5.1, '#7b7878');
          disk(x, 0, 4.3, '#121417');
          disk(x - 1.4, -1.4, 1.6, '#ffffff80');
        }
        disk(0, 0, 1.15, accent);
        ctx.restore();
        ctx.save();
        ctx.translate(tray.x, tray.y);
        box(-tray.w / 2, -tray.h / 2, tray.w, tray.h, 8, '#182d25', '#73a58e');
        box(-tray.w / 2 + 4, -tray.h / 2 + 4, tray.w - 8, tray.h - 8, 5,
          shade(-tray.h / 2, tray.h / 2, '#101b17', '#233f33'), '#3e6756');
        ctx.beginPath();
        ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.moveTo(0, -6); ctx.lineTo(0, 6);
        stroke('#8dd5b0');
        ctx.restore();
        if (isDepth) {
          ctx.beginPath();
          ctx.moveTo(center, leftBase.y + 8);
          ctx.lineTo(tableX + 8, tableY + tableH - 8);
          ctx.lineTo(tableX + tableW - 8, tableY + tableH - 8);
          ctx.closePath();
          ctx.fillStyle = shade(leftBase.y, tableY + tableH, '#ffb25738', '#ffb25708');
          ctx.fill();
          ctx.beginPath();
          for (let y = tableY + 4; y < tableY + tableH - 3; y += 5) {
            ctx.moveTo(tableX + 8, y); ctx.lineTo(tableX + tableW - 8, y);
          }
          stroke('#fff5d149', .65);
        }
        if (background) {
          backdrop.width = canvas.width;
          backdrop.height = canvas.height;
          background.drawImage(canvas, 0, 0);
          cachedDepth = isDepth;
        }
      }
      if (isDepth) {
        ctx.beginPath();
        ctx.moveTo(center, leftBase.y); ctx.lineTo(s.cube.x, s.cube.y);
        ctx.setLineDash([4, 4]); stroke('#ffd998', 1.3); ctx.setLineDash([]);
      }

      const carrying = curMode === 'manual' && s.cube.grabbed;
      const hovering = s.pointer && Math.hypot(s.pointer.x - s.cube.x, s.pointer.y - s.cube.y) <= mouseGrabRadius;
      const cursor = carrying ? 'grabbing' : hovering ? 'grab' : curMode === 'manual' ? 'crosshair' : 'default';
      if (canvas.style.cursor !== cursor) canvas.style.cursor = cursor;
      if (carrying) {
        const over = Math.abs(s.cube.x - tray.x) <= tray.w / 2 && Math.abs(s.cube.y - tray.y) <= tray.h / 2;
        if (!over) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(s.cube.x, s.cube.y);
          ctx.lineTo(tray.x, tray.y);
          ctx.setLineDash([4, 6]);
          stroke('#9ce7bbca', 1.5);
          ctx.restore();
        }
        box(tray.x - tray.w / 2, tray.y - tray.h / 2, tray.w, tray.h, 8,
          over ? '#6ff7af50' : '#63e59e1a', '#90f1bb');
        ctx.strokeStyle = '#8deabc';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Ground reflection follows the block projection and softens with lift.
      const lift = Math.max(0, tray.y - s.cube.y);
      ctx.save();
      ctx.translate(s.cube.x, Math.max(tableY + 12, s.cube.y + 12));
      ctx.scale(1, .33);
      const pool = 44 + lift * .23;
      ctx.globalAlpha = Math.max(.22, 1 - lift * .008);
      disk(0, 0, pool, ramp(ctx.createRadialGradient(0, 0, 0, 0, 0, pool), ['#ff8a3b94', '#ff763323', '#ff742000']));
      ctx.restore();

      // Machined housings, cable looms, stacked bearings and parallel jaws.
      const housing = (from: Vec2, to: Vec2, r: number, upper: boolean) => {
        ctx.save();
        ctx.translate(from.x, from.y);
        const angle = Math.atan2(to.y - from.y, to.x - from.x);
        ctx.rotate(angle);
        const len = Math.hypot(to.y - from.y, to.x - from.x);
        const metal = shade(-r, r, '#323132', '#a3a19b', '#161617', '#424144', '#09090a');
        box(0, -r * .79, len, r * 1.58, r * .42, metal, '#090909');
        if (isDepth) {
          box(0, -r, len, 2 * r, r, ramp(ctx.createLinearGradient(0, 0, len, 0),
            [depthColor(from.y), depthColor(to.y)]), '#ffedc3');
        } else {
          const a = r * .52;
          const b = len - (upper ? r * .7 : r * 1.9);
          const sign = Math.cos(angle) < 0 ? -1 : 1;
          const enamel = shade(-r * sign, r * sign, '#b2aea8', '#fffef5', '#e4e0d9', '#b6b1aa', '#645f59');
          ctx.beginPath();
          ctx.moveTo(a, -r);
          ctx.bezierCurveTo(len * .3, -r * .98, len * .45, -r * .63, b, -r * .82);
          ctx.lineTo(b, r * .82);
          ctx.bezierCurveTo(len * .45, r * .63, len * .3, r * .98, a, r);
          ctx.closePath();
          ctx.fillStyle = enamel; ctx.fill(); stroke('#f7eee4a8', .75);
          box(b, -r * .86, 4, r * 1.72, 1, metal, '#181819');
          box(b + 5, -r * .75, 2, r * 1.5, .7, metal);
          for (const x of [a + 7, b - 5]) disk(x, -.34 * r, 1.2, '#454441');
          if (upper) {
            ctx.beginPath();
            ctx.moveTo(5, r * .58);
            ctx.bezierCurveTo(len * .32, r * 1.62, len * .62, r * .28, len - 3, r * .84);
            stroke('#101012', 4.7); stroke('#444447', 1.6);
            box(len * .48, r * .46, 5, 7, 1.2, metal, '#9997');
          }
        }
        ctx.restore();
      };
      const bearing = (p: Vec2, r: number, base: boolean) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        disk(0, 1, r, '#080809');
        disk(0, 0, r - 1, shade(-r, r, '#fffef8', '#b2afa7', '#797775', '#242426'));
        disk(0, 0, r * .79, '#111113');
        const face = ctx.createConicGradient(-.4, 0, 0);
        ramp(face, ['#555456', '#181819', '#898884', '#363535', '#101012', '#656567', '#262629', '#555456']);
        disk(0, 0, r * .71, isDepth ? depthColor(p.y) : face);
        for (let i = 0; i < 4; i++) {
          ctx.rotate(Math.PI / 2);
          disk(0, r * .53 + .5, r * .081, '#a49f99');
          disk(0, r * .53, r * .081, '#111113');
        }
        if (base) disk(0, 0, 1.8, accent);
        ctx.restore();
      };
      const arm = (base: Vec2, ik: ReturnType<typeof solveTwoLinkIK>, main: boolean) => {
        const { elbow, end } = ik;
        const r = Math.min(18, leftBase.x - L1 - 1, L1 * .16);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(base.x, base.y + 6); ctx.lineTo(elbow.x, elbow.y + 7); ctx.lineTo(end.x, end.y + 9);
        stroke('#0002', r * 2.2);
        stroke('#0003', r * 1.9);
        stroke('#0007', r * 1.55);
        ctx.restore();
        housing(base, elbow, r * .83, true);
        housing(elbow, end, r * .67, false);
        bearing(base, r * 1.26, true);
        bearing(elbow, r, false);
        ctx.save();
        ctx.translate(end.x, end.y);
        ctx.rotate(main ? Math.PI / 2 : Math.atan2(end.y - elbow.y, end.x - elbow.x));
        if (!main) ctx.scale(.78, .78);
        const spread = main ? 12.9 + s.gripperOpen * 4.6 : 12;
        const steel = shade(-12, 12, '#101012', '#b4b1aa', '#2e2d30', '#696968', '#141415');
        box(-8, -11, 12, 22, 3, steel, '#0d0d0f');
        box(-4, -10.5, 7, 21, 1.5, '#202022', '#787675');
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.scale(1, side);
          ctx.beginPath();
          ctx.moveTo(0, 6); ctx.lineTo(8, spread); ctx.lineTo(jawOffset + 7, spread);
          stroke('#73716e', 5); stroke('#1b1b1e', 3.6);
          box(jawOffset - 9, spread - 2, 16, 2, .7, s.cube.grabbed && main ? '#ffa85e' : '#99938e');
          disk(8, spread, 2.8, '#8b8985'); disk(8, spread, 1.55, '#1b1b1b');
          disk(0, 6, 1.35, '#959391');
          ctx.restore();
        }
        ctx.restore();
      };
      arm(leftBase, leftIK, false);
      arm(rightBase, rightIK, true);
      ctx.save();
      ctx.translate(s.cube.x, s.cube.y);
      if (!carrying && hovering) {
        ctx.beginPath();
        ctx.arc(0, 0, mouseGrabRadius, 0, Math.PI * 2);
        stroke('#ffe4a9', 1.5);
      }
      disk(0, 0, 40, ramp(ctx.createRadialGradient(0, 0, 0, 0, 0, 40), ['#ff8d4399', '#ff641a33', '#ff851400']));
      const crystal = ramp(ctx.createLinearGradient(-11, -11, 11, 11),
        ['#ffde9e', '#e77710', '#7e2906', '#ff8d0c', '#fff1ba']);
      box(-11, -11, 22, 22, 2, isDepth ? depthColor(s.cube.y) : crystal, '#ffe9ad');
      box(-7, -7, 14, 14, 1, '#ff790d35', '#ffd487');
      ctx.beginPath();
      for (const dx of [-1, 1]) for (const dy of [-1, 1]) {
        ctx.moveTo(dx * 7, dy * 7); ctx.lineTo(dx * 11, dy * 11);
      }
      stroke('#fff2a9');
      if (!s.cube.grabbed && !s.cube.inTray) {
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
          ctx.rotate(Math.PI / 2); ctx.moveTo(11, 18); ctx.lineTo(18, 18); ctx.lineTo(18, 11);
        }
        stroke(accent, 1.25);
      }
      ctx.restore();

      // Update & draw particles
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i];
        p.x += p.vx * ticks;
        p.y += p.vy * ticks;
        p.life -= 0.025 * ticks;
        if (p.life <= 0) {
          s.particles.splice(i, 1);
          continue;
        }
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Sample the simulated tool center and joint angles at roughly 12 Hz.
      if (now - s.lastUiSync > 85) {
        s.lastUiSync = now;
        setReadout({
          x: (s.eeRight.x / width * 100).toFixed(0),
          y: (s.eeRight.y / height * 100).toFixed(0),
          j1: `${((rightIK.theta1 * 180) / Math.PI).toFixed(1)}°`,
          j2: `${((rightIK.theta2 * 180) / Math.PI).toFixed(1)}°`,
          grip: s.gripperOpen < 0.45 ? 'LOCKED' : 'OPEN',
          placed: s.cube.inTray && !s.cube.grabbed,
          phase: s.vlaStage,
          cycles: s.cycles,
        });
      }

      animId = requestAnimationFrame(frame);
    };

    animId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(animId);
      gesture.current = null;
      simRef.current.pointer = null;
      themeObserver.disconnect();
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  // A short tap latches the block. A second tap places it. A drag can
  // perform both actions in one gesture, including a release between frames.
  const takeBlock = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (paused || !e.isPrimary || e.button !== 0 || gesture.current) return;
    const s = simRef.current;
    const start = pointerPosition(e);
    const carrying = modeRef.current === 'manual' && s.cube.grabbed && s.mouse.down;
    const radius = e.pointerType === 'mouse' ? mouseGrabRadius : 31;
    if (!carrying && Math.hypot(start.x - s.cube.x, start.y - s.cube.y) > radius) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus({ preventScroll: true });
    switchMode('manual');
    gesture.current = { id: e.pointerId, start, moved: false, carrying };
    s.followPointer = e.pointerType === 'mouse';
    s.mouse = { x: s.cube.x, y: s.cube.y, inside: true, down: true };
    s.cube.grabbed = true;
    s.drop = null;
    s.lastUiSync = -Infinity;
    if (!carrying) soundEngine.playServoBlip();
  };

  const moveBlock = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (paused || !e.isPrimary) return;
    const s = simRef.current;
    const g = gesture.current;
    if (g && g.id !== e.pointerId) return;
    const p = pointerPosition(e);
    if (e.pointerType === 'mouse') s.pointer = p;
    if (!g && (e.pointerType !== 'mouse' || modeRef.current !== 'manual' || (s.mouse.down && !s.followPointer))) return;
    if (g && !g.moved) {
      if (Math.hypot(p.x - g.start.x, p.y - g.start.y) < 7) return;
      g.moved = true;
    }
    s.mouse = { ...p, inside: true, down: s.mouse.down };
  };

  const releaseBlock = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    const s = simRef.current;
    const p = pointerPosition(e);
    if (!g.moved && !g.carrying && Math.hypot(p.x - g.start.x, p.y - g.start.y) < 7) return;
    s.followPointer = false;
    // Snap touches near the edge of a small tray, where a finger obscures the border.
    const tray = s.tray;
    const margin = e.pointerType === 'mouse' ? 0 : 7;
    const inTray = Math.abs(p.x - tray.x) <= tray.w / 2 + margin && Math.abs(p.y - tray.y) <= tray.h / 2 + margin;
    s.drop = inTray ? { x: tray.x, y: tray.y } : p;
    s.mouse = { ...s.drop, inside: true, down: false };
    s.lastUiSync = -Infinity;
  };

  const cancelGesture = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (gesture.current?.id !== e.pointerId) return;
    gesture.current = null;
    const s = simRef.current;
    s.mouse.down = s.mouse.inside = false;
    s.followPointer = false;
    s.drop = null;
  };

  const zh = lang === 'zh';
  const phases = zh ? ['定位', '靠近', '夹取', '移送', '放置', '复位'] : ['Locate', 'Approach', 'Lift', 'Transfer', 'Place', 'Retract'];
  const pauseLabel = paused ? (zh ? '继续' : 'Resume') : (zh ? '暂停' : 'Pause');
  const resetLabel = zh ? '重置晶块' : 'Reset block';
  const status = paused ? (zh ? '已暂停' : 'Paused') : mode === 'manual'
    ? (readout.placed ? (zh ? '放置成功' : 'Placed successfully') :
      readout.grip === 'LOCKED' ? (zh ? '搬运中' : 'Carrying') : (zh ? '手动控制' : 'Manual'))
    : phases[readout.phase];
  const controls = [
    { id: 'vla', icon: Repeat2, label: zh ? '自动' : 'Auto' },
    { id: 'manual', icon: Hand, label: zh ? '手动' : 'Manual' },
    { id: 'depth', icon: Layers, label: zh ? '深度' : 'Depth' },
  ] as const;
  const hint = paused ? (zh ? '点击继续，恢复抓放。' : 'Resume to move the block.')
    : mode === 'manual' && readout.placed ? (zh ? '放置成功！重置晶块可再试一次。' : 'Placed! Reset the block to try again.')
    : mode === 'manual' && readout.grip === 'LOCKED' ? (zh ? '移至绿色托盘，松开或单击放置。' : 'Release or click over the green tray to place.')
    : (zh ? '单击或拖动晶块，将它放入绿色托盘。' : 'Click or drag the block to the green tray.');
  const touchHint = paused ? (zh ? '点继续后即可抓放。' : 'Resume to move the block.')
    : mode === 'manual' && readout.placed
      ? (zh ? '已放好。点重置，再试一次。' : 'Placed. Reset to try again.')
      : mode === 'manual' && readout.grip === 'LOCKED'
        ? (zh ? '轻点绿色托盘，或拖到托盘后松手。' : 'Tap the green tray or release over it.')
        : (zh ? '拖动晶块到绿色托盘，或依次轻点两处。' : 'Drag to the green tray or tap the block, then the tray.');
  return (
    <div className="sim-cell" data-paused={paused}>
      <div className="sim-tools">
        <div className="sim-modes" role="group" aria-label={zh ? '运行模式' : 'Mode'}>
          {controls.map(({ id, icon: Icon, label }) => (
            <button key={id} type="button" aria-pressed={mode === id} onClick={() => {
              soundEngine.playTick(740);
              switchMode(id);
              if (id === 'manual') canvasRef.current?.focus({ preventScroll: true });
            }}><Icon size={15}/>{label}</button>
          ))}
        </div>
        <div className="sim-actions">
          <button type="button" aria-label={pauseLabel} title={pauseLabel} onClick={() => {
            changePause(!paused);
            if (paused && mode === 'manual') canvasRef.current?.focus({ preventScroll: true });
          }}>
            {paused ? <Play size={15}/> : <Pause size={15}/>}<span>{pauseLabel}</span>
          </button>
          <button type="button" aria-label={resetLabel} title={resetLabel} onClick={() => {
            resetCube();
            if (mode === 'manual' && !paused) canvasRef.current?.focus({ preventScroll: true });
          }}>
            <RotateCcw size={15}/><span>{resetLabel}</span>
          </button>
        </div>
      </div>
      <div className="sim-stage">
        <canvas ref={canvasRef} tabIndex={0} aria-label={zh ? '双臂抓放操作区' : 'Dual-arm workcell'}
          aria-describedby={instructions} className="sim-canvas"
          onKeyDown={e => {
            if (paused || e.nativeEvent.isComposing || e.altKey || e.ctrlKey || e.metaKey || gesture.current) return;
            const s = simRef.current;
            const step = e.shiftKey ? 22 : 8;
            if (e.key === 'r' || e.key === 'R') {
              e.preventDefault();
              if (!e.repeat) resetCube();
            } else if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (e.repeat) return;
              const holding = s.mouse.down;
              switchMode('manual');
              if (s.resetRequested) {
                s.grabAfterReset = true;
                return;
              }
              s.followPointer = false;
              s.lastUiSync = -Infinity;
              if (holding) {
                s.drop = { x: s.mouse.x, y: s.mouse.y };
                s.mouse.down = false;
              } else {
                s.mouse = { x: s.cube.x, y: s.cube.y, inside: true, down: true };
                s.cube.grabbed = true;
                s.drop = null;
                soundEngine.playServoBlip();
              }
            } else if (s.mouse.down && e.key.startsWith('Arrow')) {
              e.preventDefault();
              if (s.followPointer) {
                s.mouse.x = s.eeRight.x;
                s.mouse.y = s.eeRight.y;
                s.followPointer = false;
              }
              s.mouse.x += e.key === 'ArrowLeft' ? -step : e.key === 'ArrowRight' ? step : 0;
              s.mouse.y += e.key === 'ArrowUp' ? -step : e.key === 'ArrowDown' ? step : 0;
              s.mouse.inside = true;
            }
          }}
          onPointerDown={takeBlock}
          onPointerMove={moveBlock}
          onPointerUp={releaseBlock}
          onPointerCancel={cancelGesture}
          onLostPointerCapture={cancelGesture}
          onPointerLeave={() => {
            simRef.current.pointer = null;
            if (!simRef.current.mouse.down) simRef.current.mouse.inside = false;
          }}
        />
        <div className="sim-status">
          <span><i className={paused ? 'sim-idle' : ''}/>{status}</span>
          <span aria-live="polite">{zh ? '已放置' : 'Placed'} <b>{readout.cycles}</b></span>
        </div>
        {mode === 'depth' && <div className="sim-depth">{zh ? '远' : 'Far'}<i/>{zh ? '近' : 'Near'}</div>}
      </div>
      <div className="sim-data">
        <div>{zh ? '末端位置' : 'Position'} X / Y<b>{readout.x}% · {readout.y}%</b></div>
        <div>{zh ? '关节' : 'Joint'} J1 / J2<b>{readout.j1} · {readout.j2}</b></div>
        <div>{zh ? '夹爪' : 'Grip'}<b>{readout.grip === 'LOCKED' ? (zh ? '闭合' : 'Closed') : (zh ? '张开' : 'Open')}</b></div>
      </div>
      <div className="sim-guide" id={instructions}>{mode === 'depth' && !paused
        ? (zh ? '模拟深度图，颜色越亮表示越靠近台面前沿。' : 'Simulated depth. Brighter tones indicate the near edge of the table.')
        : <>
          <span className="sim-touch-hint">{touchHint}</span>
          <span className="sim-desktop-hint">
            <span>{hint}</span>
            {mode === 'manual' && !paused && <span className="sim-keys">
              <span><kbd>Enter</kbd>{zh ? '抓放' : 'Pick / drop'}</span>
              <span><kbd>← ↑ ↓ →</kbd>{zh ? '移动' : 'Move'}</span>
              <span><kbd>Shift</kbd>{zh ? '加速' : 'Faster'}</span>
              <span><kbd>R</kbd>{zh ? '重置' : 'Reset'}</span>
            </span>}
          </span>
        </>}</div>
    </div>
  );
};
