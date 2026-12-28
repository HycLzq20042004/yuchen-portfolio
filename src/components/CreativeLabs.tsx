import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Eraser, Heart, Trash2, Undo2 } from 'lucide-react';
import { FILM_SHOTS, type Lang } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';
import { context2D } from '../utils/canvas';
import './CreativeLabs.css';

type Props = { lang: Lang };
const chalks = [
  ['#f5f4ef', '白色', 'White'], ['#f8ce76', '黄色', 'Yellow'], ['#8bccef', '蓝色', 'Blue'],
  ['#9bdcba', '绿色', 'Green'], ['#f3a5bd', '粉色', 'Pink'], ['#fb976d', '橙色', 'Orange'],
];
type Point = [number, number];
type Stroke = { color: string; points: Point[] };

export function BlackboardMiniLab({ lang }: Props) {
  const zh = lang === 'zh';
  const ref = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState(chalks[0][0]);
  const [erasing, setErasing] = useState(false);
  const history = useRef<Stroke[]>([]);
  const active = useRef<number | null>(null);
  const [count, setCount] = useState(0);
  const [empty, setEmpty] = useState(true);

  function draw(stroke: Stroke, from = 0) {
    const c = ref.current;
    const ctx = context2D(c);
    if (!ctx || !c) return;
    const { points, color } = stroke;
    const w = c.clientWidth, h = c.clientHeight;
    if (!points.length) {
      ctx.clearRect(0, 0, w, h);
      return;
    }
    ctx.globalCompositeOperation = color ? 'source-over' : 'destination-out';
    ctx.strokeStyle = color || '#000';
    ctx.lineWidth = color ? 3.3 : 26;
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath();
    if (points.length === 1) {
      ctx.fillStyle = ctx.strokeStyle;
      ctx.arc(points[0][0] * w, points[0][1] * h, ctx.lineWidth / 2, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    ctx.moveTo(points[from][0] * w, points[from][1] * h);
    for (let i = from + 1; i < points.length; i++) ctx.lineTo(points[i][0] * w, points[i][1] * h);
    ctx.stroke();
  }

  function refresh() {
    const c = ref.current;
    if (!c) return;
    const scale = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(c.clientWidth * scale);
    c.height = Math.round(c.clientHeight * scale);
    context2D(c)?.scale(scale, scale);
    history.current.forEach(s => draw(s));
  }
  useEffect(() => {
    const resize = new ResizeObserver(refresh);
    resize.observe(ref.current!);
    return () => {
      active.current = null;
      resize.disconnect();
    };
  }, []);

  function pos(e: PointerEvent<HTMLCanvasElement>): Point {
    const rect = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - rect.left) / rect.width, (e.clientY - rect.top) / rect.height];
  }
  function end(e: PointerEvent<HTMLCanvasElement>) {
    if (active.current === e.pointerId) active.current = null;
  }
  function edit(undo: boolean) {
    if (active.current !== null) return;
    if (undo) history.current.pop();
    else history.current.push({ color: '', points: [] });
    setCount(history.current.length);
    setEmpty(!history.current.at(-1)?.points.length);
    refresh();
    soundEngine.playTick(540);
  }
  return (
    <div className="creative-lab creative-pad">
      <div className="creative-row">
        <div className="creative-tools">
          {chalks.map(([hex, cn, en]) => (
            <button className="creative-swatch" key={hex} aria-label={zh ? cn : en} aria-pressed={!erasing && color === hex}
              onClick={() => { setColor(hex); setErasing(false); soundEngine.playTick(760); }}>
              <i style={{background: hex}} />
            </button>
          ))}
        </div>
        <div className="creative-tools">
          <button aria-pressed={erasing} onClick={() => setErasing(v => !v)}><Eraser size={15} />{zh ? '橡皮' : 'Eraser'}</button>
          <button disabled={!count} onClick={() => edit(true)}><Undo2 size={15} />{zh ? '撤销' : 'Undo'}</button>
          <button disabled={empty} onClick={() => edit(false)}><Trash2 size={15} />{zh ? '清屏' : 'Clear'}</button>
        </div>
      </div>
      <div className="creative-board">
        {empty && <p>{zh ? '用鼠标或手指在这里画画' : 'Sketch here with your mouse or finger'}</p>}
        <canvas ref={ref} aria-label={zh ? '涂鸦黑板' : 'Chalkboard'}
          onPointerDown={e => {
            if (!e.isPrimary || active.current !== null || e.button !== 0 || (erasing && empty)) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            active.current = e.pointerId;
            const stroke = {color: erasing ? '' : color, points: [pos(e)]};
            history.current.push(stroke);
            setCount(history.current.length);
            setEmpty(false);
            draw(stroke);
          }}
          onPointerMove={e => {
            if (active.current !== e.pointerId) return;
            const stroke = history.current.at(-1)!;
            stroke.points.push(pos(e));
            draw(stroke, stroke.points.length - 2);
          }}
          onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
        />
      </div>
    </div>
  );
}

// The printed board contains 46 frames grouped into five acts, distinct from the 24 production IDs.
const starts = [0, 8, 18, 26, 37];
const durations = [3,3,3,3,3,4,4,3, 3,4,3,3,3,4,3,3,3,3, 4,3,3,4,3,4,4,3, 5,4,4,4,5,5,4,4,5,5,5, 5,5,6,4,5,8,7,5,5];

function Panel({ index }: { index: number }) {
  const x = index % 6 * 240;
  const y = Math.round(Math.floor(index / 6) * 154.65);
  return <svg viewBox={[x + 1, y + 1, 230, 128].join(' ')} aria-hidden="true">
    <image href="./assets/8am-storyboard.jpg" width="1440" height="1237" />
  </svg>;
}

export function FilmTimelineLab({ lang }: Props) {
  const zh = lang === 'zh';
  const [frame, setFrame] = useState(0);
  const swipe = useRef<Point | null>(null);
  const act = starts.filter(n => n <= frame).length - 1;
  const shot = FILM_SHOTS[act];
  const end = starts[act + 1] ?? durations.length;
  const select = (n: number) => {
    soundEngine.playTick(600);
    setFrame(n);
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      if (e.target instanceof HTMLElement && e.target.matches('input,select,textarea,[contenteditable]')) return;
      e.preventDefault();
      e.stopPropagation();
      setFrame(n => Math.min(durations.length - 1, Math.max(0, n + (e.key === 'ArrowRight' ? 1 : -1))));
    };
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, []);
  return (
    <div className="creative-lab">
      <div className="creative-acts">
        {FILM_SHOTS.map((s, i) => <button key={s.id} aria-pressed={act === i} onClick={() => select(starts[i])}>
          {zh ? '第' + '一二三四五'[i] + '幕' : s.act}
        </button>)}
      </div>
      <div className="creative-story">
        <div className="creative-frame"
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            swipe.current = [e.clientX, e.clientY];
          }}
          onLostPointerCapture={() => { swipe.current = null; }}
          onPointerUp={e => {
            if (!swipe.current || !e.isPrimary) return;
            const dx = e.clientX - swipe.current[0];
            const dy = e.clientY - swipe.current[1];
            swipe.current = null;
            if (Math.abs(dx) < Math.max(36, 1.5 * Math.abs(dy))) return;
            const next = frame - Math.sign(dx);
            if (next >= 0 && next < durations.length) select(next);
          }}>
          <Panel index={frame} />
        </div>
        <div className="creative-caption">
          <small>{shot.id} · {durations[frame]} s</small>
          <h3>{shot.title[lang]}</h3>
          <p>{shot.desc[lang]}</p>
          <div className="creative-row">
            <button disabled={!frame} aria-label={zh ? '上一帧' : 'Previous frame'} onClick={() => select(frame - 1)}><ChevronLeft size={18} /></button>
            <output>{String(frame + 1).padStart(2, '0')} / {durations.length}</output>
            <button disabled={frame === durations.length - 1} aria-label={zh ? '下一帧' : 'Next frame'} onClick={() => select(frame + 1)}><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>
      <div className="creative-strip">
        {Array.from({length: end - starts[act]}, (_, i) => starts[act] + i).map(n => (
          <button key={n} aria-label={(zh ? '分镜 ' : 'Frame ') + (n + 1)} aria-pressed={frame === n} onClick={() => select(n)}>
            <Panel index={n} />
          </button>
        ))}
      </div>
    </div>
  );
}

const pets = [
  { zh: '小橘猫', en: 'Cat', coat: '#efa860', response: { zh: '呼噜呼噜，蹭蹭你的手。', en: 'Purrs and nuzzles your hand.' } },
  { zh: '水豚', en: 'Capybara', coat: '#bf926c', response: { zh: '舒服地眯起眼睛。', en: 'Closes its eyes and relaxes.' } },
  { zh: '小狐狸', en: 'Fox', coat: '#df753e', response: { zh: '摇摇尾巴，轻轻跳起来！', en: 'Wags its tail and hops!' } },
];

function Companion({ id, happy }: {id: number; happy: boolean}) {
  const coat = pets[id].coat;
  const capy = id === 1;
  const fox = id === 2;
  return (
    <svg viewBox="0 0 200 158" aria-hidden="true" strokeLinecap="round">
      <ellipse cx="101" cy="142" rx="71" ry="7" fill="#0005" />
      <g className={happy ? 'creative-happy' : undefined}>
        {fox ? <>
          <path d="M115 128Q149 109 155 78Q158 63 180 50Q196 139 115 135Z" fill={coat}/>
          <path d="M151 90Q154 65 180 50L180 92L166 83L167 94Z" fill="#ffedda"/>
        </> : !capy && <path d="M118 129Q170 142 165 99Q165 80 151 89" fill="none" stroke={coat} strokeWidth="14"/>}
        <rect x="57" y="69" width="85" height="72" rx="33" fill={coat} />
        <ellipse cx="100" cy="113" rx="26" ry="24" fill="#fce7d0" />
        {[0, 1].map(i => <g key={i} transform={i ? 'translate(200 0) scale(-1 1)' : undefined}>
          <ellipse cx="75" cy="134" rx="16" ry="9" fill={capy ? '#81553e' : '#fff0df'}/>
          {capy ? <circle cx="67" cy="45" r="11" fill="#80553c"/> : <>
            <path d={fox ? 'M50 64L50 9Q75 22 85 42Z' : 'M52 65L57 22Q65 20 88 44Z'} fill={coat}/>
            <path d={fox ? 'M58 52L55 22L77 44Z' : 'M61 52L62 31L78 44Z'} fill={fox ? '#563827' : '#dc7962'}/>
          </>}
        </g>)}
        <rect x="50" y="34" width="100" height="73" rx={capy ? 30 : 37} fill={coat} />
        {capy ? <rect x="69" y="68" width="62" height="39" rx="17" fill="#865b42" /> : fox ?
          <path d="M49 70Q79 74 100 89Q121 74 151 70Q146 105 100 111Q54 105 49 70" fill="#fff0df" /> :
          <path d="M88 38L90 46M100 36V49M112 38L110 46M60 83L39 80M59 89L40 94M140 83L161 80M141 89L160 94" stroke="#aa602f" strokeWidth="3"/>}
        {happy || capy ? <path d={happy ? 'M71 70Q78 62 85 70M115 70Q122 62 129 70' : 'M71 64H85M115 64H129'} fill="none" stroke="#37261f" strokeWidth="3"/> :
          <g fill="#30221e"><circle cx="78" cy="68" r="5"/><circle cx="122" cy="68" r="5"/></g>}
        <ellipse cx="100" cy="80" rx={capy ? 11 : 5} ry="4" fill="#392723"/>
        <path d="M91 88Q96 93 100 87Q104 93 109 88" fill="none" stroke="#392723" strokeWidth="2"/>
        {happy && <path d="M157 38C121 16 151 6 157 20C164 6 193 16 157 38" fill="var(--accent-main)" />}
      </g>
    </svg>
  );
}

export function TinyBreakPetLab({ lang }: Props) {
  const zh = lang === 'zh';
  const [id, setId] = useState(0);
  const [scores, setScores] = useState([42, 42, 42]);
  const [happy, setHappy] = useState(false);
  useEffect(() => {
    if (!happy) return;
    const timer = window.setTimeout(() => setHappy(false), 1300);
    return () => window.clearTimeout(timer);
  }, [happy, scores]);
  const pet = () => {
    setScores(prev => prev.map((score, i) => score + Number(i === id)));
    setHappy(true);
    soundEngine.playConfirm();
  };
  return (
    <div className="creative-lab creative-pets">
      <button className="creative-pet" onClick={pet} aria-label={(zh ? '摸摸' : 'Pet ') + pets[id][lang]}>
        <Companion id={id} happy={happy} />
      </button>
      <div>
        <div className="creative-tools">
          {pets.map((p, i) => <button key={p.en} aria-pressed={i === id} onClick={() => {
            setId(i);
            setHappy(false);
            soundEngine.playTick(740);
          }}>{p[lang]}</button>)}
        </div>
        <h3 aria-live="polite">{happy ? pets[id].response[lang] : zh ? '点点我，摸摸头' : 'Click to pet me'}</h3>
        <div className="creative-row">
          <span><Heart size={15} /> {zh ? '亲密度' : 'Bond'} · Lv.{Math.floor(scores[id] / 10)}</span>
          <output>{scores[id]} {happy && '+1'}</output>
        </div>
        <div className="creative-bond"><i style={{width: scores[id] % 10 * 10 + '%'}} /></div>
        <p>{zh ? '每隔 45 分钟，记得起身活动一下。' : 'Stretch your legs every 45 minutes.'}</p>
      </div>
    </div>
  );
}
