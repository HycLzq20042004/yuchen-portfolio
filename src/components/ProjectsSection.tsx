import { flushSync } from 'react-dom';
import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Play, Box, Check, GitBranch, Moon, Plane, Search, X, Github, Globe, LayoutGrid, List } from 'lucide-react';
import { Lang, ProjectCategory, ProjectItem, PROJECTS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { soundEngine } from '../utils/sound';

import './ProjectCovers.css';

interface ProjectsSectionProps {
  lang: Lang;
  highlightedIds?: string[];
  onSelectProject: (p: ProjectItem, view?: 'overview' | 'lab' | 'simulation') => void;
}

function CoverArt({ id }: { id: string }) {
  if (id === 'chartqa-lora') {
    return <>
      <text x="24" y="31" fontSize="16" fontWeight="600">ChartQA</text>
      <text className="art-label" x="345" y="31" textAnchor="end">Accuracy (%)</text>
      {[75, 80, 85].map(t => <g key={t} transform={'translate(' + (89 + (t - 75) * 19) + ' 0)'}>
        <line y1="49" y2="159" stroke="#ffffff35" strokeDasharray="3 4"/>
        <text y="178" textAnchor="middle" className="art-label">{t}</text>
      </g>)}
      {[76.48, 82.72, 83.24, 83.04].map((score, i) =>
        <g key={score} transform={'translate(0 ' + (60 + 29*i) + ')'} fill={i === 2 ? 'var(--accent-main)' : '#cbcdd1'}>
          <text x="24" y="4" fontSize="12">{i ? 'Exp ' + i : 'Base'}</text>
          <rect x="89" y="-7" width={(score - 75)*19} height="14" rx="3"/>
          <text x="345" y="5" textAnchor="end" fontFamily="var(--mono)" fontSize="14">{score.toFixed(2)}</text>
        </g>)}
    </>;
  }

  if (id === 'agentscope-fyp') {
    // Project folders spread over a tilted globe, with one selected branch.
    const paths = [
      'M188 100L133 61L150 33 M133 61L95 84L111 131L163 160L188 100',
      'M133 61L178 74L188 100L145 118L111 131 M145 118L95 84 M133 61L145 118',
      'M188 100L213 51L247 37 M213 51L178 74L150 33L217 14L213 51',
      'M238 132L213 160L163 160L184 186L213 160 M238 132L286 95',
      'M188 100L238 132L286 129 M238 132L228 86L286 95 M188 100L228 86L247 37',
    ];
    return <g>
      <g transform="rotate(-18 188 100)" stroke="#fff" strokeOpacity="0.18" fill="none">
        <circle cx="188" cy="100" r="90"/>
        {[30,61,80].map(r => <g key={r}>
          <ellipse cx="188" cy="100" rx={r} ry="90"/>
          <ellipse cx="188" cy="100" rx="90" ry={r}/>
        </g>)}
        <ellipse cx="188" cy="100" rx="154" ry="34" strokeDasharray="4 4"/>
      </g>
      {paths.map((d,i) => <path key={d} stroke={i === 4 ? 'var(--accent-main)' : '#ccced2'} strokeWidth={i === 4 ? 2.5 : 1.2} fill="none" d={d}/>)}
      {[[133,61],[150,33],[95,84],[111,131],[163,160],[178,74],[145,118],[213,51],[217,14],[213,160],[184,186],
        [247,37],[238,132],[286,129],[228,86],[286,95],[188,100]].map(([x,y],i) =>
          <circle key={i} cx={x} cy={y} r={i === 16 ? 10 : i % 3 === 0 ? 6 : 4} fill={i < 11 ? '#ededec' : 'var(--accent-main)'} stroke="#17181a" strokeWidth="2"/>)}
    </g>;
  }

  if (id === 'piper-reach') {
    return <g fill="none" strokeLinecap="round" transform="translate(18 -8)">
      {[0,1,2,3].map(i => <g key={i} opacity={i === 3 ? 1 : .16 + .14*i}>
        <path d={'M86 169L' + (55+22*i) + ' ' + (90-12*i) + 'L' + (147+22*i) + ' ' + (42+9*i)}
          stroke="#ddd" strokeWidth="17"/>
        <circle cx={55+22*i} cy={90-12*i} r="10" fill="#292a30" stroke="white" strokeWidth="6"/>
      </g>)}
      <path d="M47 180H125 M77 173H97" stroke="#eee" strokeWidth="10"/>
      <path d="M207 69L234 89L248 76 M207 69L231 43L249 54" stroke="white" strokeWidth="7"/>
      <path d="M250 65H307 M278 38V90" stroke="var(--accent-main)" strokeWidth="1.5"/>
      <circle cx="278" cy="65" r="17" fill="var(--accent-main)" fillOpacity=".35" stroke="var(--accent-main)" strokeWidth="2"/>
      <path d="M147 42Q251 27 278 65" stroke="var(--accent-main)" strokeWidth="2" strokeDasharray="3 6"/>
    </g>;
  }

  if (id === 'la-vitrine') {
    return <>
      {[0,1,2].map(i => <g key={i} transform={'translate(' + (45 + i*105) + ' 22)'} stroke={i === 1 ? 'var(--accent-main)' : '#bfc0c2'} strokeWidth="2">
        <path d="M21 52V36a15 15 0 1 1 30 0v16" fill="none"/>
        <path d={['M5 41H67L72 100H0Z','M1 42H71V99H1Z','M2 42H70Q80 93 36 99Q-8 93 2 42Z'][i]} fill={i === 1 ? 'var(--accent-main)' : '#252629'} fillOpacity=".7" />
        <path d="M5 46L36 67L67 46" fill="none"/>
        <rect x="31" y="63" width="10" height="6" rx="2" fill="white"/>
      </g>)}
      <path d="M37 154H335" stroke="#939395"/>
      {Array.from({length:31},(_,i)=><path key={i} d={'M'+(37+9.93*i)+' 154v'+(i%5 ? 5 : 12)} stroke="#aaa"/>)}
      <circle cx="186" cy="154" r="7" fill="var(--accent-main)"/>
    </>;
  }

  if (id === 'blackboard') {
    return <g fill="none" strokeLinecap="round" strokeWidth="3">
      <path d="M43 104C81 66 97 44 99 58S55 145 99 111S149 45 145 68S112 142 175 108S236 27 211 51S151 159 245 108Q287 80 296 65M83 148Q184 122 258 138" stroke="#eee"/>
      <path d="M85 159Q183 135 265 148 M277 49L275 27 M292 57L308 32 M309 68L335 60" stroke="var(--accent-main)"/>
      <rect x="283" y="159" width="51" height="10" rx="3" fill="var(--accent-main)" transform="rotate(-16 283 159)"/>
    </g>;
  }

  if (id === 'apocalypse-godot') {
    return <g>
      <circle cx="235" cy="98" r="60" fill="var(--accent-main)"/>
      {[[120,'#47484a'],[148,'#313234'],[170,'#202022']].map(([base,color]) => (
        <g key={base} fill={String(color)}>
          {Array.from({length:47},(_,i) => <rect key={i} x={i*8} y={Number(base)+Math.round(5*Math.sin(i*.21+Number(base)))*6} width="8.1" height="120"/>)}
        </g>
      ))}
      <g fill="#111214">
        {[35,86,299,325].map(x => <path key={x} transform={'translate('+x+' '+(x%11*4)+')'} d="M0 172V90h-18l12-18h-6L4 42l16 30h-6l12 18H8v82Z"/>)}
        <path d="M119 174L170 97H223L269 174Z"/>
      </g>
      <path d="M147 174L171 121L189 174Z" fill="var(--accent-main)" opacity=".7"/>
    </g>;
  }

  if (id === 'memory-journal-suite') {
    return <>{[-12,11].map((a,i) => <g key={a} transform={'translate(' + (66+104*i) + ' 27) rotate(' + a + ' 63 72)'}>
      <rect width="126" height="145" rx="3" fill="#e1ddd4" stroke="#202125"/>
      <rect width="107" height="104" x="10" y="10" fill={i ? '#38393c' : '#18191b'}/>
      <circle cx={i ? 79 : 46} cy="43" r="20" fill="var(--accent-main)"/>
      <path d="M10 83L41 62L65 78L89 58L117 87V114H10Z" fill="#858687"/>
      <path d="M10 80Q61 107 117 71V114H10Z" fill="#222325"/>
      <path d="M17 132Q58 123 75 130" stroke="#555" strokeWidth="2" fill="none"/>
    </g>)}</>;
  }

  const labels: Record<string, string[]> = {
    'harness-lab': ['Codex', 'OpenCode', 'CLI'],
    'codex-nightshift': ['Schedule', 'Run', 'Review'],
    'dont-forget': ['Passport', 'Boarding pass', 'Luggage'],
    'quickshelf': ['Alt + Q', 'Notes', 'Services'],
  };
  const icons = { 'harness-lab': GitBranch, 'codex-nightshift': Moon, 'dont-forget': Plane, quickshelf: Search };
  const Icon = icons[id as keyof typeof icons] ?? Box;
  return <>
    <Icon x="49" y="60" width="79" height="79" stroke="var(--accent-main)" strokeWidth={1.25}/>
    {(labels[id] ?? []).map((name,i) => (
      <g key={name} transform={'translate(159 ' + (34+46*i) + ')'}>
        <rect width="175" height="38" rx="9" fill={i === 1 ? 'var(--accent-aura)' : '#252629'} stroke={i === 1 ? 'var(--accent-main)' : '#ffffff20'}/>
        <Check x="12" y="11" width="16" height="16" stroke={i === 1 ? 'var(--accent-main)' : '#999'}/>
        <text x="40" y="24" fontSize="15">{name}</text>
      </g>
    ))}
  </>;
}

const categories = [
  { id: 'featured', zh: '精选', en: 'Featured' },
  { id: 'interactive', zh: '可交互', en: 'Interactive' },
  { id: 'all', zh: '全部', en: 'All' },
  { id: 'robotics', zh: '机器人', en: 'Robotics' },
  { id: 'agentic', zh: '智能体与模型', en: 'AI' },
  { id: 'games', zh: '游戏', en: 'Games' },
  { id: 'apps', zh: '应用', en: 'Apps' },
  { id: 'cinema', zh: '短片', en: 'Film' },
] as const;

const featuredOrder = ['piper-robotics', 'cantolife', '8am-short-film', 'agentscope-fyp', 'oaths-shattered-lands', 'chartqa-lora'];
const showcase = featuredOrder.map(id => PROJECTS.find(p => p.id === id)).filter(p => p !== undefined);

export const projectNames: Record<string, { zh: string; en: string }> = {
  'piper-robotics': { zh: 'PiPER 双臂数字孪生', en: 'PiPER Bimanual Digital Twin' },
  'cantolife': { zh: '粤境人生 CantoLife', en: 'CantoLife' },
  '8am-short-film': { zh: '8:00 AM · 内卷循环', en: '8:00 AM · The Involution Loop' },
  'agentscope-fyp': { zh: 'AgentScope 智能体工作台', en: 'AgentScope' },
  'oaths-shattered-lands': { zh: '裂土之誓', en: 'Oaths of the Shattered Lands' },
  'chartqa-lora': { zh: 'ChartQA 多模态微调', en: 'ChartQA Multimodal Fine-Tuning' },
  'piper-mujoco-twin': { zh: 'PiPER 远程示教台', en: 'PiPER Teleoperation' },
  'piper-reach': { zh: 'PiPER 强化学习', en: 'PiPER Robot Learning' },
  'bird-rush': { zh: '柳树谷庄园', en: 'Bird Rush' },
  'bird-rush-cocos': { zh: '柳树谷 · 微信小游戏', en: 'Bird Rush on WeChat' },
  'la-vitrine': { zh: 'LA VITRINE 预算橱窗', en: 'La Vitrine' },
  'dont-forget': { zh: '别忘啦', en: 'Don’t Forget' },
  'apocalypse-godot': { zh: '末日营地 · 无限生存', en: 'Apocalypse Camp' },
  'tiny-break': { zh: '桌边小憩', en: 'Tiny Break' },
  'blackboard': { zh: '小黑板', en: 'Blackboard' },
  'quickshelf': { zh: '快捷盒 QuickShelf', en: 'QuickShelf' },
  'hajimi-clock': { zh: '哈基米闹钟', en: 'Hajimi Clock' },
  'intel-center': { zh: '个人情报中心', en: 'Personal Intel Center' },
  'memory-journal-suite': { zh: '吃好饭与恋爱手账', en: 'Memory Journals' },
  'worldcup-and-opencode': { zh: '轻投 VoteHub', en: 'VoteHub' },
  'harness-lab': { zh: 'Harness Lab 智能体评测', en: 'Harness Lab' },
  'foam-glider': { zh: '纸翼 · 手抛滑翔机', en: 'Paperwing Glider' },
  'codex-nightshift': { zh: 'Codex 夜间值守', en: 'Codex NightShift' },
};

const captions: Record<string, { zh: string; en: string }> = {
  'piper-robotics': {
    zh: '在 Isaac Sim 中让双臂抓住衣角，展开揉成一团的 T 恤，再收袖、折叠、检查结果。',
    en: 'Two robot arms unfold a crumpled T-shirt, tuck in the sleeves and check the final fold.',
  },
  'cantolife': {
    zh: '从深水埗逛到铜锣湾，在 13 家老店练习粤语。离线语音识别能帮你核对发音。',
    en: 'Explore six Hong Kong districts and practise Cantonese with offline voice recognition.',
  },
  '8am-short-film': {
    zh: '港大学生 Emily 又一次在 07:55 醒来。这部悬疑短片从 24 组分镜开始。',
    en: 'Emily wakes up at 7:55 again. Step through the storyboards behind this short film.',
  },
  'agentscope-fyp': {
    zh: '我的港大毕业设计。用三维视图浏览项目目录，审查智能体提出的改动。',
    en: 'My HKU final-year project maps project folders and tracks AI agent edits.',
  },
  'oaths-shattered-lands': {
    zh: '与三座中立营地结盟，合力抵御四路攻城。每一次谈判都会影响后续遭遇。',
    en: 'Ally with three neutral camps to defend against a siege on four fronts.',
  },
  'chartqa-lora': {
    zh: '在单张 16 GB 显卡上微调视觉语言模型，将图表问答准确率从 76.48% 提到 83.24%。',
    en: 'Fine-tuning on a 16 GB GPU lifted chart question accuracy from 76.48% to 83.24%.',
  },
  'piper-mujoco-twin': { zh: '在 MuJoCo 中查看双臂动作、三路深度图与实时关节数据，测试远端模型的控制指令。', en: 'Inspect three depth feeds and joint telemetry while testing remote policies in MuJoCo.' },
  'piper-reach': { zh: '并行训练 512 个仿真环境，让机械臂学习到达目标、视觉抓放和双臂抓球。', en: 'Train across 512 parallel environments to reach, pick, place and catch a ball.' },
  'bird-rush': { zh: '开车穿过乡间公路，与好友联机探索 18 处地标，经营自己的庄园和酒窖。', en: 'Drive country roads, visit 18 landmarks with a friend and build your own estate.' },
  'bird-rush-cocos': { zh: '把柳树谷搬进微信。走进小镇商铺，亲手铺路，给两层新家分间、摆家具。', en: 'Explore the town on WeChat, lay paths and furnish a two-storey home.' },
  'la-vitrine': { zh: '拖动价格标尺，查看 9 个品牌的 47 款手袋中哪些在预算内，哪些只差一点。', en: 'Move a budget slider to browse 47 bags across nine brands.' },
  'dont-forget': { zh: '从车票或机票截图识别行程。出门前，手机会逐项读出还没准备好的东西。', en: 'Read tickets from screenshots and hear a spoken checklist before leaving.' },
  'apocalypse-godot': { zh: '用 Godot 重制像素生存策略游戏，把游戏规则拆到 23 张数据表里。', en: 'A pixel survival strategy game rebuilt in Godot with 23 data tables.' },
  'tiny-break': { zh: '用代码画出 12 只会长大的桌宠。为它们布置小屋，还能一起拍张全家福。', en: 'Raise 12 code-drawn pets, decorate their home and take a family portrait.' },
  'blackboard': { zh: '随手画草图，粘贴截图做批注，切换标签就能回到上一次的思路。', en: 'Sketch, paste screenshots and pick up where you left off in saved tabs.' },
  'quickshelf': { zh: '按下 Alt + Q，用拼音找文件，写下速记，或查看本地服务的运行状态。', en: 'Press Alt + Q to search with Pinyin, jot down notes or check local services.' },
  'hajimi-clock': { zh: '悬浮在桌面边缘的番茄钟，能朗读日程、在演示时静音，还能生成每周复盘。', en: 'A desktop timer with spoken reminders, presentation mode and weekly reports.' },
  'intel-center': { zh: '把技术动态、论文和求职截止日期放在同一页，保留来源，方便回看。', en: 'A local feed of technical news, research and career deadlines with sources.' },
  'memory-journal-suite': { zh: '把一顿饭、一次约会的照片和文字排成杂志长图，原始素材保存在本机。', en: 'Turn meals and dates into illustrated journal pages with locally stored photos.' },
  'worldcup-and-opencode': { zh: '从好友猜比分到匿名投票，用一条链接分享题目，再把结果导出成海报。', en: 'Share polls and score predictions by link and export the results as a poster.' },
  'harness-lab': { zh: '让多个编程智能体独立完成同一任务，对比验收结果、耗时和成本。', en: 'Compare coding agents on the same task by test results, time and cost.' },
  'foam-glider': { zh: '输入机翼参数，用 Python 生成可打印的翼托、试配块和装配蓝图。', en: 'Generate printable wing mounts, fit samples and assembly plans in Python.' },
  'codex-nightshift': { zh: '睡前安排多个项目错峰执行，第二天在同一块看板查看运行结果。', en: 'Stagger project runs overnight and review results in one morning dashboard.' },
};

export function ProjectsSection({ lang, highlightedIds = [], onSelectProject }: ProjectsSectionProps) {
  const zh = lang === 'zh';
  const [filter, setFilter] = useState<ProjectCategory | 'featured' | 'interactive'>('featured');
  const [list, setList] = useState(false);
  const [scope, setScope] = useState<typeof filter>('all');
  const cards = useRef<HTMLDivElement>(null);
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const tools = useRef<HTMLDivElement>(null);
  const filters = useRef<HTMLDivElement>(null);
  const key = query.trim().toLowerCase();
  const terms = key.split(/\s+/);
  const category = key ? scope : filter;
  const group = category === 'featured' ? showcase : category === 'all' ? PROJECTS : PROJECTS.filter(
    p => category === 'interactive' ? p.miniLab !== 'none' : p.category === category
  );
  const items = !key ? group : group.filter(p => {
    const fields = [p.code, p.title.zh, p.title.en, projectNames[p.id]?.zh, projectNames[p.id]?.en, ...p.tech]
      .join(' ').toLowerCase();
    return terms.every(term => fields.includes(term));
  });

  const focusProject = (index: number) => {
    const card = cards.current?.querySelectorAll<HTMLElement>('h3 button')[index];
    if (!card) return;
    card.focus({ preventScroll: true });
    card.closest('.work-card')?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  };

  const revealResults = () => {
    const section = tools.current?.parentElement;
    if (!section) return;
    const top = section.getBoundingClientRect().top;
    if (top < 0 || top > 95) {
      section.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  };
  const endSearch = () => {
    setQuery('');
    setScope('all');
    setSearching(false);
  };
  useLayoutEffect(() => {
    const bar = filters.current;
    const active = bar?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (bar && active) bar.scrollLeft = active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2;
  }, [category, searching, lang]);

  return (
    <section id="projects">
      <div ref={tools} className={'folio-section-head project-tools' + (searching ? ' searching' : '')}>
        <h2>{zh ? '项目集' : 'Projects'}</h2>
        <span className="project-count" role="status">{items.length} / {PROJECTS.length}</span>
        <button className="project-find" aria-label={zh ? '搜索项目' : 'Search projects'} aria-expanded={searching}
          onClick={() => {
            revealResults();
            if (searching) endSearch();
            else {
              // Keep focus in the original tap so iOS can present its keyboard.
              flushSync(() => setSearching(true));
              search.current?.focus({ preventScroll: true });
            }
          }}>{searching ? <X size={19}/> : <Search size={18}/>}</button>
        <div ref={filters} className="project-categories">
          {categories.map(cat => (
            <button key={cat.id} aria-pressed={category === cat.id}
              onClick={() => { revealResults(); (key ? setScope : setFilter)(cat.id); soundEngine.playTick(720); }}>
              {cat[lang]} {cat.id === 'all' && <small>{PROJECTS.length}</small>}
            </button>
          ))}
        </div>
        <div className="project-query">
          <Search size={16}/>
          <input ref={search} data-quick-search aria-keyshortcuts="/" type="search" autoComplete="off" spellCheck={false}
            aria-label={zh ? '搜索全部项目' : 'Search all projects'} enterKeyHint="search"
            placeholder={zh ? '搜索项目或技术' : 'Search projects'} value={query}
            onChange={e => {
              revealResults();
              setQuery(e.target.value);
              setSearching(true);
              if (!e.target.value.trim()) setScope('all');
            }}
            onKeyDown={e => {
              if (e.nativeEvent.isComposing || e.nativeEvent.keyCode === 229 || e.altKey || e.ctrlKey || e.metaKey) return;
              if (e.key === 'Escape') {
                e.preventDefault();
                endSearch();
                e.currentTarget.blur();
              } else if (e.key === 'ArrowDown' && items.length) {
                e.preventDefault();
                focusProject(0);
              } else if (e.key === 'Enter') {
                // Opening a native dialog moves focus to its close button during keydown.
                // Consume Enter here so the browser cannot activate that button too.
                e.preventDefault();
                if (e.repeat) return;
                if (key && items.length && matchMedia('(min-width: 901px)').matches) onSelectProject(items[0]);
                else e.currentTarget.blur();
              }
            }}/>
          {!query ? <kbd aria-hidden="true">/</kbd> : <button aria-label={zh ? '清除关键词' : 'Clear keywords'}
            onClick={() => {
              setQuery('');
              setScope('all');
              revealResults();
              search.current?.focus({ preventScroll: true });
            }}><X size={15}/></button>}
        </div>
        <div className="view-switch">
          <button aria-label={zh ? '网格视图' : 'Grid view'} title={zh ? '网格视图' : 'Grid view'}
            aria-pressed={!list} onClick={() => { revealResults(); setList(false); }}><LayoutGrid size={17}/></button>
          <button aria-label={zh ? '列表视图' : 'List view'} title={zh ? '列表视图' : 'List view'}
            aria-pressed={list} onClick={() => { revealResults(); setList(true); }}><List size={19}/></button>
        </div>
      </div>

      <div ref={cards} className={'work-cards ' + (list ? 'list' : 'grid-view')} key={filter}>
        {items.map((p, index) => {
          const name = (projectNames[p.id] || p.title)[lang];
          const image = p.coverImage;
          return (
            <SpotlightCard key={p.id} tilt={!list}
              className={'work-card' + (highlightedIds.includes(p.id) ? ' matched' : '')}>
              <div className="work-image" aria-hidden="true">
                {image && p.id !== 'chartqa-lora'
                  ? <img alt="" src={image} loading="lazy" decoding="async" className={
                      ['foam-glider', 'tiny-break'].includes(p.id) ? 'contain' : ''
                    }/>
                  : <svg aria-hidden="true" className="project-art" viewBox="0 0 372 200">
                      <CoverArt id={p.id}/>
                    </svg>}
              </div>
              <div className="work-info">
                <div className="work-type">
                  <span>{p.code}</span>
                  {categories.find(c => c.id === p.category)?.[lang]}
                </div>
                <h3>
                  <button title={p.title[lang]} onKeyDown={e => {
                    if (e.altKey || e.metaKey || e.ctrlKey || !matchMedia('(min-width: 901px)').matches) return;
                    const step = list ? 1 : 3;
                    const moves: Record<string, number> = { ArrowDown: step, ArrowUp: -step, ArrowLeft: -1, ArrowRight: 1 };
                    if (e.key === 'Escape' || (e.key === 'ArrowUp' && index < step)) search.current?.focus();
                    else if (Object.hasOwn(moves, e.key)) focusProject(index + moves[e.key]);
                    else return;
                    e.preventDefault();
                  }} onClick={() => { soundEngine.playConfirm(); onSelectProject(p); }}>
                    <span>{name}</span>
                    <ArrowUpRight size={19} />
                  </button>
                </h3>
                {!list && <p>{(captions[p.id] || p.summary)[lang]}</p>}
                <div className="work-links">
                  <span title={p.tech.join(' · ')}>{p.tech.slice(0, 2).join(' · ')}</span>
                  {p.miniLab !== 'none' && (
                    <button className="project-try" aria-label={(zh ? '体验 ' : 'Try ') + name}
                      onClick={() => {
                        soundEngine.playConfirm();
                        onSelectProject(p, p.miniLab === 'piper-rgbd' ? 'simulation' : 'lab');
                      }}>
                      <Play size={12} fill="currentColor"/>{zh ? '体验' : 'Try'}
                    </button>
                  )}
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" title={zh ? '打开在线版' : 'Live demo'}><Globe size={16}/></a>}
                  {p.extraLinks?.filter(link => link.kind === 'live').map(link =>
                    <a key={link.url} href={link.url} title={link.label[lang]} target="_blank" rel="noreferrer"><Globe size={16}/></a>)}
                  {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer"
                    aria-label={name + ' · GitHub' + (p.repoVisibility === 'private' ? (zh ? '（私有仓库）' : ' (Private repo)') : '')}
                    title={name + ' · GitHub' + (p.repoVisibility === 'private' ? (zh ? '（私有仓库）' : ' (Private repo)') : '')}><Github size={16}/></a>}
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
      {!items.length && <div className="project-empty" role="status">
        {zh ? '没有匹配的项目' : 'No projects found'}
        {scope !== 'all' && <button onClick={() => setScope('all')}>{zh ? '搜索所有分类' : 'Search every category'}</button>}
        <button onClick={endSearch}>{zh ? '清除搜索' : 'Clear search'}</button>
      </div>}
      {!key && filter === 'featured' && <button className="more-projects folio-btn" onClick={() => {
        endSearch();
        setFilter('all');
        document.getElementById('projects')?.scrollIntoView();
      }}>
        {zh ? '查看全部 ' + PROJECTS.length + ' 个项目' : 'View all ' + PROJECTS.length + ' projects'}
        <ArrowDown size={16}/>
      </button>}
    </section>
  );
}
