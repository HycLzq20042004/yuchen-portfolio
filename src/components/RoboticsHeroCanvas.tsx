import React, { useEffect, useRef, useState } from 'react';
import { Bot, Crosshair, Layers, RotateCcw, Sparkles } from 'lucide-react';
import { Lang } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

type WorkcellMode = 'vla' | 'manual' | 'depth';

interface TelemetryReadout {
  x: string;
  y: string;
  z: string;
  j1: string;
  j2: string;
  j3: string;
  grip: string;
  phase: string;
  confidence: string;
  cycles: number;
}

interface RoboticsHeroCanvasProps {
  lang: Lang;
}

interface Vec2 {
  x: number;
  y: number;
}

// Analytical 2-link planar IK solver with smooth reach clamping
function solveTwoLinkIK(base: Vec2, target: Vec2, L1: number, L2: number, bendDir: 1 | -1) {
  const dx = target.x - base.x;
  const dy = target.y - base.y;
  const maxReach = (L1 + L2) * 0.96;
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
  const theta2 = Math.atan2(end.y - elbow.y, end.x - elbow.x) - theta1;
  return { elbow, end, theta1, theta2 };
}

export const RoboticsHeroCanvas: React.FC<RoboticsHeroCanvasProps> = ({ lang }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mode, setMode] = useState<WorkcellMode>('vla');
  const modeRef = useRef<WorkcellMode>('vla');
  const [readout, setReadout] = useState<TelemetryReadout>({
    x: '-0.180',
    y: '-0.200',
    z: '0.805',
    j1: '34.2°',
    j2: '-61.8°',
    j3: '27.6°',
    grip: 'OPEN',
    phase: 'RGB-D SCAN',
    confidence: '98.6%',
    cycles: 0,
  });

  // Simulation mutable state kept in ref for silky 60fps loop
  const simRef = useRef({
    mouse: { x: 320, y: 240, inside: false, down: false },
    eeRight: { x: 350, y: 215 },
    eeLeft: { x: 185, y: 175 },
    cube: { x: 255, y: 278, grabbed: false, inTray: false },
    tray: { x: 432, y: 266, w: 96, h: 60 },
    particles: [] as { x: number; y: number; vx: number; vy: number; life: number; color: string }[],
    vlaTimer: 0,
    vlaStage: 0, // 0: approach, 1: descend, 2: grip, 3: lift, 4: moveToTray, 5: release, 6: reset
    gripperOpen: 1, // 1 = open, 0 = closed
    cycles: 0,
    lastUiSync: 0,
    trail: [] as { x: number; y: number; alpha: number }[],
  });

  useEffect(() => {
    modeRef.current = mode;
    if (mode === 'vla') {
      simRef.current.vlaStage = 0;
      simRef.current.vlaTimer = 0;
    }
  }, [mode]);

  const resetCube = () => {
    soundEngine.playServoBlip();
    const s = simRef.current;
    s.cube = {
      x: 195 + Math.random() * 145,
      y: 252 + Math.random() * 68,
      grabbed: false,
      inTray: false,
    };
    s.vlaStage = 0;
    s.vlaTimer = 0;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 620;
    let height = 430;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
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

    const frame = (now: number) => {
      const s = simRef.current;
      const curMode = modeRef.current;
      const isDepth = curMode === 'depth';

      // Proportional workcell geometry
      const tableX = width * 0.08;
      const tableY = height * 0.58;
      const tableW = width * 0.84;
      const tableH = height * 0.33;

      const leftBase: Vec2 = { x: width * 0.28, y: height * 0.30 };
      const rightBase: Vec2 = { x: width * 0.72, y: height * 0.30 };
      const L1 = Math.min(width, height) * 0.27;
      const L2 = Math.min(width, height) * 0.25;

      s.tray.x = tableX + tableW * 0.75;
      s.tray.y = tableY + tableH * 0.52;
      s.tray.w = Math.max(76, tableW * 0.21);
      s.tray.h = Math.max(46, tableH * 0.44);

      // Keep cube within table bounds initially
      if (s.cube.x > width - 30 || s.cube.y > height - 20) {
        s.cube.x = tableX + tableW * 0.34;
        s.cube.y = tableY + tableH * 0.52;
      }

      // Compute desired End-Effector targets
      let targetRight: Vec2 = { x: s.eeRight.x, y: s.eeRight.y };
      let targetLeft: Vec2 = {
        x: leftBase.x - 16 + Math.sin(now * 0.0014) * 18,
        y: leftBase.y + 105 + Math.cos(now * 0.0011) * 14,
      };
      let phaseLabel = 'STANDBY';
      let desiredGrip = 1;

      if (curMode === 'manual') {
        if (s.mouse.inside) {
          targetRight = { x: s.mouse.x, y: s.mouse.y };
          // Left arm subtly tracks counter-balance
          targetLeft = {
            x: leftBase.x + (s.mouse.x - rightBase.x) * 0.14,
            y: leftBase.y + 92 + (s.mouse.y - rightBase.y) * 0.12,
          };
          phaseLabel = s.cube.grabbed ? 'MANUAL CARRY' : 'CURSOR IK LOCK';
        } else {
          targetRight = { x: s.cube.x, y: s.cube.y - 42 };
          phaseLabel = 'MOVE CURSOR TO GUIDE';
        }
        desiredGrip = s.mouse.down || s.cube.grabbed ? 0 : 1;

        // Manual pickup / drop logic
        const distToCube = Math.hypot(s.eeRight.x - s.cube.x, s.eeRight.y - s.cube.y);
        if (s.mouse.down && !s.cube.grabbed && distToCube < 34) {
          s.cube.grabbed = true;
          s.cube.inTray = false;
          soundEngine.playServoBlip();
        } else if (!s.mouse.down && s.cube.grabbed) {
          s.cube.grabbed = false;
          const insideTray =
            Math.abs(s.cube.x - s.tray.x) < s.tray.w * 0.52 &&
            Math.abs(s.cube.y - s.tray.y) < s.tray.h * 0.58;
          if (insideTray && !s.cube.inTray) {
            s.cube.inTray = true;
            s.cycles += 1;
            spawnBurst(s.tray.x, s.tray.y, '#10b981');
            soundEngine.playConfirm();
          }
        }
      } else {
        // Autonomous π0.5 VLA Pick-and-Place state machine (also runs during depth mode)
        s.vlaTimer += 1;
        const speed = 1;
        if (s.vlaStage === 0) {
          // Hover over cube
          targetRight = { x: s.cube.x, y: s.cube.y - 54 };
          desiredGrip = 1;
          phaseLabel = 'π₀.₅ RGB-D LOCK';
          if (Math.hypot(s.eeRight.x - targetRight.x, s.eeRight.y - targetRight.y) < 6 && s.vlaTimer > 38) {
            s.vlaStage = 1;
            s.vlaTimer = 0;
          }
        } else if (s.vlaStage === 1) {
          // Descend onto cube
          targetRight = { x: s.cube.x, y: s.cube.y - 4 };
          desiredGrip = 1;
          phaseLabel = 'IK APPROACH';
          if (Math.hypot(s.eeRight.x - targetRight.x, s.eeRight.y - targetRight.y) < 5 && s.vlaTimer > 22) {
            s.vlaStage = 2;
            s.vlaTimer = 0;
            s.cube.grabbed = true;
          }
        } else if (s.vlaStage === 2) {
          // Close gripper & lift 16.5cm
          targetRight = { x: s.cube.x, y: tableY - 22 };
          desiredGrip = 0;
          phaseLabel = 'GRASP + LIFT 16.5cm';
          if (Math.hypot(s.eeRight.x - targetRight.x, s.eeRight.y - targetRight.y) < 7 && s.vlaTimer > 28) {
            s.vlaStage = 3;
            s.vlaTimer = 0;
          }
        } else if (s.vlaStage === 3) {
          // Arc over to green tray
          targetRight = { x: s.tray.x, y: tableY - 24 };
          desiredGrip = 0;
          phaseLabel = 'TRAJECTORY ARC';
          if (Math.hypot(s.eeRight.x - targetRight.x, s.eeRight.y - targetRight.y) < 8 && s.vlaTimer > 36) {
            s.vlaStage = 4;
            s.vlaTimer = 0;
          }
        } else if (s.vlaStage === 4) {
          // Lower into green tray & release
          targetRight = { x: s.tray.x, y: s.tray.y - 6 };
          desiredGrip = s.vlaTimer > 22 ? 1 : 0;
          phaseLabel = 'TRAY PLACEMENT';
          if (s.vlaTimer === 23) {
            s.cube.grabbed = false;
            s.cube.inTray = true;
            s.cycles += 1;
            spawnBurst(s.tray.x, s.tray.y, '#10b981');
          }
          if (s.vlaTimer > 50 * speed) {
            s.vlaStage = 5;
            s.vlaTimer = 0;
          }
        } else {
          // Retract & respawn cube at fresh workspace coordinate
          targetRight = { x: rightBase.x - 24, y: rightBase.y + 90 };
          desiredGrip = 1;
          phaseLabel = 'ENV RESET (ISAAC)';
          if (s.vlaTimer === 34) {
            s.cube = {
              x: tableX + tableW * (0.18 + Math.random() * 0.34),
              y: tableY + tableH * (0.34 + Math.random() * 0.42),
              grabbed: false,
              inTray: false,
            };
          }
          if (s.vlaTimer > 58) {
            s.vlaStage = 0;
            s.vlaTimer = 0;
          }
        }

        // Left arm assists visually by inspecting cube area
        targetLeft = {
          x: leftBase.x + (s.cube.x - leftBase.x) * 0.25,
          y: leftBase.y + 95 + Math.sin(now * 0.002) * 10,
        };
      }

      // Smooth spring-damped end effector motion
      const followRate = curMode === 'manual' ? 0.2 : 0.09;
      s.eeRight.x = lerp(s.eeRight.x, targetRight.x, followRate);
      s.eeRight.y = lerp(s.eeRight.y, targetRight.y, followRate);
      s.eeLeft.x = lerp(s.eeLeft.x, targetLeft.x, 0.08);
      s.eeLeft.y = lerp(s.eeLeft.y, targetLeft.y, 0.08);
      s.gripperOpen = lerp(s.gripperOpen, desiredGrip, 0.22);

      if (s.cube.grabbed) {
        s.cube.x = lerp(s.cube.x, s.eeRight.x, 0.5);
        s.cube.y = lerp(s.cube.y, s.eeRight.y + 10, 0.5);
      }

      // Motion trail
      s.trail.push({ x: s.eeRight.x, y: s.eeRight.y, alpha: 0.7 });
      if (s.trail.length > 26) s.trail.shift();
      for (const p of s.trail) p.alpha *= 0.93;

      // Solve IK for both PiPER arms
      const rightIK = solveTwoLinkIK(rightBase, s.eeRight, L1, L2, -1);
      const leftIK = solveTwoLinkIK(leftBase, s.eeLeft, L1, L2, 1);

      // ---- RENDER ----
      ctx.clearRect(0, 0, width, height);

      // Background blueprint/depth field
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      if (isDepth) {
        bgGrad.addColorStop(0, '#040b18');
        bgGrad.addColorStop(1, '#081b2c');
      } else {
        bgGrad.addColorStop(0, '#070b14');
        bgGrad.addColorStop(1, '#0b1220');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Perspective / telemetry grid
      ctx.strokeStyle = isDepth ? 'rgba(34, 211, 238, 0.14)' : 'rgba(148, 163, 184, 0.07)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < width; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Overhead RGB-D camera sensor cone
      const camX = width * 0.5;
      const camY = height * 0.14;
      const coneGrad = ctx.createLinearGradient(camX, camY, s.cube.x, s.cube.y);
      coneGrad.addColorStop(0, isDepth ? 'rgba(34,211,238,0.28)' : 'rgba(34,211,238,0.11)');
      coneGrad.addColorStop(1, 'rgba(34,211,238,0.0)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(camX, camY);
      ctx.lineTo(tableX + 12, tableY + tableH);
      ctx.lineTo(tableX + tableW - 12, tableY + tableH);
      ctx.closePath();
      ctx.fill();

      // Workcell Table Surface
      ctx.fillStyle = isDepth ? 'rgba(14, 116, 144, 0.22)' : 'rgba(15, 23, 42, 0.85)';
      ctx.strokeStyle = isDepth ? 'rgba(34, 211, 238, 0.55)' : 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(tableX, tableY, tableW, tableH, 12);
      ctx.fill();
      ctx.stroke();

      // Table depth heatmap rings in depth mode
      if (isDepth) {
        for (let r = 24; r <= 120; r += 24) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${(0.35 - r / 380).toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(s.cube.x, s.cube.y, r * 1.15, r * 0.55, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // 600mm Mounting Rail between PiPER bases
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(leftBase.x - 18, leftBase.y);
      ctx.lineTo(rightBase.x + 18, rightBase.y);
      ctx.stroke();

      // Dimension line for 600mm span (positioned cleanly below mounting rail)
      ctx.strokeStyle = 'rgba(34, 211, 238, 0.4)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(leftBase.x, leftBase.y + 18);
      ctx.lineTo(rightBase.x, rightBase.y + 18);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(103, 232, 249, 0.9)';
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('AGILEX PiPER DUAL-ARM · 600mm', width * 0.5, leftBase.y + 32);

      // Camera pillar + RGB-D sensor module
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(camX - 24, camY - 10, 48, 18, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath();
      ctx.arc(camX - 8, camY - 1, 3, 0, Math.PI * 2);
      ctx.arc(camX + 8, camY - 1, 3, 0, Math.PI * 2);
      ctx.fill();

      // Green Target Tray (authentic from PiPER OfficialV2_04)
      ctx.fillStyle = 'rgba(16, 185, 129, 0.16)';
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(s.tray.x - s.tray.w / 2, s.tray.y - s.tray.h / 2, s.tray.w, s.tray.h, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(52, 211, 153, 0.9)';
      ctx.font = '500 9px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('TARGET TRAY', s.tray.x, s.tray.y + s.tray.h / 2 + 13);

      // Red Target Block + RGB-D yellow bounding box reticle (referencing real detection.png!)
      const cubeSize = 22;
      ctx.save();
      ctx.translate(s.cube.x, s.cube.y);
      ctx.shadowColor = 'rgba(239, 68, 68, 0.55)';
      ctx.shadowBlur = 14;
      ctx.fillStyle = isDepth ? '#f97316' : '#ef4444';
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.roundRect(-cubeSize / 2, -cubeSize / 2, cubeSize, cubeSize, 4);
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Yellow RGB-D detection box + crosshair
      const pulse = Math.sin(now * 0.007) * 2;
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.3;
      ctx.strokeRect(-cubeSize / 2 - 5 - pulse * 0.4, -cubeSize / 2 - 5 - pulse * 0.4, cubeSize + 10 + pulse * 0.8, cubeSize + 10 + pulse * 0.8);
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.lineTo(4, 0);
      ctx.moveTo(0, -4);
      ctx.lineTo(0, 4);
      ctx.stroke();
      ctx.restore();

      // Trajectory ribbon trail for right arm
      if (s.trail.length > 2) {
        for (let i = 1; i < s.trail.length; i++) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${(s.trail[i].alpha * 0.45).toFixed(2)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(s.trail[i - 1].x, s.trail[i - 1].y);
          ctx.lineTo(s.trail[i].x, s.trail[i].y);
          ctx.stroke();
        }
      }

      // Helper to render robotic arm cleanly
      const drawArm = (
        base: Vec2,
        elbow: Vec2,
        end: Vec2,
        primary: boolean,
        gripOpenAmt: number
      ) => {
        // Outer glow link 1
        ctx.lineCap = 'round';
        ctx.strokeStyle = primary ? 'rgba(34, 211, 238, 0.25)' : 'rgba(148, 163, 184, 0.16)';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(base.x, base.y);
        ctx.lineTo(elbow.x, elbow.y);
        ctx.stroke();

        // Main link 1 body
        ctx.strokeStyle = primary ? '#e2e8f0' : '#64748b';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(base.x, base.y);
        ctx.lineTo(elbow.x, elbow.y);
        ctx.stroke();

        // Main link 2 body
        ctx.strokeStyle = primary ? '#cbd5e1' : '#475569';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(elbow.x, elbow.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();

        // Accent fiber line on primary arm
        if (primary) {
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(base.x, base.y);
          ctx.lineTo(elbow.x, elbow.y);
          ctx.lineTo(end.x, end.y);
          ctx.stroke();
        }

        // Base & Elbow Servo Joints
        [base, elbow].forEach((pt, idx) => {
          ctx.fillStyle = '#0f172a';
          ctx.strokeStyle = primary ? '#22d3ee' : '#94a3b8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, idx === 0 ? 11 : 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = primary ? '#22d3ee' : '#94a3b8';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
          ctx.fill();
        });

        // Two-finger Parallel Gripper
        const angle = Math.atan2(end.y - elbow.y, end.x - elbow.x);
        const spread = 4 + gripOpenAmt * 9;
        ctx.save();
        ctx.translate(end.x, end.y);
        ctx.rotate(angle);
        ctx.fillStyle = primary ? '#0ea5e9' : '#64748b';
        ctx.beginPath();
        ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = primary ? '#67e8f9' : '#94a3b8';
        ctx.lineWidth = 2.6;
        // Finger 1
        ctx.beginPath();
        ctx.moveTo(3, -spread * 0.5);
        ctx.lineTo(13, -spread);
        ctx.lineTo(19, -spread * 0.65);
        ctx.stroke();
        // Finger 2
        ctx.beginPath();
        ctx.moveTo(3, spread * 0.5);
        ctx.lineTo(13, spread);
        ctx.lineTo(19, spread * 0.65);
        ctx.stroke();
        ctx.restore();
      };

      drawArm(leftBase, leftIK.elbow, leftIK.end, false, 0.7);
      drawArm(rightBase, rightIK.elbow, rightIK.end, true, s.gripperOpen);

      // Update & draw particles
      for (let i = s.particles.length - 1; i >= 0; i--) {
        const p = s.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025;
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

      // Sync React HUD telemetry at ~12Hz to avoid unnecessary React renders
      if (now - s.lastUiSync > 85) {
        s.lastUiSync = now;
        const normX = ((s.eeRight.x - width * 0.5) / width) * 0.9 - 0.18;
        const normY = ((s.eeRight.y - tableY) / tableH) * 0.4 - 0.2;
        const normZ = 0.96 - ((s.eeRight.y - rightBase.y) / (height * 0.65)) * 0.22;
        setReadout({
          x: normX.toFixed(3),
          y: normY.toFixed(3),
          z: normZ.toFixed(3),
          j1: `${((rightIK.theta1 * 180) / Math.PI).toFixed(1)}°`,
          j2: `${((rightIK.theta2 * 180) / Math.PI).toFixed(1)}°`,
          j3: `${(((rightIK.theta1 + rightIK.theta2) * 180) / Math.PI).toFixed(1)}°`,
          grip: s.gripperOpen < 0.45 ? 'LOCKED' : 'OPEN',
          phase: phaseLabel,
          confidence: curMode === 'manual' ? 'MANUAL' : `${(97.8 + Math.sin(now * 0.003) * 1.4).toFixed(1)}%`,
          cycles: s.cycles,
        });
      }

      animId = requestAnimationFrame(frame);
    };

    animId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const updatePointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    simRef.current.mouse.x = e.clientX - rect.left;
    simRef.current.mouse.y = e.clientY - rect.top;
    simRef.current.mouse.inside = true;
  };

  return (
    <div className="relative rounded-2xl border border-cyan-500/25 bg-[#070B14]/90 overflow-hidden shadow-[0_25px_70px_-20px_rgba(0,229,255,0.22)]">
      {/* Top Console Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-800/90 bg-slate-950/80">
        <div className="flex items-center gap-2 text-[11px] font-mono">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-300 font-semibold tracking-wider">ISAAC_WORKCELL::PiPER_V2</span>
          <span className="hidden sm:inline text-slate-500">|</span>
          <span className="hidden sm:inline text-emerald-400">{readout.phase}</span>
        </div>

        {/* Mode Switcher */}
        <div className="flex items-center gap-1">
          {[
            { id: 'vla' as WorkcellMode, icon: Sparkles, label: lang === 'zh' ? 'π₀.₅ 自动抓取' : 'AUTO π₀.₅' },
            { id: 'manual' as WorkcellMode, icon: Crosshair, label: lang === 'zh' ? '鼠标手控 IK' : 'MANUAL IK' },
            { id: 'depth' as WorkcellMode, icon: Layers, label: lang === 'zh' ? 'RGB-D 深度' : 'RGB-D' },
          ].map((btn) => {
            const Icon = btn.icon;
            const active = mode === btn.id;
            return (
              <button
                key={btn.id}
                onClick={() => {
                  soundEngine.playTick(active ? 540 : 760);
                  setMode(btn.id);
                }}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-all cursor-pointer ${
                  active
                    ? 'bg-cyan-500/20 border border-cyan-400/70 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.25)]'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{btn.label}</span>
              </button>
            );
          })}
          <button
            onClick={resetCube}
            className="p-1.5 rounded-md bg-slate-900 border border-slate-800 text-slate-400 hover:text-amber-300 hover:border-amber-400/50 transition-colors cursor-pointer"
            title={lang === 'zh' ? '重置红块坐标' : 'Respawn Target Block'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Live Canvas Stage */}
      <div className="relative h-[340px] sm:h-[395px] w-full select-none">
        <canvas
          ref={canvasRef}
          onPointerMove={(e) => {
            updatePointer(e);
          }}
          onPointerDown={(e) => {
            updatePointer(e);
            if (mode !== 'manual') {
              setMode('manual');
            }
            simRef.current.mouse.down = true;
          }}
          onPointerUp={() => {
            simRef.current.mouse.down = false;
          }}
          onPointerLeave={() => {
            simRef.current.mouse.inside = false;
            simRef.current.mouse.down = false;
          }}
          className="w-full h-full block cursor-crosshair touch-none"
        />

        {/* Floating Corner Instruction Pill */}
        <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/75 border border-slate-700/70 backdrop-blur-sm text-[10px] font-mono text-slate-300 flex items-center gap-1.5">
          <Bot className="w-3 h-3 text-cyan-400" />
          {mode === 'manual'
            ? lang === 'zh'
              ? '移动鼠标引导右臂 · 按住红块拖入绿色托盘'
              : 'Move cursor for IK · Hold red cube to drop in green tray'
            : lang === 'zh'
            ? '点击画布可随时接管机械臂控制权'
            : 'Click anywhere in workcell to hijack arm control'}
        </div>

        {/* Success Cycle Badge */}
        <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md bg-emerald-950/70 border border-emerald-500/40 backdrop-blur-sm text-[10px] font-mono text-emerald-300">
          PLACED: <span className="font-bold text-white">{readout.cycles}</span>
        </div>
      </div>

      {/* Bottom Live Telemetry Readout Bar */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 px-4 py-2.5 border-t border-slate-800/90 bg-slate-950/90 font-mono text-[10px]">
        <div>
          <span className="text-slate-500 block">EE_X (m)</span>
          <span className="text-cyan-300 font-semibold">{readout.x}</span>
        </div>
        <div>
          <span className="text-slate-500 block">EE_Y (m)</span>
          <span className="text-cyan-300 font-semibold">{readout.y}</span>
        </div>
        <div>
          <span className="text-slate-500 block">EE_Z (m)</span>
          <span className="text-cyan-300 font-semibold">{readout.z}</span>
        </div>
        <div>
          <span className="text-slate-500 block">J1 / J2</span>
          <span className="text-amber-300 font-semibold">
            {readout.j1} / {readout.j2}
          </span>
        </div>
        <div>
          <span className="text-slate-500 block">GRIPPER</span>
          <span className={readout.grip === 'LOCKED' ? 'text-rose-400 font-semibold' : 'text-emerald-400 font-semibold'}>
            {readout.grip}
          </span>
        </div>
        <div>
          <span className="text-slate-500 block">VLA CONF</span>
          <span className="text-slate-200 font-semibold">{readout.confidence}</span>
        </div>
      </div>
    </div>
  );
};
