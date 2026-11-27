# Yuchen Huang (黄宇辰) — Interactive Robotics & Systems Portfolio

> 中文版在前，English version below.

---

## 中文版

个人互动展示网站（双语：简体中文 / English），基于最新中英文 CV、HKU 具身机器人研究、硬件/FPGA 实习履历、GitHub (`@HycLzq20042004`) 以及 14+ 个真实项目构建。

### 交互亮点

- **PiPER 双臂数字孪生逆运动学画布（Hero）**：实时 2-Link 解析逆运动学（IK），支持 `π₀.₅ 自动抓取`、`鼠标手控 IK`（按住拖动红块放入绿色托盘）与 `RGB-D 深度视图` 切换。
- **14 个真实项目星阵 & 6 个内置交互实验室**：支持鼠标追光边框、3D 轻微倾角与分类筛选；点击卡片可打开档案弹窗并直接体验内置交互微演示（PiPER RGB-D 坐标探测、AgentScope 六分区架构、LA VITRINE 预算标尺、Blackboard 粉笔黑板、8:00 AM 24镜时间轴、Tiny Break 程序化桌宠）。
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
   ├─ data/portfolioData.ts          # 中英双语履历与 14+ 项目数据
   ├─ utils/sound.ts                 # 可选 Web Audio 触感音效
   └─ components/
      ├─ RoboticsHeroCanvas.tsx      # PiPER 双臂 2-Link IK 数字孪生画布
      ├─ ProjectsSection.tsx         # 项目星阵与分类筛选
      ├─ ProjectModal.tsx            # 项目档案弹窗
      ├─ ProjectMiniLabs.tsx         # 6 个内置交互微实验室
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

`vite.config.ts` 已配置 `base: './'`，直接将 `dist/` 部署到 GitHub Pages（如 `HycLzq20042004.github.io`）、Vercel 或 Cloudflare Pages 即可零配置上线。

---

## English Version

An interactive bilingual (Simplified Chinese / English) personal portfolio website showcasing Yuchen Huang's embodied robotics research at HKU, hardware/FPGA engineering internships, GitHub work (`@HycLzq20042004`), and 14+ real projects.

### Interactive Highlights

- **PiPER Dual-Arm Digital Twin IK Canvas (Hero)**: Real-time 2-link analytical inverse kinematics with `π₀.₅ Auto-Grasp`, manual mouse IK drag-and-place, and `RGB-D Depth View` toggle.
- **14-Project Showcase & 6 Embedded Mini-Labs**: Spotlight hover cards with subtle 3D tilt and category filtering; click any project to inspect its dossier and try built-in live demos (PiPER RGB-D probe, AgentScope 6-zone architecture, LA VITRINE budget scale, Blackboard chalkboard, 8:00 AM 24-shot timeline, Tiny Break procedural desktop pet).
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

`vite.config.ts` sets `base: './'`, enabling zero-config static deployment of `dist/` to GitHub Pages, Vercel, or Cloudflare Pages.
