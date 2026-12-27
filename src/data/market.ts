import data from './market.json';

export type Ticker = keyof typeof data.quotes;
export const { dates, quotes } = data;
export const lastDay = dates.length - 1;
export const tickers = Object.keys(quotes) as Ticker[];

export const names: Record<Ticker, { zh: string; en: string }> = {
  NVDA: { zh: '英伟达', en: 'NVIDIA' },
  AAPL: { zh: '苹果', en: 'Apple' },
  TSLA: { zh: '特斯拉', en: 'Tesla' },
  MSFT: { zh: '微软', en: 'Microsoft' },
  TSM: { zh: '台积电', en: 'TSMC' },
  META: { zh: 'Meta 平台', en: 'Meta Platforms' },
  GOOG: { zh: '谷歌', en: 'Alphabet · Google' },
  QCOM: { zh: '高通', en: 'Qualcomm' },
  ORCL: { zh: '甲骨文', en: 'Oracle' },
  DELL: { zh: '戴尔科技', en: 'Dell' },
  ADBE: { zh: '奥多比', en: 'Adobe' },
  NFLX: { zh: '奈飞', en: 'Netflix' },
};

export function marketRoute(hash: string): Ticker | null {
  const [route, ticker] = hash.split('/');
  if (route !== '#markets') return null;
  return tickers.find(t => t === ticker?.toUpperCase()) ?? 'NVDA';
}

export function dayChange(ticker: Ticker, end: number) {
  const series = quotes[ticker];
  return (series[end][3] / series[end - 1][3] - 1) * 100;
}

export function percent(n: number) {
  return (n > 0 ? '+' : '') + n.toFixed(2) + '%';
}

export function tone(n: number) {
  return n === 0 ? '' : n > 0 ? 'price-up' : 'price-down';
}
