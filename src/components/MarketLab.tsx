import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChartCandlestick, ChartLine, ChevronDown, ChevronLeft, ChevronRight,
  ChevronsRight, GitCompareArrows, History, Pause, Play, Search, Star, X } from 'lucide-react';
import type { Lang } from '../data/portfolioData';
import { Ticker, dates, dayChange, lastDay, names, percent, quotes, tickers, tone } from '../data/market';
import { MarketChart } from './MarketChart';
import { Sparkline } from './MarketStrip';
import './MarketLab.css';

const savesKey = 'yuchen.markets.watchlist.v1';
const windows = [5, 20, 60, 120, 0];
const firstDay = 4;
const mobileLayout = '(max-width: 850px)';

function loadWatchlist(): Ticker[] {
  try {
    const saved = JSON.parse(localStorage.getItem(savesKey) || '[]');
    return Array.isArray(saved) ? tickers.filter(t => saved.includes(t)) : [];
  } catch {
    return [];
  }
}

interface MarketProps {
  lang: Lang;
  ticker: Ticker;
  onSelect: (t: Ticker) => void;
}

export default function MarketLab({ lang, ticker, onSelect }: MarketProps) {
  const zh = lang === 'zh';
  const [saved, setSaved] = useState(loadWatchlist);
  const [canSave, setCanSave] = useState(true);
  const [starsOnly, setStarsOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'line' | 'candles'>('line');
  const [compare, setCompare] = useState<Ticker | ''>('');
  const [period, setPeriod] = useState(60);
  const [day, setDay] = useState(lastDay);
  const [playing, setPlaying] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [mobile, setMobile] = useState(() => matchMedia(mobileLayout).matches);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [inspection, setInspection] = useState<number | null>(null);
  const peer = compare === ticker ? '' : compare;
  const start = period ? Math.max(0, day - period + 1) : 0;
  // Keep the plotted series stable while a finger moves the crosshair.
  const series = useMemo(() => quotes[ticker].slice(start, day + 1), [ticker, start, day]);
  const plotDates = useMemo(() => dates.slice(start, day + 1), [start, day]);
  const comparison = useMemo(() => peer ? quotes[peer].slice(start, day + 1) : undefined, [peer, start, day]);
  const inspecting = mobile && inspection !== null;
  const readDay = inspecting ? Math.min(day, start + inspection) : day;
  const [open, high, low, close, volume] = quotes[ticker][readDay];
  const change = readDay ? dayChange(ticker, readDay) : null;
  const periodChange = (t: Ticker) => percent(100 * (quotes[t][readDay][3] / quotes[t][start][3] - 1));
  const rows = tickers.filter(t => (!starsOnly || saved.includes(t)) &&
    [t, names[t].zh, names[t].en].some(s => s.toLowerCase().includes(query.trim().toLowerCase())));

  useEffect(() => {
    if (!playing) return;
    if (day === lastDay) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setDay(d => Math.min(lastDay, d + 1)), 320);
    return () => window.clearTimeout(timer);
  }, [day, playing]);

  useEffect(() => {
    if (ticker === compare) setCompare('');
  }, [ticker, compare]);

  useEffect(() => {
    const mq = matchMedia(mobileLayout);
    const resize = () => {
      setMobile(mq.matches);
      if (!mq.matches) setPickerOpen(false);
    };
    mq.addEventListener('change', resize);
    return () => mq.removeEventListener('change', resize);
  }, []);

  useLayoutEffect(() => {
    const node = picker.current;
    if (!node || !pickerOpen) return;
    node.showModal();
    // Keep the results in the visible part of the screen with a software keyboard open.
    const viewport = window.visualViewport;
    const fit = () => {
      if (!viewport) return;
      node.style.setProperty('--picker-height', viewport.height + 'px');
      node.style.bottom = Math.max(0, innerHeight - viewport.height - viewport.offsetTop) + 'px';
    };
    fit();
    viewport?.addEventListener('resize', fit);
    viewport?.addEventListener('scroll', fit);
    return () => {
      viewport?.removeEventListener('resize', fit);
      viewport?.removeEventListener('scroll', fit);
      node.close();
    };
  }, [pickerOpen]);

  useLayoutEffect(() => {
    const bar = strip.current;
    const active = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (bar && active) bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
  }, [mobile, ticker]);

  useEffect(() => {
    const box = list.current;
    const item = box?.querySelector<HTMLElement>('[aria-current="true"]');
    if (box && item) box.scrollTop = item.offsetTop - box.clientHeight / 2 + item.clientHeight / 2;
  }, [ticker, starsOnly, query, pickerOpen, mobile]);

  const seek = (index: number) => {
    setPlaying(false);
    setDay(index);
  };

  const choose = (t: Ticker) => {
    onSelect(t);
    if (mobile) {
      setPickerOpen(false);
      setQuery('');
    }
  };

  const starButton = (t: Ticker) => {
    const active = saved.includes(t);
    const label = active ? (zh ? '移出自选' : 'Remove from watchlist') : (zh ? '加入自选' : 'Add to watchlist');
    return (
      <button className="stock-star" title={label} aria-label={t + ' ' + label} aria-pressed={active}
        onClick={() => {
          const next = active ? saved.filter(s => s !== t) : [...saved, t];
          setSaved(next);
          try {
            localStorage.setItem(savesKey, JSON.stringify(next));
            setCanSave(true);
          } catch {
            setCanSave(false);
          }
        }}>
        <Star size={16} fill={active ? 'currentColor' : 'none'}/>
      </button>
    );
  };

  const openPicker = () => {
    setPlaying(false);
    setQuery('');
    setPickerOpen(true);
  };

  const playLabel = playing ? (zh ? '暂停回放' : 'Pause') : (zh ? '播放历史行情' : 'Play history');
  const peerLabel = zh ? '对比证券' : 'Compare stock';
  const switchLabel = zh ? '切换证券' : 'Switch stock';
  const panel = (
    <section className="stock-panel" aria-label={zh ? '证券列表' : 'Securities'}>
      <div className="stock-controls">
        <div className="stock-search">
          <Search size={17}/>
          <input type="search" enterKeyHint="search" autoComplete="off" spellCheck={false} value={query} onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Escape') setQuery('');
              if (e.key === 'Enter' && !e.nativeEvent.isComposing && rows.length) {
                e.currentTarget.blur();
                choose(rows[0]);
              }
            }}
            placeholder={zh ? '搜索代码或公司名称' : 'Search ticker or company'}
            aria-label={zh ? '搜索证券' : 'Search stocks'} />
          {query && <button onClick={() => setQuery('')} aria-label={zh ? '清空搜索' : 'Clear search'}><X size={15}/></button>}
        </div>
        <div className="stock-tabs">
          <button aria-pressed={!starsOnly} onClick={() => setStarsOnly(false)}>{zh ? '全部' : 'All'} <small>{tickers.length}</small></button>
          <button aria-pressed={starsOnly} onClick={() => setStarsOnly(true)}>{zh ? '自选' : 'Watchlist'} <small>{saved.length}</small></button>
          <span>{zh ? '收盘 / 日涨跌' : 'Close / Day'}</span>
        </div>
      </div>
      <div className="stock-list" ref={list}>
        {rows.map(t => {
          const delta = dayChange(t, day);
          return (
            <div key={t} className="stock-row" aria-current={t === ticker}>
              {starButton(t)}
              <button className="stock-item" title={zh ? '收盘价（美元） · 日涨跌幅 · 最多 20 日走势' : 'USD close · daily change · up to 20 days'} onClick={() => choose(t)} aria-pressed={t === ticker}>
                <span><b>{t}</b><small>{names[t][lang]}</small></span>
                <span className={tone(delta)}><Sparkline ticker={t} end={day}/></span>
                <span><b>{quotes[t][day][3].toFixed(2)}</b><small className={tone(delta)}>{percent(delta)}</small></span>
              </button>
            </div>
          );
        })}
        {!rows.length && <div className="market-empty" role="status">
          {starsOnly && saved.length === 0
            ? (zh ? '点击星标，把证券加入自选。' : 'Use the star to add stocks to your watchlist.')
            : (zh ? '没有匹配的证券' : 'No matching stocks')}
          <button onClick={() => { setStarsOnly(false); setQuery(''); }}>{zh ? '查看全部' : 'View all'}</button>
        </div>}
      </div>
      {!canSave && <p role="status">{zh ? '本次自选仅在当前页面有效。' : 'Watchlist changes only apply until you leave.'}</p>}
    </section>
  );

  return (
    <div className="market-lab folio-width">
      <div className="market-title">
        <a className="nav-icon" href="#workcell" aria-label={zh ? '返回首页' : 'Back home'}><ArrowLeft size={20}/></a>
        <h1>{zh ? '证券库' : 'Market Lab'}</h1>
        {zh && <span className="folio-index">MARKET LAB</span>}
        <span className="market-date"><History size={15}/><span>{zh ? '历史快照 ·' : 'Snapshot ·'}</span>{dates[day]}</span>
      </div>
      {mobile && <div className="ticker-nav">
        <button className="ticker-search" onClick={openPicker} aria-haspopup="dialog" aria-label={switchLabel}>
          <Search size={17}/>{zh ? '选股' : 'Find'}
        </button>
        <div ref={strip} role="group" aria-label={zh ? '快捷切换证券' : 'Quick stock selection'}>
          {tickers.map(t => <button key={t} onClick={() => choose(t)} aria-pressed={ticker === t}>{t}</button>)}
        </div>
      </div>}
      <div className="market-layout">
        {mobile ? (
          <dialog ref={picker} className="market-picker" aria-label={switchLabel}
            onCancel={e => { e.preventDefault(); setPickerOpen(false); }}
            onClick={e => { if (e.target === e.currentTarget) setPickerOpen(false); }}>
            <header>
              <h2>{switchLabel}</h2>
              <button aria-label={zh ? '关闭证券列表' : 'Close stock list'} onClick={() => setPickerOpen(false)}><X size={20}/></button>
            </header>
            {panel}
          </dialog>
        ) : panel}

        <section className="stock-detail" aria-label={zh ? '行情详情' : 'Chart and prices'}>
          <div className="stock-summary">
            <div className="stock-name"><h2>{ticker}</h2><span>{names[ticker][lang]}</span>{starButton(ticker)}</div>
            <label className="compare-select">
              <GitCompareArrows size={16}/>
              {peer || (zh ? '添加对比' : 'Compare')}
              <ChevronDown size={14}/>
              <select aria-label={peerLabel} value={peer} onChange={e => {
                setCompare(e.target.value as Ticker | '');
                setMode('line');
              }}>
                <option value="">{peer ? (zh ? '取消对比' : 'Clear comparison') : peerLabel}</option>
                {tickers.filter(t => t !== ticker).map(t => <option key={t} value={t}>{t} · {names[t][lang]}</option>)}
              </select>
            </label>
          </div>
          <div className="stock-quote">
            <strong>{close.toFixed(2)}</strong> USD
            {change !== null && <span className={tone(change)}>{percent(change)}</span>}
            {inspecting ? <time>{dates[readDay].slice(5).replace('-', '/')}</time> : <small>{zh ? '日涨跌' : 'Day'}</small>}
          </div>

          <div className="chart-controls">
            <div className="range-buttons" aria-label={zh ? '交易日范围' : 'Trading days'}>
              {windows.map(n => <button key={n} aria-pressed={period === n}
                onClick={() => setPeriod(n)}>{n ? n + (zh ? '日' : 'D') : (zh ? '全部' : 'All')}</button>)}
            </div>
            <div className="chart-modes">
              <button aria-label={zh ? '走势线' : 'Line chart'} title={zh ? '走势线' : 'Line chart'}
                aria-pressed={mode === 'line'} onClick={() => setMode('line')}><ChartLine size={17}/></button>
              <button aria-label={zh ? 'K 线' : 'Candlesticks'} title={peer ? (zh ? '退出对比，查看 K 线' : 'End comparison and show candles') : (zh ? 'K 线' : 'Candlesticks')}
                aria-pressed={mode === 'candles'} onClick={() => { setCompare(''); setMode('candles'); }}><ChartCandlestick size={17}/></button>
            </div>
          </div>
          <div className="chart-legend">
            <span>{inspecting ? (zh ? '至所选日' : 'To date') : (zh ? '区间涨跌' : 'Period')}{period > series.length && (' · ' + series.length + (zh ? '日' : 'D'))}</span>
            <b>{ticker} {periodChange(ticker)}</b>
            {peer && <button onClick={() => setCompare('')} aria-label={zh ? '取消对比' : 'Clear comparison'}>
              {peer} {periodChange(peer)} <X size={13}/>
            </button>}
            <small>{dates[start]} — {dates[day]}</small>
          </div>
          <div className="chart-space">
            <MarketChart lang={lang} symbol={ticker} quotes={series} mode={mode}
              dates={plotDates} compareSymbol={peer || undefined} comparison={comparison}
              onInspect={mobile ? setInspection : undefined} onScrub={() => setPlaying(false)}/>
          </div>

          <dl className="daily-data" data-inspecting={inspecting}>
            <div><dt>{zh ? '开盘' : 'Open'}</dt><dd>{open.toFixed(2)}</dd></div>
            <div><dt>{zh ? '最高' : 'High'}</dt><dd>{high.toFixed(2)}</dd></div>
            <div><dt>{zh ? '最低' : 'Low'}</dt><dd>{low.toFixed(2)}</dd></div>
            <div><dt>{zh ? '成交量' : 'Volume'}</dt><dd>{volume.toLocaleString('en-US')}</dd></div>
          </dl>
          <div className="market-player">
            <button className="play-market" title={playLabel} aria-label={playLabel} onClick={() => {
              if (day === lastDay) setDay(Math.max(firstDay, lastDay - (period || lastDay) + 1));
              setPlaying(!playing);
            }}>{playing ? <Pause size={15} fill="currentColor"/> : <Play size={15} fill="currentColor"/>}</button>
            <button disabled={day <= firstDay} onClick={() => seek(day - 1)} aria-label={zh ? '上一交易日' : 'Previous day'}><ChevronLeft size={17}/></button>
            <input type="range" min={firstDay} max={lastDay} value={day} onChange={e => seek(Number(e.target.value))}
              aria-label={zh ? '历史回放日期' : 'Playback date'} aria-valuetext={dates[day]}/>
            <button disabled={day === lastDay} onClick={() => seek(day + 1)} aria-label={zh ? '下一交易日' : 'Next day'}><ChevronRight size={17}/></button>
            <button disabled={day === lastDay} onClick={() => seek(lastDay)} title={zh ? '回到最后一日' : 'Jump to end'}
              aria-label={zh ? '回到最后一日' : 'Jump to end'}><ChevronsRight size={17}/></button>
            <time dateTime={dates[day]}>{dates[day]}</time>
          </div>
        </section>
      </div>
      <div className="market-source">
        <p>{zh ? '美股历史日线，非实时行情。区间涨跌幅按首尾收盘价计算，成交量对应主图证券。' :
          'Historical US prices, not live. Period change uses first and last closes. Volume is for the primary stock.'}</p>
        <a target="_blank" rel="noreferrer" href="https://github.com/Pubmarks/datasets">
          {zh ? '数据来源' : 'Source'} · Pubmarks <ArrowUpRight size={13}/>
        </a>
      </div>
    </div>
  );
}
