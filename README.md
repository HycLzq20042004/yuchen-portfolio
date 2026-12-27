# Yuchen Huang (黄宇辰) — Interactive Robotics & Systems Portfolio

> 中文版在前，English version below.

---

## 中文版

个人互动展示网站（双语：简体中文 / English），基于最新中英文 CV、HKU 具身机器人研究、硬件/FPGA 实习履历、GitHub (`@HycLzq20042004`) 以及 23 个真实项目构建。

### 证券库

从首页行情条、`#markets`、`Ctrl+K` 或终端 `open NVDA` 进入。支持中英文检索、本机自选、日 K 线、区间对比、逐日回放和键盘读数。可用 `#markets/AAPL` 直达标的。

数据取自 [Pubmarks](https://github.com/Pubmarks/datasets) 的 12 只美股历史日线，覆盖 2025-12-24 至 2026-12-24 的 252 个交易日。数据随站点发布，页面不调用实时行情接口。`src/data/market.json` 以升序交易日对齐各标的的开、高、低、收（美元，保留到美分）和成交量（股）。列表为日涨跌幅，迷你折线最多显示 20 日。对比图以可见区间首日收盘价为基准，成交量对应主标的。

### 交互亮点

- **[PiPER 双臂仿真](https://hyclzq20042004.github.io/yuchen-portfolio/#projects/piper-robotics/simulation)** 使用双连杆逆运动学在浏览器内演示抓放。可切换自动、手动和模拟深度视图，拖动橙色晶块放入绿色托盘，或用回车键抓放、方向键移动。RGB-D 探测页标明原图记录值和交互估算值。
- **[23 个项目](https://hyclzq20042004.github.io/yuchen-portfolio/#projects)** 提供网格和列表视图。首页精选 6 个，选择「可交互」可体验 8 个项目，包括 PiPER、ChartQA、AgentScope、粤境人生、LA VITRINE、小黑板、8:00 AM 的 46 幅分镜和桌边小憩。切换同一项目的详情与演示时保留操作进度。
- **实时硬件示波器 / Verilog 逻辑分析仪**：随选中经历（Emerge Robotics / 佗道医疗 / SILUX FPGA / 锦石电力）实时切换仿真波形，支持暂停与偶发异常波形注入。
- **全局指令面板 (`Ctrl+K`) & SSH 风格交互终端 (`` ` ``)**：输入 `neofetch`、`ls projects`、`open piper`、`cat cv`、`lang en` 等命令直接操控整站。
- **双语可打印简历浮层 (CV Modal)** & **可选 Web Audio 硬件触感音效**。

### 技术栈

- **框架 / 语言**：React 19 · TypeScript 5.8
- **构建与样式**：Vite 6 · Tailwind CSS 4（`@tailwindcss/vite`）
- **动效与图标**：Framer Motion 12 · Lucide React

### 项目目录结构

```text
yuchen-portfolio/
├─ index.html
├─ package.json
├─ vite.config.ts
├─ tsconfig*.json
├─ public/
├─ scripts/
└─ src/
   ├─ App.tsx                        # 主应用与整站布局
   ├─ main.tsx                       # 入口文件
   ├─ index.css                      # 全局样式与主题变量
   ├─ data/portfolioData.ts          # 中英双语履历与 23 项目数据
   ├─ utils/sound.ts                 # 可选 Web Audio 触感音效
   └─ components/
      ├─ PortfolioIntro.tsx          # 个人介绍与双臂仿真入口
      ├─ MarketStrip.tsx             # 首页证券库快照
      ├─ MarketLab.tsx               # 检索、自选、对比和历史回放
      ├─ MarketChart.tsx             # 响应式 SVG 图表
      ├─ RoboticsHeroCanvas.tsx      # PiPER 双臂 2-Link IK 数字孪生画布
      ├─ ProjectsSection.tsx         # 项目集、视图切换与分类筛选
      ├─ ProjectModal.tsx            # 项目档案弹窗
      ├─ ProjectMiniLabs.tsx         # 项目交互微实验室
      ├─ HardwareLabSection.tsx      # 硬件示波器 / Verilog 逻辑分析仪
      ├─ SkillTelemetrySection.tsx   # 技能遥测视图
      ├─ CommandPalette.tsx          # 全局指令面板 (Ctrl+K)
      ├─ InteractiveTerminal.tsx     # SSH 风格交互终端 (`)
      ├─ CVModal.tsx                 # 双语可打印简历浮层
      ├─ NavbarHUD.tsx               # 顶部 HUD 导航栏
      └─ SpotlightCard.tsx           # 鼠标追光 3D 卡片
```

### 本地运行与构建

```powershell
npm install
npm run dev      # 启动本地开发服务器 (http://localhost:5178)
npm run build    # 类型检查并生成静态部署产物到 dist/
npm run preview  # 预览生产版本 (http://localhost:4178)
```

### 部署到 GitHub Pages

推送到 `main` 后，`.github/workflows/deploy-pages.yml` 自动构建并发布 `dist/` 到 [GitHub Pages](https://hyclzq20042004.github.io/yuchen-portfolio/)。仓库 Pages 设置中的发布来源选用 GitHub Actions。

---

## English Version

An interactive bilingual (Simplified Chinese / English) personal portfolio website showcasing Yuchen Huang's embodied robotics research at HKU, hardware/FPGA engineering internships, GitHub work (`@HycLzq20042004`), and 23 real projects.

### Market Lab

Open `#markets` or `#markets/NVDA` for a static [Pubmarks](https://github.com/Pubmarks/datasets) snapshot of 12 US listings over 252 trading sessions (2025-12-24 through 2026-12-24). Search, star, replay, inspect candles or compare percentage changes from the first displayed close. Watchlists stay in the browser.

### Interactive Highlights

- **[PiPER dual-arm simulation](https://hyclzq20042004.github.io/yuchen-portfolio/#projects/piper-robotics/simulation)** uses two-link inverse kinematics in the browser. Switch between automatic, manual and simulated depth modes. Drag the orange block onto the green tray, or use Enter and the arrow keys. The RGB-D probe distinguishes the recorded cube center from estimated points.
- **[23 projects](https://hyclzq20042004.github.io/yuchen-portfolio/#projects)** include six featured works and eight interactive demos. Filter by Interactive in either grid or list view to try PiPER, ChartQA, AgentScope, CantoLife, LA VITRINE, Blackboard, the 46 storyboard frames of 8:00 AM and Tiny Break. Progress is preserved when switching between details and demos within the same project.
- **Live Hardware Oscilloscope / Verilog Logic Analyzer**: Dynamically switches simulated waveforms per internship experience (Emerge Robotics / Tuodao Medical / SILUX FPGA / Jinshi Power), supporting pause and fault-injection pulses.
- **Global Command Palette (`Ctrl+K`) & SSH-Style Terminal (`` ` ``)**: Control the site directly via commands such as `neofetch`, `ls projects`, `open piper`, `cat cv`, and `lang en`.
- **Printable Bilingual CV Modal** & **optional Web Audio tactile sound effects**.

### Tech Stack

- **Framework / Language**: React 19 · TypeScript 5.8
- **Build & Styling**: Vite 6 · Tailwind CSS 4 (`@tailwindcss/vite`)
- **Motion & Icons**: Framer Motion 12 · Lucide React

### Local Development & Build

```powershell
npm install
npm run dev      # Start dev server at http://localhost:5178
npm run build    # Type-check and build static bundle into dist/
npm run preview  # Preview production build at http://localhost:4178
```

### Deployment

On each push to `main`, `.github/workflows/deploy-pages.yml` builds and publishes `dist/` to [GitHub Pages](https://hyclzq20042004.github.io/yuchen-portfolio/). Set the Pages publishing source to GitHub Actions.
