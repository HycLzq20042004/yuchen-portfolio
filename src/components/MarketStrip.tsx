import { ArrowUpRight, ChartNoAxesCombined, ChevronRight } from 'lucide-react';
import { dates, dayChange, lastDay, percent, quotes, Ticker, tone } from '../data/market';
import type { Lang } from '../data/portfolioData';

export function Sparkline({ ticker, end }: { ticker: Ticker; end: number }) {
  const points = quotes[ticker].slice(Math.max(0, end - 19), end + 1).map(row => row[3]);
  const min = Math.min(...points);
  const span = Math.max(...points) - min || 1;
  return (
    <svg className="sparkline" viewBox="0 0 84 30" fill="none" aria-hidden="true">
      <polyline stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"
        points={points.map((v, i) => (1 + i * 82 / (points.length - 1)) + ',' + (27 - 24 * (v - min) / span)).join(' ')} />
    </svg>
  );
}

const preview: Ticker[] = ['NVDA', 'TSLA', 'AAPL', 'MSFT'];

export function MarketStrip({ lang }: { lang: Lang }) {
  const zh = lang === 'zh';
  return (
    <aside className="market-strip" aria-label={zh ? '证券库历史快照' : 'Market snapshot'}>
      <div className="folio-width strip-inner">
        <a className="strip-heading" href="#markets">
          <span><ChartNoAxesCombined size={18}/>{zh ? '证券库' : 'Markets'}<ArrowUpRight size={15}/></span>
          <small>{zh ? '历史收盘' : 'Close'} · {dates[lastDay]}</small>
        </a>
        <div className="strip-prices">
          {preview.map(t => {
            const delta = dayChange(t, lastDay);
            return (
              <a key={t} href={'#markets/' + t} className={'strip-stock ' + tone(delta)}
                title={zh ? '收盘价（美元） · 日涨跌幅 · 20 日走势' : 'USD close · daily change · 20-day trend'}>
                <div><b>{t}</b><strong>{quotes[t][lastDay][3].toFixed(2)}</strong><span>{percent(delta)}</span></div>
                <Sparkline ticker={t} end={lastDay} />
              </a>
            );
          })}
        </div>
        <a className="strip-all" href="#markets" aria-label={zh ? '查看全部证券' : 'View all stocks'}>
          <ChevronRight size={19}/>
        </a>
      </div>
    </aside>
  );
}
