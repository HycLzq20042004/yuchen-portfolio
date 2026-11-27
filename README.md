# Yuchen Huang (黄宇辰) — Interactive Robotics & Systems Portfolio

个人互动展示网站（双语：简体中文 / English），基于最新中英文 CV、HKU 具身机器人研究、硬件/FPGA 实习履历、GitHub (`@HycLzq20042004`) 以及 14+ 个真实项目构建。

## 交互亮点

- **PiPER 双臂数字孪生逆运动学画布（Hero）**：实时 2-Link 解析逆运动学（IK），支持 `π₀.₅ 自动抓取`、`鼠标手控 IK`（按住拖动红块放入绿色托盘）与 `RGB-D 深度视图` 切换。
- **14 个真实项目星阵 & 6 个内置交互实验室**：支持鼠标追光边框、3D 轻微倾角与分类筛选；点击卡片可打开档案弹窗并直接体验内置交互微演示（PiPER RGB-D 坐标探测、AgentScope 六分区架构、LA VITRINE 预算标尺、Blackboard 粉笔黑板、8:00 AM 24镜时间轴、Tiny Break 程序化桌宠）。
- **实时硬件示波器 / Verilog 逻辑分析仪**：随选中经历（Emerge Robotics / 佗道医疗 / SILUX FPGA / 锦石电力）实时切换仿真波形，支持暂停与偶发异常波形注入。
- **全局指令面板 (`Ctrl+K`) & SSH 风格交互终端 (`` ` ``)**：输入 `neofetch`、`ls projects`、`open piper`、`cat cv`、`lang en` 等命令直接操控整站。
- **双语可打印简历浮层 (CV Modal)** & **可选 Web Audio 硬件触感音效**。

## 本地运行与构建

```powershell
npm install
npm run dev      # 启动本地开发服务器 (http://localhost:5178)
npm run build    # 生成静态部署产物到 dist/
npm run preview  # 预览生产版本 (http://localhost:4178)
```

## 部署到 GitHub Pages

`vite.config.ts` 已配置 `base: './'`，直接将 `dist/` 部署到 GitHub Pages（如 `HycLzq20042004.github.io`）、Vercel 或 Cloudflare Pages 即可零配置上线。
