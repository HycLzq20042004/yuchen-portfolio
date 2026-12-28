import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import './MarketChart.css';

export type ChartInspection = { index: number; locked: boolean; anchor?: number } | null;

interface MarketChartProps {
  lang: 'zh' | 'en';
  dates: string[];
  quotes: number[][];
  comparison?: number[][];
  symbol: string;
  compareSymbol?: string;
  mode: 'line' | 'candles';
  mobile: boolean;
  playing: boolean;
  inspection: ChartInspection;
  onInspect: (selection: ChartInspection) => void;
  onScrub: () => void;
}

const primary = 'var(--accent-main, #ff793d)';
const secondary = 'var(--peer)';
const candleColor = (q: number[]) => q[3] >= q[0] ? '#52d4a0' : '#fa7974';
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const percent = (n: number) => `${n >= 0.005 ? '+' : ''}${n.toFixed(2)}%`;
const price = (n: number) => '$' + n.toFixed(2);
const volumeFormat = new Intl.NumberFormat('en-US');

function plotLayout(width: number, height: number, quotes: number[][], comparison: number[][] | undefined, candles: boolean) {
  const values = (rows: number[][]) => rows.map(q => comparison ? (q[3] / rows[0][3] - 1) * 100 : q[3]);
  const first = values(quotes);
  const second = comparison && values(comparison);
  const all = candles ? quotes.flatMap(q => [q[1], q[2]]) : first.concat(second ?? []);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const pad = (max - min) * 0.09 || Math.max(0.01, Math.abs(min) * 0.01);
  const domain = max - min + 2 * pad;
  const axisY = height - 24;
  const volumeH = Math.min(42, axisY * 0.18);
  const maxVolume = Math.max(1, ...quotes.map(q => q[4]));
  const chartH = axisY - volumeH - 12;
  const axisW = Math.max(50, Math.max(...[min, max].map(n => (comparison ? percent(n) : n.toFixed(2)).length)) * 6.5 + 11);
  const left = 3;
  const right = width - axisW - 7;
  const inset = Math.min(11, (right - left) / (2 * quotes.length));
  const start = left + inset;
  const dx = (right - left - 2 * inset) / Math.max(1, quotes.length - 1);
  const x = (i: number) => start + dx * i;
  const y = (n: number) => 5 + chartH * (max + pad - n) / domain;
  const indexAt = (pos: number) => clamp(Math.round((pos - start) / dx), 0, quotes.length - 1);
  const path = (series: number[]) => series.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(2)} ${y(v).toFixed(2)}`).join('');

  // Round ticks independently of the data bounds, preserving the visible high and low.
  const ideal = domain / Math.max(3, chartH / 42);
  const factor = 10 ** Math.floor(Math.log10(ideal));
  const step = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find(n => n * factor >= ideal * 0.9)! * factor;
  const ticks: number[] = [];
  for (let i = Math.ceil((min - pad) / step); i <= Math.floor((max + pad) / step); i++) ticks.push(i * step);
  const last = first.length - 1;
  const markers = [{ value: first[last], fill: candles ? candleColor(quotes[last]) : primary, cy: y(first[last]) }];
  if (second) {
    markers.push({ value: second[last], fill: secondary, cy: y(second[last]) });
    if (Math.abs(markers[0].cy - markers[1].cy) < 21) {
      const center = clamp((markers[0].cy + markers[1].cy) / 2, 21, chartH - 11);
      const offset = markers[0].cy <= markers[1].cy ? -10.5 : 10.5;
      markers[0].cy = center + offset;
      markers[1].cy = center - offset;
    }
  }
  return { first, second, x, y, dx, indexAt, path, axisY, axisW, right, chartH, volumeH, maxVolume, ticks, markers, last };
}

export function MarketChart({ lang, dates, quotes, comparison, symbol, compareSymbol = lang === 'zh' ? '对比' : 'Peer', mode, mobile, playing, inspection, onInspect, onScrub }: MarketChartProps) {
  const container = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const drag = useRef<{ pointer: number; anchor: number; unpin: boolean } | null>(null);
  const cursor = inspection?.index ?? null;
  useLayoutEffect(() => {
    drag.current = null;
    onInspect(null);
  }, [dates, mobile, onInspect]);
  const gradient = 'mc-fill-' + useId().replace(/[^a-z0-9]/gi, '');
  const { width, height } = size;
  const zh = lang === 'zh';
  const candles = mode === 'candles' && !comparison;
  useLayoutEffect(() => {
    const el = container.current!;
    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      setSize(prev => prev.width === w && prev.height === h ? prev : { width: w, height: h });
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const plot = useMemo(() => width > 120 && height > 90 && quotes.length
    ? plotLayout(width, height, quotes, comparison, candles) : null, [width, height, quotes, comparison, candles]);

  // Pointer movement only needs to update the readout, not rebuild every candle.
  const series = useMemo(() => {
    if (!plot) return null;
    const { first, second, x, y, dx, path, axisY, right, chartH, volumeH, maxVolume, ticks, last } = plot;
    const barW = clamp(dx * 0.68, 0.75, 16);
    const line = path(first);
    return <>
      <defs>
        <linearGradient id={gradient} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={primary} stopOpacity=".28" />
          <stop offset="1" stopColor={primary} stopOpacity=".008" />
        </linearGradient>
      </defs>
      {ticks.map(t => <line key={t} x1={0} x2={right} y1={y(t)} y2={y(t)} stroke="#c2c8d3"
        strokeDasharray="3 4" opacity={second && t === 0 ? 0.43 : 0.15} />)}
      {quotes.map((q, i) => {
        const vol = q[4] / maxVolume * volumeH;
        return <g key={i} fill={candleColor(q)}>
          <rect x={x(i) - barW / 2} y={axisY - vol} width={barW} height={vol} opacity=".42" />
          {candles && <>
            <line x1={x(i)} x2={x(i)} y1={y(q[1])} y2={y(q[2])} stroke={candleColor(q)} strokeWidth={Math.min(1.15, barW)} />
            <rect x={x(i) - barW / 2} y={y(Math.max(q[0], q[3]))} width={barW} height={Math.max(1, Math.abs(y(q[0]) - y(q[3])))} />
          </>}
        </g>;
      })}
      {!candles && <>
        {!second && <path d={`${line} L${x(last)} ${chartH + 5} H${x(0)} Z`} fill={`url(#${gradient})`} />}
        {second && <path d={path(second)} fill="none" stroke={secondary} strokeWidth="1.8" strokeDasharray="5 3" strokeLinejoin="round" />}
        <path d={line} fill="none" stroke={primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>}
      <line y1={axisY} y2={axisY} x1={0} x2={right} stroke="#ffffff" opacity=".13" />
    </>;
  }, [plot, quotes, candles, gradient]);

  if (!plot) return <div className="mc-chart" ref={container} />;
  const { first, second, x, y, axisY, axisW, right, ticks, markers, last } = plot;
  const idx = cursor === null ? last : clamp(cursor, 0, last);
  const anchor = inspection?.anchor;
  const boundary = anchor !== undefined && anchor !== idx ? x(clamp(anchor, 0, last)) : null;
  const cx = x(idx);
  const cy = y(first[idx]);
  const q = quotes[idx];
  const volume = volumeFormat.format(q[4]);
  const labels = zh ? ['开盘', '最高', '最低', '收盘', '成交量'] : ['Open', 'High', 'Low', 'Close', 'Volume'];
  const description = second && comparison
    ? `${symbol} ${price(q[3])} ${percent(first[idx])}, ${compareSymbol} ${price(comparison[idx][3])} ${percent(second[idx])}`
    : labels.slice(0, 4).map((s, i) => s + ' ' + price(q[i])).join(', ');
  const dateX = clamp(cx, 39, right - 39);
  const otherDate = boundary === null ? null : clamp(boundary, 39, right - 39);
  const drawOtherDate = otherDate !== null && Math.abs(otherDate - dateX) > 82;
  const longRange = dates.length > 180;
  const dateCount = Math.min(quotes.length, clamp(Math.floor(right / 66), 2, 8));
  const inspect = (e: PointerEvent<HTMLDivElement>) => {
    if (!e.isPrimary || (e.type === 'pointerdown' && e.button !== 0)) return;
    const start = e.type === 'pointerdown';
    const held = drag.current?.pointer === e.pointerId ? drag.current : null;
    if (!start && !held && (mobile || playing || inspection?.locked || e.pointerType !== 'mouse')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const next = plot.indexAt((e.clientX - rect.left) * width / rect.width);
    if (start) {
      onScrub();
      e.currentTarget.focus({ preventScroll: true });
      e.currentTarget.setPointerCapture(e.pointerId);
      drag.current = { pointer: e.pointerId, anchor: next, unpin: !!inspection?.locked && cursor === next && boundary === null };
      onInspect({ index: next, locked: true });
    } else if (held) {
      if (held.anchor !== next) held.unpin = false;
      if (e.type === 'pointerup' && held.unpin) onInspect(null);
      else if (cursor !== next) onInspect({ index: next, locked: true, anchor: mobile ? undefined : held.anchor });
      if (e.type === 'pointerup') drag.current = null;
    } else if (cursor !== next) {
      onInspect({ index: next, locked: false });
    }
  };
  const navigate = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.altKey || e.metaKey || e.nativeEvent.isComposing) return;
    const targets: Record<string, number> = {
      ArrowRight: idx + 1, ArrowUp: idx + 1, ArrowLeft: idx - 1, ArrowDown: idx - 1,
      Home: 0, End: last, PageUp: idx + 5, PageDown: idx - 5,
    };
    if (e.key === 'Escape') {
      drag.current = null;
      onInspect(null);
    }
    else if (Object.hasOwn(targets, e.key)) {
      e.preventDefault();
      onScrub();
      const origin = !mobile && e.shiftKey ? anchor ?? idx : undefined;
      onInspect({ index: clamp(targets[e.key], 0, last), locked: true, anchor: origin });
    }
  };

  return (
    <div ref={container} className="mc-chart" tabIndex={0} role="slider"
      aria-label={zh ? `${symbol} 历史行情，按左右方向键查看各交易日` : `${symbol} history, use arrow keys to inspect trading days`}
      aria-valuemin={1} aria-valuemax={last + 1} aria-valuenow={idx + 1}
      aria-valuetext={`${dates[idx]}, ${description}, ${labels[4]} ${volume}`}
      aria-description={mobile ? undefined : (zh ? '按住 Shift 并按左右键测量区间，Esc 清除。' : 'Shift and arrows measure a range. Escape clears the selection.')}
      onKeyDown={navigate} onFocus={e => {
        if (!inspection && !playing && e.currentTarget.matches(':focus-visible')) onInspect({ index: last, locked: false });
      }}
      onBlur={() => { if (!inspection?.locked || mobile) onInspect(null); }}
      onPointerDown={inspect} onPointerMove={inspect} onPointerUp={inspect}
      onPointerLeave={() => { if (!inspection?.locked && !drag.current) onInspect(null); }}
      onPointerCancel={() => { drag.current = null; onInspect(null); }}
      onLostPointerCapture={() => { drag.current = null; }}>
      <svg width={width} height={height} aria-hidden="true">
        {series}
        {boundary !== null && <g fill={primary}>
          <rect x={Math.min(cx, boundary)} y="0" width={Math.abs(cx - boundary)} height={axisY} opacity=".13" />
          <path d={`M${boundary} 0 V${axisY} M${cx} 0 V${axisY}`} stroke={primary} />
        </g>}
        {Array.from({ length: dateCount }, (_, i) => {
          const day = Math.round(i * last / (dateCount - 1));
          const half = longRange ? 24 : 17;
          const center = clamp(x(day), half, right - half);
          if (cursor !== null && Math.abs(center - dateX) < half + 44) return null;
          if (drawOtherDate && Math.abs(center - otherDate) < half + 44) return null;
          return <text key={day} x={center} y={axisY + 17} textAnchor="middle">
            {longRange ? dates[day].slice(0, 7) : dates[day].slice(5).replace('-', '/')}
          </text>;
        })}
        {ticks.map(t => markers.every(m => Math.abs(m.cy - y(t)) > 17) &&
          <text key={t} x={width - 4} y={y(t) + 3.5} textAnchor="end">{second ? +t.toFixed(2) + '%' : t.toFixed(2)}</text>)}
        {markers.map(({ value, cy: tagY, fill }, i) =>
          <g key={i}>
            <path d={`M0 ${y(value)} H${x(last)} L${width - axisW} ${tagY}`} stroke={fill} strokeDasharray="3 4" opacity=".55" fill="none" />
            {!candles && <circle cx={x(last)} cy={y(value)} r="3.2" stroke="#101113" strokeWidth="1.2" fill={fill} />}
            <rect x={width - axisW} y={tagY - 9} width={axisW} height="18" rx="3" fill={fill} />
            <text x={width - axisW / 2} y={tagY + 3.5} textAnchor="middle" fill="#101113" fontWeight="700">
              {second ? percent(value) : value.toFixed(2)}
            </text>
          </g>
        )}
        {cursor !== null && <>
          <path d={`M${cx} 0 V${axisY} M0 ${cy} H${right}`} stroke="#e7ecf4" opacity=".62" strokeDasharray="4 3" fill="none" />
          <circle cx={cx} cy={cy} r="4" fill={candles ? candleColor(q) : primary} stroke="#fff" strokeWidth="1.5" />
          {second && <circle cx={cx} cy={y(second[idx])} r="4" fill={secondary} stroke="#fff" strokeWidth="1.5" />}
          {drawOtherDate && anchor !== undefined && <>
            <rect x={otherDate - 39} y={axisY + 3} width="78" height="20" rx="3" fill="#35383e" />
            <text x={otherDate} y={axisY + 17} fill="#fff" textAnchor="middle">{dates[anchor]}</text>
          </>}
          <rect x={dateX - 39} y={axisY + 3} width="78" height="20" rx="3" fill="#35383e" />
          <text x={dateX} y={axisY + 17} fill="#fff" textAnchor="middle">{dates[idx]}</text>
        </>}
      </svg>
    </div>
  );
}
