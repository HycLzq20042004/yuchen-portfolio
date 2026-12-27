import { useEffect, useRef } from 'react';
import { ArrowDownRight, ChartCandlestick, Play } from 'lucide-react';
import { Lang, PROFILE } from '../data/portfolioData';
import { soundEngine } from '../utils/sound';

const hongKongTime = new Intl.DateTimeFormat('en-GB', { timeStyle: 'medium', timeZone: 'Asia/Hong_Kong' });

function LocalTime() {
  const ref = useRef<HTMLTimeElement>(null);
  useEffect(() => {
    const tick = () => {
      if (ref.current) ref.current.textContent = hongKongTime.format(new Date());
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <time ref={ref} />;
}

export function PortfolioIntro({ lang, onSimulate }: { lang: Lang; onSimulate: () => void }) {
  const zh = lang === 'zh';
  return (
    <section id="workcell" className="portfolio-intro">
      <div className="intro-art">
        <img width="1536" height="1024" src="./assets/dual-arms.webp" fetchPriority="high"
          alt={zh ? '两只机械臂在空中交接一枚橙色晶体的概念图' : 'Concept rendering of two grippers passing an orange crystal'} />
      </div>
      <div className="folio-width intro-grid">
        <div className="intro-copy">
          <div className="intro-locale"><span className="status-light" />HONG KONG <i/> <LocalTime /> HKT</div>
          <h1>
            {zh ? PROFILE.nameZh : PROFILE.nameEn}<span>.</span>
            <small>{zh ? PROFILE.nameEn : PROFILE.nameZh}</small>
          </h1>
          <div className="intro-bio">
            {zh ? <>
              <p>香港大学电子工程本科生，研究机器人与具身智能。</p>
              <p>我在仿真里教机器人叠衣服，也做游戏和交互工具。</p>
            </> : <p>I study electronic engineering at HKU. I teach robot arms to fold clothes in simulation. I also make games and interactive tools.</p>}
          </div>
          <div className="intro-actions">
            <a href="#projects" className="folio-btn primary" onClick={() => soundEngine.playConfirm()}>
              {zh ? '探索项目' : 'View projects'} <ArrowDownRight size={18}/>
            </a>
            <a href="#markets" className="folio-btn" onClick={() => soundEngine.playTick(720)}>
              <ChartCandlestick size={18}/>{zh ? '证券库' : 'Markets'}
            </a>
          </div>
        </div>
        <button className="simulation-link" onClick={onSimulate}>
          <span><Play size={15} fill="currentColor"/></span>
          {zh ? '进入双臂仿真' : 'Launch simulation'}
        </button>
      </div>
    </section>
  );
}
