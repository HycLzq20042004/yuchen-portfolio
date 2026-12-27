export type Lang = 'zh' | 'en';

export interface BiText {
  zh: string;
  en: string;
}

export type ProjectCategory = 'all' | 'robotics' | 'agentic' | 'games' | 'apps' | 'cinema';

export type MiniLabType =
  | 'piper-rgbd'
  | 'chartqa-ablation'
  | 'agentscope-tree'
  | 'cantolife-menu'
  | 'vitrine-ruler'
  | 'blackboard-pad'
  | 'film-timeline'
  | 'tinybreak-pet'
  | 'none';

export interface ProjectItem {
  id: string;
  code: string;
  title: BiText;
  subtitle: BiText;
  category: Exclude<ProjectCategory, 'all'>;
  featured?: boolean;
  year: string;
  role: BiText;
  summary: BiText;
  highlights: { zh: string[]; en: string[] };
  tech: string[];
  metrics: { label: BiText; value: string }[];
  coverImage?: string;
  gallery?: { src: string; caption: BiText }[];
  githubUrl?: string;
  liveUrl?: string;
  extraLinks?: { label: BiText; url: string; kind: 'github' | 'live' }[];
  repoVisibility?: 'public' | 'private' | 'local';
  repoName?: string;
  accent: 'cyan' | 'amber' | 'emerald' | 'rose' | 'violet';
  miniLab: MiniLabType;
}

export interface ExperienceItem {
  id: string;
  signalType: 'ROBOTICS_VLA' | 'HARDWARE_SDI' | 'FPGA_FSM' | 'POWER_BUS';
  period: string;
  org: BiText;
  role: BiText;
  location: BiText;
  badge: BiText;
  summary: BiText;
  bullets: { zh: string[]; en: string[] };
  tech: string[];
  telemetryMetrics: { label: string; value: string; unit?: string }[];
}

export interface SkillDomain {
  id: string;
  name: BiText;
  score: number; // 0-100 for radar visualization
  color: string;
  items: string[];
  linkedProjectIds: string[];
}

export const PROFILE = {
  nameZh: '黄宇辰',
  nameEn: 'Yuchen Huang',
  handle: 'HycLzq20042004',
  githubUrl: 'https://github.com/HycLzq20042004',
  email: 'u3625898@connect.hku.hk',
  location: { zh: '中国香港 · 香港大学', en: 'Hong Kong · The University of Hong Kong' },
  degree: {
    zh: '香港大学 · 电子工程 工程学学士 (BEng)',
    en: 'The University of Hong Kong · BEng in Electronic Engineering',
  },
  period: 'Sep 2023 – Jun 2027 (Expected)',
  gpa: '3.07 / 4.30',
  target: {
    zh: '具身智能 · 双臂机器人仿真与 VLA · 智能体系统 · 全栈创意工程',
    en: 'Robotics & Embodied AI (VLA) · Agentic Systems · Interactive Craft',
  },
  heroHeadline: {
    zh: '从硅片时序到双臂具身智能，把脑海里的系统全部做出来。',
    en: 'From FPGA Timing to Bimanual Embodied AI — Shipping Interactive Systems End-to-End.',
  },
  heroBio: {
    zh: '香港大学电子工程本科生，申请 Robotics & Intelligent Systems 方向硕士。一边在 NVIDIA Isaac Sim 6.2 / Isaac Lab v3.0 与原生 MuJoCo 上开源 PiPER 双臂数字孪生（闭环双臂 T 恤揉团-展开-整叠、512 并行 RL 与远程 4090 VLA π₀.₅），并在 RTX 5080 上完成 Qwen3.5-2B ChartQA BF16 LoRA 消融研究与参数化 CAD 滑翔机 STL 生成；一边深耕医疗硬件与 Verilog FPGA 验证，持续交付 AgentScope 3D 架构球/MCP、harness-lab 竞技场、Godot 4.7 六区香港 3D 粤语 RPG 与 Cocos 微信小游戏重构。',
    en: 'HKU Electronic Engineering undergraduate & MSc(Eng) Robotics applicant. Building open-source bimanual robotics across Isaac Sim 6.2 (closed-loop T-shirt unfolding/folding), native MuJoCo + 4090 VLA π₀.₅, Isaac Lab v3.0 PPO, parametric CAD/STL gliders, and Qwen3.5-2B ChartQA BF16 LoRA — grounded in medical hardware R&D & Verilog FPGA, alongside AgentScope 3D Globe/MCP, harness-lab Parallel Arena, Godot 4.7 6-district HK Cantonese RPG & Cocos/WeChat multiplayer rebuilds.',
  },
  githubStats: {
    totalRepos: 24,
    publicRepos: 7,
    privateRepos: 17,
    shippedProjects: '23',
    automatedTests: '2,300+',
    languages: [
      { name: 'TypeScript / JS', pct: 35, color: '#22d3ee' },
      { name: 'Python / Robotics / VLM', pct: 30, color: '#10b981' },
      { name: 'C# / GDScript / C++', pct: 16, color: '#f59e0b' },
      { name: 'Verilog / MATLAB', pct: 10, color: '#a78bfa' },
      { name: 'Dart / Flutter', pct: 9, color: '#fb7185' },
    ],
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'emerge-robotics',
    signalType: 'ROBOTICS_VLA',
    period: '2026 – Present',
    org: {
      zh: '香港大学 InnoWing · Emerge Robotics',
      en: 'Emerge Robotics · Tam Wing Fan Innovation Wing, HKU',
    },
    role: {
      zh: '双臂机器人仿真与测试负责人',
      en: 'Simulation & Testing Workstream Lead — Bimanual Manipulation',
    },
    location: { zh: '中国香港 · HKU InnoWing', en: 'Hong Kong · HKU InnoWing' },
    badge: { zh: '具身智能 / VLA', en: 'EMBODIED AI / VLA' },
    summary: {
      zh: '围绕 AgileX PiPER 双臂平台搭建数字孪生工作站与多环境并行仿真采集管线，贯穿 Isaac Sim/Lab、真机遥操作数据采集、π₀.₅ 模型训练与物理真机自主抓取部署。',
      en: 'Leading simulation & verification for the AgileX PiPER dual-arm platform across NVIDIA Isaac Sim digital twins, parallel Isaac Lab data collection, and end-to-end π₀.₅ VLA training to real-robot deployment.',
    },
    bullets: {
      zh: [
        '主导 AgileX PiPER 双臂平台的仿真与测试工作流，在 NVIDIA Isaac Sim 中搭建 600mm 官方结构数字孪生工作台与 RGB-D 抓取验证场景。',
        '基于 NVIDIA Isaac Lab 构建多环境并行仿真与同步数据采集平台，加速操作任务开发与策略训练数据生成。',
        '深度参与端到端 VLA 流程：真实双臂遥操作数据采集、π₀.₅ 视觉-语言-动作模型训练与测试；团队已在物理真机上演示自主物体识别、抓取与放置。',
        '推进仿真环境、演示数据、模型学习与真机执行之间的闭环测试与迭代优化。',
      ],
      en: [
        'Lead simulation & testing for the AgileX PiPER dual-arm robotic platform, building an official-geometry digital-twin workcell in NVIDIA Isaac Sim.',
        'Built a parallel simulation & synchronized multi-environment data-collection platform in NVIDIA Isaac Lab.',
        'Participated in end-to-end VLA workflow: real-robot demonstration collection, π₀.₅ model training & evaluation; team demonstrated autonomous object recognition, grasping, and placement on the physical robot.',
        'Drive iterative closed-loop testing connecting simulation, demonstration datasets, policy learning, and physical robot execution.',
      ],
    },
    tech: ['NVIDIA Isaac Sim 6.2', 'Isaac Lab', 'AgileX PiPER', 'π₀.₅ VLA', 'RGB-D IK', 'Python', 'Linux / SSH'],
    telemetryMetrics: [
      { label: 'ARM SPAN', value: '600', unit: 'mm' },
      { label: 'LIFT CLEARANCE', value: '16.5', unit: 'cm' },
      { label: 'POLICY', value: 'π₀.₅ VLA', unit: 'LIVE' },
      { label: 'ENV SYNC', value: 'PARALLEL', unit: 'ISAAC' },
    ],
  },
  {
    id: 'tuodao-medical',
    signalType: 'HARDWARE_SDI',
    period: 'Jun 2026 – Aug 2026',
    org: {
      zh: '佗道医疗科技有限公司 (Tuodao Medical)',
      en: 'Tuodao Medical Technology Co., Ltd.',
    },
    role: {
      zh: '硬件研发实习生 · 智慧外科硬件开发部',
      en: 'Hardware R&D Intern · Smart Surgery Hardware Dev Dept',
    },
    location: { zh: '中国 · 南京', en: 'Nanjing, China' },
    badge: { zh: '医疗外科硬件', en: 'SURGICAL HARDWARE' },
    summary: {
      zh: '深入医疗内窥镜与 DJ200 扩展板硬件测试一线，负责开关机压力日志分析、示波器异常波形捕获、>90°C 高温稳定性验证及 FPGA/MCU 固件烧录。',
      en: 'Hands-on hardware verification for the DJ200 expansion board and endoscopic surgical system: automated power-cycle diagnostics, oscilloscope waveform capture, >90°C thermal soaking, SDI video checks & FPGA/MCU flashing.',
    },
    bullets: {
      zh: [
        '支持 DJ200 扩展板与内窥镜系统的开关机及启动压力测试；审查自动化测试日志，定位偶发显示/启动异常并向硬件与 FPGA 工程师提交可复现条件。',
        '使用示波器与万用表测量关键测试点，捕获记录异常信号波形，并在工程师修改电路后完成复测验证；参与基础 SDI 视频接口测试。',
        '参与 >90°C 高温稳定性测试，持续观测系统运行状态与内窥镜画面输出表现。',
        '通过网络与 USB 接口烧录 FPGA/MCU 固件，核对目标设备与固件版本，完成重启及基础功能验证与显示参数更新。',
      ],
      en: [
        'Supported power-cycle & start-up testing of the DJ200 expansion board and endoscopic system; audited automated test logs and documented reproducible anomaly conditions for hardware & FPGA engineers.',
        'Measured test points with oscilloscopes & multimeters, captured abnormal waveforms, verified post-fix adjustments, and assisted SDI video-interface verification.',
        'Conducted high-temperature stability soak testing above 90°C while monitoring system reliability and endoscopic display output.',
        'Flashed FPGA/MCU firmware over network & USB, verified device/file revisions, executed restart checks, and updated endoscopic display parameters.',
      ],
    },
    tech: ['Oscilloscope', 'Multimeter', 'SDI Video Interface', 'FPGA / MCU Flashing', '>90°C Thermal Test', 'DJ200 Board'],
    telemetryMetrics: [
      { label: 'THERMAL SOAK', value: '>90.0', unit: '°C' },
      { label: 'VIDEO BUS', value: 'HD-SDI', unit: 'LOCK' },
      { label: 'TARGET', value: 'DJ200', unit: 'REV' },
      { label: 'FLASH LINK', value: 'NET/USB', unit: 'OK' },
    ],
  },
  {
    id: 'silux-fpga',
    signalType: 'FPGA_FSM',
    period: 'Jul 2025 – Aug 2025',
    org: {
      zh: 'SILUX Technology',
      en: 'SILUX Technology',
    },
    role: {
      zh: 'FPGA 方向实习生 · 图像传感器',
      en: 'FPGA Intern · Image Sensor Timing & Signal Processing',
    },
    location: { zh: '中国', en: 'China' },
    badge: { zh: '芯片时序 / FPGA', en: 'VERILOG / SENSOR' },
    summary: {
      zh: '将 LN130BSI 图像传感器数据手册时序转化为 Verilog HDL 有限状态机，在 Xilinx Vivado 完成仿真验证，并基于 MATLAB 进行低照度暗场校正与噪声分析。',
      en: 'Translated LN130BSI image-sensor datasheet timing specs into a Verilog HDL FSM controller verified in Xilinx Vivado, paired with MATLAB low-light dark-field correction and noise characterization.',
    },
    bullets: {
      zh: [
        '研读 LN130BSI 图像传感器数据手册，梳理关键驱动与曝光时序约束，使用 Verilog HDL 设计基于有限状态机（FSM）的时序控制模块，并在 Xilinx Vivado 中完成功能仿真与验证。',
        '在 MATLAB 中处理低照度图像序列，完成暗场校正（Dark-Field Correction）、噪声特性建模分析、数据提取与可视化。',
        '参与基础 PCB 设计训练，涵盖原理图绘制与基础版图布局实践。',
      ],
      en: [
        'Analyzed the LN130BSI image-sensor datasheet and implemented an FSM-based timing-control module in Verilog HDL; verified timing via functional simulation in Xilinx Vivado.',
        'Processed low-light image sequences in MATLAB, executing dark-field correction, noise-characteristic analysis, quantitative extraction, and visualization.',
        'Completed foundational PCB design exercises covering schematic capture and basic board layout.',
      ],
    },
    tech: ['Verilog HDL', 'FSM Design', 'Xilinx Vivado', 'LN130BSI Sensor', 'MATLAB Image Proc', 'KiCad / PCB'],
    telemetryMetrics: [
      { label: 'SENSOR IC', value: 'LN130BSI', unit: 'CMOS' },
      { label: 'ARCH', value: 'HDL FSM', unit: 'VIVADO' },
      { label: 'CALIBRATION', value: 'DARK-FLD', unit: 'MATLAB' },
      { label: 'TIMING', value: 'SYNC', unit: 'PASS' },
    ],
  },
  {
    id: 'jinshi-power',
    signalType: 'POWER_BUS',
    period: 'Jun 2024 – Aug 2024',
    org: {
      zh: '江苏锦石电力设计有限公司',
      en: 'Jiangsu Jinshi Electric Power Design Co., Ltd.',
    },
    role: {
      zh: '电气工程实习生',
      en: 'Electrical Engineering Intern',
    },
    location: { zh: '中国 · 江苏南通', en: 'Nantong, Jiangsu, China' },
    badge: { zh: '电气制图与规范', en: 'POWER CAD' },
    summary: {
      zh: '参与工业电气一次/二次图纸绘制、元器件编号核对与线路连接审查，夯实规范化的工程图纸与技术文档功底。',
      en: 'Prepared AutoCAD electrical engineering drawings, verified circuit connections & component labeling, and maintained disciplined technical drawing archives.',
    },
    bullets: {
      zh: [
        '使用 AutoCAD 绘制规范电气工程图纸。',
        '协助完成电气元器件编号标注、回路连接一致性检查以及技术图纸与项目文档的系统化归档。',
      ],
      en: [
        'Prepared electrical engineering drawings in AutoCAD according to industrial standards.',
        'Assisted with electrical-component labelling, circuit-connection checks, and structured technical documentation.',
      ],
    },
    tech: ['AutoCAD', 'Electrical Schematics', 'Circuit Verification', 'Technical Docs'],
    telemetryMetrics: [
      { label: 'CAD ENGINE', value: 'AutoCAD', unit: '2D' },
      { label: 'BUS CHECK', value: '100%', unit: 'VERIFIED' },
      { label: 'SCHEMATICS', value: 'IEC/GB', unit: 'STD' },
      { label: 'REVISION', value: 'CLEAN', unit: 'DOC' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'piper-robotics',
    code: 'ROB-01',
    title: {
      zh: 'PiPER 双臂数字孪生 v2 & VLA π₀.₅ 具身操控',
      en: 'PiPER Dual-Arm Digital Twin v2 & π₀.₅ VLA',
    },
    subtitle: {
      zh: 'HKU Emerge Robotics · Isaac Sim 6.2 四臂 USD / 闭环双臂 T 恤展开-整叠-撤手复查 + FastAPI 四路网页台',
      en: 'HKU Emerge Robotics · Isaac Sim 6.2 4-Arm USD / Closed-Loop T-Shirt Unfold-Fold-Verify + FastAPI Web Console',
    },
    category: 'robotics',
    featured: true,
    year: '2026',
    role: {
      zh: '仿真与测试工作流负责人 (Emerge Robotics · 开源)',
      en: 'Simulation & Testing Lead (Emerge Robotics · Public Repo)',
    },
    summary: {
      zh: '开源的 AgileX Cobot Magic Tracer2 + 四臂 PiPER 1:1 叠衣仿真工作站（Isaac Sim 6.2 / 120 Hz PhysX GPU Surface Deformable）：贯通平铺揉团（L1 轻度 / L2 重度成团）、双臂抓角抖展对齐、同步收袖与局部指垫卸力、二次 Bézier 五带弧长张力翻下摆、局部褶皱抚平与撤手复查，复查通过后每 50 ms 自动落盘多模态 HDF5 数据集。',
      en: 'Open-source 1:1 AgileX Tracer2 + four-arm PiPER garment manipulation workstation in Isaac Sim 6.2 (120 Hz PhysX GPU Surface Deformable): end-to-end scrambling (L1/L2), hem-corner unfolding & alignment, synchronized sleeve folding with pad-tension relief, shared quadratic Bézier 5-strip hem folding, local wrinkle repair & post-release verification gating 50ms HDF5 dataset capture.',
    },
    highlights: {
      zh: [
        '闭环双臂 T 恤展开与整叠引擎（Dec 2026）：引入 SpeedFolding 对称落点、Syncloth 二次 Bézier 翻折弧线、FlingBot 中点下垂张力反馈与褶皱短轴抚平，实现「揉团 → 展开对齐 → 同步收袖 → 翻下摆 → 局部修正 → 撤手复查」全自主仿真闭环。',
        '1:1 四臂工位与分层 USD：无头转换官方 Tracer2 底盘与主从四臂（前方两臂操作、后方两臂示教原位），120 Hz GPU 布料求解、每 3 步反馈更新、46 碰撞体验收，配套纯物理批测 runner（verify_prod_unfold.py）。',
        '四路 RTX 网页控制台（端口 8080 / 20 Hz 遥测）：支持键鼠点动、双臂镜像联动 ([-1,+1,+1,-1,+1,-1])、20 ms 示教录制、UDP 8301/8302 历史回放，并在复查通过后以 50 ms 仿真步频同步写入 uint8 RGB + uint16 深度 + 16-DOF HDF5。',
        '联动已开源的 MuJoCo 工位与 Isaac Lab v3.0 RL 仓库，并协同团队 COBOT MAGIC 工作台在物理真机完成 π₀.₅ VLA 自主识别抓放。',
      ],
      en: [
        'Closed-loop dual-arm T-shirt manipulation pipeline (Dec 2026): integrates SpeedFolding symmetric placement, Syncloth quadratic Bézier fold arcs, FlingBot midpoint sag tension regulation, and local wrinkle ironing with post-release verification.',
        '1:1 four-arm layered REP-103 USD studio (front manipulators + rear master arms, 120 Hz PhysX GPU Surface Deformable cloth, 46-collider M1 check) plus headless batch verifier (verify_prod_unfold.py) across ARM/L1/L2 seeds.',
        'FastAPI 4-camera RTX web console (port 8080, 20 Hz telemetry) with mirrored bimanual teleop, 20ms teaching capture, UDP 8301/8302 replay & post-release verified 50ms uint8 RGB / uint16 depth / 16-DOF HDF5 capture.',
        'Connects end-to-end with open-source MuJoCo Twin, Isaac Lab v3.0 RL tasks, and Emerge Robotics physical π₀.₅ VLA deployment.',
      ],
    },
    tech: ['NVIDIA Isaac Sim 6.2', 'PhysX GPU Cloth', 'Bézier Bimanual Fold', 'FastAPI + 4× RTX', 'π₀.₅ VLA', 'HDF5 / Python'],
    metrics: [
      { label: { zh: '闭环叠衣链路', en: 'Manipulation Loop' }, value: 'Unfold → Verify' },
      { label: { zh: '物理 / 采集同步', en: 'PhysX / HDF5' }, value: '120 Hz · 50 ms' },
      { label: { zh: '双臂 1:1 跨距', en: 'OEM Dual Span' }, value: '600 mm' },
      { label: { zh: '开源仓库', en: 'Visibility' }, value: 'Public Repo' },
    ],
    coverImage: './assets/piper-v2-cloth-flat.jpg',
    gallery: [
      {
        src: './assets/piper-v2-cloth-flat.jpg',
        caption: {
          zh: 'M5 叠衣服场景 — Isaac Sim 6.2 PhysX GPU Surface Deformable 双臂工作台总览',
          en: 'M5 Cloth Folding — Isaac Sim 6.2 PhysX GPU Surface Deformable Bimanual Workcell',
        },
      },
      {
        src: './assets/piper-v2-cloth-folded.jpg',
        caption: {
          zh: 'M5 叠衣服头部相机实拍 — 双臂抓取形变布片完成对折并自动落盘数据集',
          en: 'M5 Head Camera Capture — Deformable Cloth Folded & Auto-Saved to Dataset',
        },
      },
      {
        src: './assets/piper-v2-rig.jpg',
        caption: {
          zh: 'M1 1:1 官方 Tracer2 底盘 + 双臂 PiPER USD 数字孪生整机渲染',
          en: 'M1 Official 1:1 Tracer2 Chassis + Dual PiPER Layered USD Digital Twin',
        },
      },
      {
        src: './assets/piper-detection.png',
        caption: {
          zh: 'RGB-D 视觉目标检测：实时输出目标中心三维坐标 (-0.1796, -0.1997, 0.8050m)',
          en: 'RGB-D Perception Lock: Real-time 3D Cube Center (-0.1796, -0.1997, 0.8050m)',
        },
      },
      {
        src: './assets/piper-workcell.png',
        caption: {
          zh: '初代官方 v2 刚体抓取练习工位（16.5cm 稳定抬升落入绿桶）',
          en: 'Initial Official v2 Rigid-Body Pick-and-Place Workcell (16.5cm Lift Verified)',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/piper-digital-twin-v2',
    liveUrl: 'https://eddy-yang.github.io/cobot-magic-workbench/',
    extraLinks: [
      {
        label: { zh: 'cobot-magic (团队 Fork)', en: 'cobot-magic (Fork)' },
        url: 'https://github.com/HycLzq20042004/cobot-magic-workbench',
        kind: 'github',
      },
    ],
    repoVisibility: 'public',
    repoName: 'piper-digital-twin-v2 (Public)',
    accent: 'cyan',
    miniLab: 'piper-rgbd',
  },
  {
    id: 'chartqa-lora',
    code: 'VLM-02',
    title: {
      zh: 'Qwen3.5-2B ChartQA LoRA · 多模态微调与模块范围消融',
      en: 'Qwen3.5-2B ChartQA LoRA · Controlled BF16 Ablation',
    },
    subtitle: {
      zh: 'HKU ELEC4542 · 消费级 16GB 显存 RTX 5080 Blackwell · Test Acc 76.48% → 83.24% (+6.76 pp)',
      en: 'HKU ELEC4542 · Consumer 16GB RTX 5080 Blackwell · Test Acc 76.48% -> 83.24% (+6.76 pp)',
    },
    category: 'agentic',
    featured: true,
    year: '2026',
    role: {
      zh: '独立研究与多模态系统实现 (MIT 开源)',
      en: 'Solo Researcher & Multimodal ML Engineer (Open-Source MIT)',
    },
    summary: {
      zh: '在消费级 16GB 显存 RTX 5080（Blackwell sm_120 / WSL2）上，对混合架构多模态模型 Qwen3.5-2B（18 层 Gated DeltaNet + 6 层全注意力 + 24 层 ViT + 2 层视觉 Merger）开展严格控变量 BF16 LoRA 消融研究。最佳配置 Exp 2 仅微调 0.764% 参数，65 分钟内将完整 2,500 样本测试集准确率从 76.48% 提升至 83.24%，高难 Human 子集暴涨 +10.64 pp，并构建 4.4 GB 低显存 Gradio 实时对比演示系统。',
      en: 'Controlled BF16 LoRA fine-tuning & module-scope ablation of hybrid Qwen3.5-2B (18L Gated DeltaNet + 6L full attention + 24L ViT + 2L visual merger) on ChartQA (n=2,500 test) engineered for a 16GB RTX 5080 Blackwell GPU. Pareto-optimal Exp 2 trains only 0.764% params in 65 min (6.38 GB peak VRAM), lifting Test Accuracy from 76.48% to 83.24% (+10.64 pp on hard Human reasoning) with a 4.4 GB side-by-side Gradio demo.',
    },
    highlights: {
      zh: [
        '严格控制变量三组消融（llm_only / llm_and_vision / llm_and_vision_full）：证明仅解冻 2 层 visual.merger（+0.010% 参数、+0.8% 训练时长）即可达到 Pareto 最优，比全量解冻 24 层 ViT 省 26.3% 算力且避免 Augmented OCR 退化（-0.72 pp）。',
        '全量 2,500 测试样本误差从 588 降至 419（总错误率下降 28.7%），系统输出三维度错误归因分析与 4 张 300 DPI 论文级图表（Fig 1–4 PNG + 矢量 PDF）。',
        '单基座 BF16 共享 + model.disable_adapter() 动态热切换打造交互式 Gradio 演示（Baseline vs Exp 2 仅占 ~4.4 GB 显存），配套 Windows 托盘直连 WSL2 启动器。',
        '严谨工程复现：官方 ChartQA Relaxed Accuracy（5% 容差 / 百分号 / 零边界）通过 18/18 pytest 单元测试，完整代码与论文资产已 MIT 开源至 GitHub。',
      ],
      en: [
        'Strict 3-scope ablation proves Exp 2 (hybrid LLM + 2-layer visual.merger, 0.764% trainable) is Pareto-optimal: +10.64 pp on Human reasoning while keeping pretrained ViT frozen to preserve 95.04% Augmented OCR & avoid +26.3% compute overhead.',
        'Cut full 2,500-sample test errors from 588 to 419 (-28.7%) with 3-axis error attribution and camera-ready 300 DPI PNG/PDF paper figures (Fig 1–4) & LaTeX tables.',
        'Engineered ~4.4 GB VRAM interactive Gradio A/B demo using single-base BF16 sharing + model.disable_adapter() with a Windows-to-WSL2 desktop launcher.',
        'Verified official ChartQA Relaxed Accuracy scorer with 18/18 boundary unit tests (pytest); open-sourced under MIT on GitHub.',
      ],
    },
    tech: ['PyTorch BF16', 'Qwen3.5-2B VLM', 'PEFT / LoRA', 'CUDA sm_120', 'ChartQA (n=2500)', 'Gradio Demo', 'Pytest (18)'],
    metrics: [
      { label: { zh: '测试集准确率', en: 'Test Relaxed Acc' }, value: '76.48 → 83.24%' },
      { label: { zh: '高难 Human 提升', en: 'Hard Human Gain' }, value: '+10.64 pp' },
      { label: { zh: '可训练参数占比', en: 'Trainable Params' }, value: '0.764% (188)' },
      { label: { zh: '峰值训练显存', en: 'Peak Train VRAM' }, value: '6.38 GB' },
    ],
    coverImage: './assets/chartqa-fig1-accuracy.png',
    gallery: [
      {
        src: './assets/chartqa-fig1-accuracy.png',
        caption: {
          zh: 'Fig 1 — ChartQA 完整测试集 (n=2,500) 四组模型 Overall / Human / Augmented 准确率对比',
          en: 'Fig 1 — ChartQA Full Test (n=2,500) Overall / Human / Augmented Accuracy Comparison',
        },
      },
      {
        src: './assets/chartqa-fig3-pareto.png',
        caption: {
          zh: 'Fig 3 — 参数量、训练时长与准确率 Pareto 效率前沿：Exp 2 实现最优平衡',
          en: 'Fig 3 — Pareto Efficiency Frontier: Exp 2 Achieves Optimal Accuracy-Compute Balance',
        },
      },
      {
        src: './assets/chartqa-fig2-loss.png',
        caption: {
          zh: 'Fig 2 — 严格控制超参下三组 LoRA 范围的 BF16 训练与验证 Loss 收敛曲线',
          en: 'Fig 2 — Controlled BF16 Training & Validation Loss Convergence Curves Across 3 Scopes',
        },
      },
      {
        src: './assets/chartqa-fig4-cases.png',
        caption: {
          zh: 'Fig 4 — Baseline vs. Exp 2 定性案例对比拼图与三维度错误归因',
          en: 'Fig 4 — Qualitative Case Studies Collage (Baseline vs. Exp 2) & Error Attribution',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/qwen3.5-2b-chartqa-lora',
    repoVisibility: 'public',
    repoName: 'qwen3.5-2b-chartqa-lora (MIT)',
    accent: 'violet',
    miniLab: 'chartqa-ablation',
  },
  {
    id: 'agentscope-fyp',
    code: 'AGT-02',
    title: {
      zh: 'AgentScope · 智能体开发治理工作台 (HKU 毕设)',
      en: 'AgentScope · Agentic AI Engineering Workbench (FYP)',
    },
    subtitle: {
      zh: '香港大学毕业设计 (Prof. Edith Ngai) · Phase 7C 3D 架构神经球 · MCP 护栏 · 定时值守 · 本机保护点回退',
      en: 'HKU Final-Year Project (Prof. Edith Ngai) · 3D Architecture Globe · MCP Guardrails · Night Watch · Checkpoints',
    },
    category: 'agentic',
    featured: true,
    year: '2026',
    role: {
      zh: '核心设计与全栈开发 (HKU FYP)',
      en: 'Lead Interaction Design & Full-Stack Engineer (FYP)',
    },
    summary: {
      zh: '面向 Codex 与 Antigravity 双桌面端的本地智能体工程治理工作台（Phase 7C 深空遥测 4+2 架构）：融合按真实目录逐层展开的 3D 旋转神经球、精确行级红绿 Stop Review、隔离副本定时值守、工作区与待审队列原子联动回退保护点，以及跨 TS / Python / C# / Godot 的源码证据校验提炼引擎。',
      en: 'Local-first engineering governance workbench (Phase 7C Precision Dark Telemetry, 4+2 nav) for Codex & Antigravity desktop workflows — uniting an interactive 3D Architecture Globe aligned to real directories, exact-line Stop Review, isolated Scheduled Night Watch, atomic workspace+review Checkpoints rollback, and source-grounded cross-language extraction.',
    },
    highlights: {
      zh: [
        '3D 旋转架构神经球与功能图谱双向定位：按真实目录逐层展开（单击锁定球心拉近至 92% 视口），统一路径栏与红绿差异审核队列，集中把关结构建议与增量草案。',
        '本机保护点与原子联动回退：同步快照工作区文件、功能图谱、待审队列与增量基线，支持一键直开登记项目（打开 AgentScope 快捷方式）与安全确认回退。',
        '源码依据锚定的跨语言任务导航与 Stop Review：覆盖 TypeScript / Go / JS / Python / C# partial 类型与 Godot .tscn，精准解析已核实修改位点与包所有权边界（rule-scope），隔离共享 HTML 噪声并拦截反转布尔分支摘要。',
        '稳定桌面端 MCP 护栏（~/.agentscope/mcp/agentscope-mcp.mjs，按任务精简上下文并防重复审规则）、隔离副本定时值守（Codex / Antigravity）、独立 Codex Commit 同步及混合 Reduce 路由（OpenAiLedger + Ajv + DPAPI）。',
      ],
      en: [
        '3D Interactive Architecture Globe & Feature Atlas: expands along real folder hierarchies with click-to-lock zoom, unified breadcrumb navigation, and red/green diff review queues.',
        'Local Checkpoints & Atomic Rollback: snapshots workspace files, feature trees, pending reviews & baselines together with pre-rollback safety backups and direct project launch shortcuts.',
        'Source-Grounded Cross-Language Task Navigation & Stop Review: resolves verified edit sites across TS, Go, JS, Python, C# & Godot .tscn, enforces package ownership & shared-HTML rule scoping, and rejects inverted boolean branch summaries.',
        'Desktop MCP guardrail server (~/.agentscope/mcp with task-budgeted context & deduplicated rule reviews), isolated-copy Scheduled Night Watch (Codex / Antigravity), independent Codex commit sync & hybrid Reduce (OpenAiLedger + Ajv + DPAPI).',
      ],
    },
    tech: ['React', 'TypeScript', 'Fastify', 'SQLite', '3D Globe + MCP', 'Atomic Checkpoints', 'Ajv + DPAPI'],
    metrics: [
      { label: { zh: '当前架构阶段', en: 'Architecture' }, value: 'Phase 7C Globe' },
      { label: { zh: '双端桌面接入', en: 'Desktop MCP' }, value: 'Codex + AGY' },
      { label: { zh: '安全回退机制', en: 'Safety Net' }, value: 'Atomic Checkpoints' },
      { label: { zh: '指导教授', en: 'HKU Supervisor' }, value: 'Prof. E. Ngai' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/AgentScope',
    repoVisibility: 'private',
    repoName: 'AgentScope (HKU FYP)',
    accent: 'emerald',
    miniLab: 'agentscope-tree',
  },
  {
    id: 'oaths-shattered-lands',
    code: 'GAM-03',
    title: {
      zh: '《裂土之誓》· Oaths of the Shattered Lands',
      en: 'Oaths of the Shattered Lands (After the Gray Fog)',
    },
    subtitle: {
      zh: '零框架原生 Canvas 2D 生存策略游戏 + 世界观创作圣经 v1.9 + 22 首原创配乐',
      en: 'Zero-Framework Vanilla JS Canvas 2D Strategy Game + Creative Bible v1.9 + 22 OST Tracks',
    },
    category: 'games',
    featured: true,
    year: '2026',
    role: {
      zh: '独立制作人 / 策划 / 程序 / 世界观架构',
      en: 'Solo Creator · Game Architect · Worldbuilder',
    },
    summary: {
      zh: '「疆土由刀剑划分，家园由誓言守住。」零构建工具、原生 JS + Canvas 2D 打造的深度生存策略游戏（原名《灰雾之后》）。涵盖大世界战争地图、主营地/狮鹫岛/金矿岛/羊岛多张 Tiled 地图、双战斗系统规范、战争时钟、22 首配乐及完整 5 分钟先导片设定圣经。',
      en: '"Borders are drawn by blades; homes are kept by oaths." A zero-build Vanilla JS & Canvas 2D survival-strategy game (formerly After the Gray Fog) featuring Tiled multi-island maps, unified war-map simulation, dual combat specs, 22 custom OST tracks, and Creative Bible v1.9.',
    },
    highlights: {
      zh: [
        '纯原生 HTML5 Canvas 2D + Vanilla JS，支持双击 file:// 零依赖离线运行与 GitHub Pages 在线直玩，smoke 验收 753 项通过。',
        '接入 15 首场景自适应原创配乐、Dialogue V2 角色肖像与窄屏适配、狮鹫与骑士像素翻滚动画及巢穴突袭战斗教学。',
        '为金狮、紫荆、黑曜三座中立营地构建可续玩遭遇剧场、九场决策记忆与三营结盟对抗赤牙四路攻城的完整联防链路。',
        '手绘 6 张 Tiled (.tmx) 战略地图，配套《创作圣经 v1.9》、双战斗权威规范与 5 分钟概念先导片美术资产。',
      ],
      en: [
        'Zero-framework Vanilla JS + Canvas 2D runnable offline via file:// and live on GitHub Pages, backed by 753 passing smoke checks.',
        '15 scene-aware original BGM tracks, Dialogue V2 portraits, pixel-art knight roll & griffin animations, and Caveborn nest-raid tutorial.',
        'Replayable encounter theaters & 9-decision memory across three neutral camps (Golden Lion / Bauhinia / Obsidian) culminating in four-front allied fortress defense.',
        '6 handcrafted Tiled (.tmx) strategic maps plus Creative Bible v1.9, Dual-Combat Authority Spec, and 5-min pilot concept art.',
      ],
    },
    tech: ['Vanilla JS', 'Canvas 2D', 'Tiled TMX/TSX', 'Dialogue V2', '753 Smoke Tests', '15 Scene BGM'],
    metrics: [
      { label: { zh: '自动化冒烟', en: 'Smoke Checks' }, value: '753 Pass' },
      { label: { zh: '中立营地剧场', en: 'Camp Theaters' }, value: '3 Factions' },
      { label: { zh: '场景原创配乐', en: 'Scene BGM' }, value: '15+ Tracks' },
      { label: { zh: '运行依赖', en: 'Runtime Deps' }, value: '0 (file://)' },
    ],
    coverImage: './assets/grayfog-everest.jpg',
    gallery: [
      {
        src: './assets/grayfog-everest.jpg',
        caption: {
          zh: '《灰雾之后 / 裂土之誓》概念先导片核心场景设定 — 破雾初光',
          en: 'After the Gray Fog Concept Art — Light Piercing the Gray Veil',
        },
      },
      {
        src: './assets/grayfog-campus.jpg',
        caption: {
          zh: '世界观核心据点概念美术设定 — 灾变后的核心营地',
          en: 'Worldbuilding Environment Concept — Post-Fog Stronghold',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/Tiny-Swords',
    liveUrl: 'https://hyclzq20042004.github.io/Tiny-Swords/%E6%B8%B8%E6%88%8F%E7%A8%8B%E5%BA%8F/',
    repoVisibility: 'private',
    repoName: 'Tiny-Swords / Oaths',
    accent: 'amber',
    miniLab: 'none',
  },
  {
    id: '8am-short-film',
    code: 'FLM-04',
    title: {
      zh: '《8:00 AM：内卷循环》· AI 原创电影短片',
      en: '8:00 AM: The Loop of Involution — AI Short Film',
    },
    subtitle: {
      zh: 'HKU ELEC4542 · 24 组 Seedance V2 一致性管线 · 剧本/分镜/配乐/旁白全流程',
      en: 'HKU ELEC4542 · 24-Shot Seedance V2 Consistency Pipeline · Full Cinema Production',
    },
    category: 'cinema',
    featured: true,
    year: '2026',
    role: {
      zh: '导演 / 编剧 / AI 影视管线工程',
      en: 'Director · Screenwriter · AI Cinema Pipeline Engineer',
    },
    summary: {
      zh: '一部讲述港大金融生 Emily 陷入 07:55–08:00 内卷梦境循环、以金属陀螺作为现实锚点的 AI 悬疑治愈短片。自建人物三视图/六表情模板、场景冷暖光设定、首尾帧锁定与 T01–T24 工程化 Seedance 视频生成包。',
      en: 'An AI original psychological short film following HKU finance student Emily trapped in an 8:00 AM involution time loop, anchored by a spinning metal totem. Engineered end-to-end with locked character turnarounds, 6-expression sheets, cold/warm dorm lighting references, and a deterministic T01–T24 Seedance V2 shot pipeline.',
    },
    highlights: {
      zh: [
        '完整 5 幕剧本 + 46 镜动态分镜总表 + 定稿 24 组 T01–T24 Seedance V2 提示词与首尾帧绑定工程包。',
        '攻克 AI 视频人物与空间一致性难题：构建 Emily / Kevin 四方向与六表情设定板、香港宿舍冷暖双光与维港天台场景模板。',
        '完成两轮精修与长镜头延展（含 22 秒严格第一人称 POV 读邮件泪落一镜到底），交付中英双语字幕与配音终版成片。',
      ],
      en: [
        'Complete 5-act screenplay, 46-shot animatic contact sheet, and finalized T01–T24 Seedance V2 prompt & keyframe-binding packages.',
        'Solved cross-shot character/scene consistency via 4-view turnarounds, 6-emotion sheets (Emily & Kevin), and dual-lighting HK dorm/rooftop plates.',
        'Iterated multi-round shot refinements including a 22s continuous 1st-person POV sequence, custom AI BGM, voiceover & bilingual SRT mastering.',
      ],
    },
    tech: ['Seedance V2', 'Keyframe Locking', 'Character Consistency', 'Screenwriting', 'Voiceover & BGM', 'Bilingual SRT'],
    metrics: [
      { label: { zh: '定稿镜头包', en: 'Locked Shot Packs' }, value: 'T01 – T24' },
      { label: { zh: '动态分镜预览', en: 'Animatic Shots' }, value: '46 Shots' },
      { label: { zh: '成片交付版本', en: 'Master Cuts' }, value: '5 Editions' },
      { label: { zh: '课程归属', en: 'HKU Course' }, value: 'ELEC4542' },
    ],
    coverImage: './assets/8am-poster.jpg',
    gallery: [
      {
        src: './assets/8am-poster.jpg',
        caption: {
          zh: '《8:00 AM: The Loop of Involution》官方 16:9 电影海报',
          en: '8:00 AM: The Loop of Involution — Official 16:9 Theatrical Poster',
        },
      },
      {
        src: './assets/8am-storyboard.jpg',
        caption: {
          zh: '46 镜头全片动态分镜联系表 (Animatic Contact Sheet)',
          en: '46-Shot Full Film Animatic Contact Sheet',
        },
      },
    ],
    repoVisibility: 'local',
    repoName: 'ELEC4542 Cinema Pipeline',
    accent: 'rose',
    miniLab: 'film-timeline',
  },
  {
    id: 'piper-mujoco-twin',
    code: 'ROB-02',
    title: {
      zh: 'PiPER MuJoCo 数字孪生 & 远程 4090 VLA 示教台',
      en: 'PiPER MuJoCo Digital Twin & Remote VLA Console',
    },
    subtitle: {
      zh: '原生 Windows MuJoCo 5ms 物理仿真 · 交互 3D 网页控制台 · ZeroMQ / HTTP 远程 4090 VLA 推理',
      en: 'Native MuJoCo 5ms Physics · Interactive 3D Web Console · ZeroMQ/HTTP Remote 4090 VLA Bridge',
    },
    category: 'robotics',
    year: '2026',
    role: { zh: '独立仿真与控制通信架构 (开源)', en: 'Solo Robotics Simulation & Control Engineer (Public Repo)' },
    summary: {
      zh: '免重型渲染依赖的原生 MuJoCo 双臂数字孪生工位（端口 8180/8181/8182）：集交互 3D 视口、三路 DC1 RGB + 0–3 m 伪彩深度、20 Hz WebSocket 关节遥测、ZeroMQ/HTTP 远程 RTX 4090 VLA 推理协议、500 ms 独立看门狗、影子孪生（UDP 8401/8402）与锁存急停于一体，直接面向真机交接。',
      en: 'Lightweight native Windows MuJoCo bimanual workstation (5ms physics step, 600mm span) with an interactive 3D web console, 3× DC1 RGB + 0–3m pseudo-color depth feeds, 20Hz WebSocket telemetry, ZeroMQ/HTTP v1 remote RTX 4090 VLA policy bridge, 500ms watchdog, read-only Shadow Twin UDP sync, and latched E-Stop.',
    },
    highlights: {
      zh: [
        '高保真物理模型：从原厂 URDF 构建双臂（单臂 4.71 kg、70 mm 夹爪、5 ms 步长、指尖 900 N/m 抓取增益），同时支持刚体道具与可形变叠衣服布片预设。',
        '远程 4090 VLA 协议 v1：独立线程执行 ZeroMQ REQ multipart / HTTP JSON（qpos[16] + 头部/左右腕三帧 JPEG → 16-DOF 动作块插值与限速），支持回环 Mock 与现场 RTT 预检。',
        '工业级安全与真机交接设计：独立 500 ms 看门狗超时保持、Space/Esc 锁存急停、UDP 8401/8402 只读影子孪生同步与唯一真机 SDK 适配入口 RealPiperInterface。',
      ],
      en: [
        'OEM-derived MuJoCo physics (4.71 kg/arm, 70mm gripper, 5ms step, 900 N/m grasp compliance) supporting both rigid props and deformable cloth-folding presets.',
        'Remote 4090 VLA v1 protocol over ZeroMQ REQ multipart & HTTP JSON sending qpos[16] + 3-camera JPEGs and interpolating 16-DOF action chunks with velocity/accel limits.',
        'Lab-safety architecture: 500ms independent watchdog, latched Space/Esc E-Stop, read-only UDP 8401/8402 Shadow Twin, Playwright web E2E verifier & RealPiperInterface stub.',
      ],
    },
    tech: ['MuJoCo', 'Python 3.12', 'ZeroMQ VLA v1', 'WebSocket 20Hz', 'MJPEG RGB-D', 'UDP Shadow Twin', 'Playwright'],
    metrics: [
      { label: { zh: '物理步长 / 遥测', en: 'Physics / WS' }, value: '5ms · 20 Hz' },
      { label: { zh: '远程推理看门狗', en: 'VLA Watchdog' }, value: '500 ms Guard' },
      { label: { zh: '开源仓库', en: 'Visibility' }, value: 'Public Repo' },
    ],
    coverImage: './assets/piper-mujoco-console.png',
    gallery: [
      {
        src: './assets/piper-mujoco-console.png',
        caption: {
          zh: 'PiPER MuJoCo 网页控制台实机截图 — 叠衣服预设、远程 VLA 推理 (9.20 Hz / RTT 15.4ms)、四路相机与急停面板',
          en: 'PiPER MuJoCo Web Console — Cloth Preset, Remote VLA (9.20 Hz / 15.4ms RTT), 4 Cameras & E-Stop',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/piper-mujoco-twin',
    repoVisibility: 'public',
    repoName: 'piper-mujoco-twin (Public)',
    accent: 'cyan',
    miniLab: 'none',
  },
  {
    id: 'piper-reach',
    code: 'ROB-03',
    title: {
      zh: 'PiPER Isaac Lab v3.0 强化学习任务套件',
      en: 'PiPER Arm Isaac Lab v3.0 RL Task Suite',
    },
    subtitle: {
      zh: 'NVIDIA Isaac Lab v3.0 + Newton / MuJoCo-Warp · 512 并行环境 RSL-RL PPO · 到达/抓放/视觉/双臂',
      en: 'NVIDIA Isaac Lab v3.0 + Newton / MuJoCo-Warp · 512 Parallel Envs RSL-RL PPO · Multi-Task Suite',
    },
    category: 'robotics',
    year: '2026',
    role: { zh: '独立强化学习环境与任务开发 (开源)', en: 'Solo RL Environment & Task Engineer (Public Repo)' },
    summary: {
      zh: '基于官方 Isaac Lab v3.0.0 与 Newton / MuJoCo-Warp 后端构建的 PiPER 机械臂强化学习独立任务库，覆盖 Reach（512 并行环境 PPO + 256 目标验证）、Pick-Place、Vision Pick-Place、Dual-Ball 双臂抓球与三相机标定验证。',
      en: 'Self-contained Isaac Lab v3.0.0 + Newton / MuJoCo-Warp RL benchmark suite for the AgileX PiPER arm: 512-env parallel RSL-RL PPO Reach (60Hz control / 120Hz physics, 256-target eval), Pick-Place, Vision Pick-Place, Dual-Ball bimanual tasks, and 3-camera rig verification.',
    },
    highlights: {
      zh: [
        'Manager-based 任务注册（Isaac-PiPER-Reach-v0）：24 维状态观测、6 关节位置动作、60 Hz 控制 / 120 Hz Newton 双子步物理、开启自碰撞与桌面碰撞。',
        '全套渐进式操作任务链：单臂到达（Reach）→ 刚体抓放（Pick-Place）→ 视觉抓放（Vision）→ 双臂协同抓球（Dual-Ball）→ 三相机观测验证。',
        '资产完全自包含且可复现：SHA-256 校验 19 份原厂 URDF/STL/USD 资产，便携 uv 锁文件与一键训练/回放/256 目标评测脚本。',
      ],
      en: [
        'Custom Manager-based task (Isaac-PiPER-Reach-v0): 24-dim observation, 6-DOF joint action, 60Hz control / 120Hz Newton physics with self- & table-collision enabled.',
        'Progressive manipulation curriculum: Reach -> Pick-Place -> Vision Pick-Place -> Dual-Ball Bimanual -> Three-Camera Rig checks.',
        'Reproducible isolated workspace with SHA-256 verified OEM assets, portable uv lockfile, TensorBoard logging & 256-target evaluation scripts.',
      ],
    },
    tech: ['Isaac Lab v3.0', 'Newton / MJWarp', 'RSL-RL PPO', '512 Parallel Envs', 'USD / URDF', 'Python / uv'],
    metrics: [
      { label: { zh: '并行训练环境', en: 'Parallel Envs' }, value: '512 Envs' },
      { label: { zh: '控制 / 物理频率', en: 'Control / Sim' }, value: '60 / 120 Hz' },
      { label: { zh: '任务矩阵', en: 'Task Suite' }, value: '5 Tasks · Public' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/piper-reach',
    repoVisibility: 'public',
    repoName: 'piper-reach (Public)',
    accent: 'emerald',
    miniLab: 'none',
  },
  {
    id: 'bird-rush',
    code: 'GAM-09',
    title: {
      zh: 'Bird Rush v5.7.1 · 柳树谷庄园、自驾与实时联机',
      en: 'Bird Rush v5.7.1 · Willow Valley Estate, Cruising & 2P Co-op',
    },
    subtitle: {
      zh: '零构建 HTML5 Canvas 全景田园与联机游戏 · 18 节点拓扑地图 · 伪 3D 三岔路自驾 · 真实双人 Boss 联机 · Cloudflare Pages',
      en: 'Zero-Build HTML5 Canvas · 18-Node Planar Atlas · Pseudo-3D 3-Way Driving · Live 2P Co-op/PK · Cloudflare Pages',
    },
    category: 'games',
    year: '2026',
    role: { zh: '独立策划、美术管线与全栈开发 (v5.7.1)', en: 'Solo Game Designer & Web Developer (v5.7.1)' },
    summary: {
      zh: '从休闲打鸟一路演进至 v5.7.1 的庞大零构建 HTML5 Canvas 世界（已上线 Cloudflare Pages）：单一拓扑源驱动 18 处零重叠手绘地标、可步行柳树镇与 12 位排班居民、伪 3D 乡间公路与「柳树顺风车」派单、5 项真物理游乐场设施、3 阶庄园 + 地下酒窖 + 年度庄园年鉴 PNG，以及支持 19 把武器远端特效同步的真实双人在线 Co-op / PK！',
      en: 'Evolved to v5.7.1 (live on Cloudflare Pages): a zero-build HTML5 Canvas world powered by a single-source 18-node planar WORLD_TOPOLOGY, walkable Willow Town (12 scheduled residents, 24 crops), pseudo-3D 3-way cruising & Willow Ride dispatch (26 in-car chat trees, 8 FM stations), 5 physics playground rides, 3-tier Manor + underground aging cellar, and real 2P online Boss Raid / PK with 19-weapon remote VFX sync.',
    },
    highlights: {
      zh: [
        '18 节点单源地理拓扑（WORLD_TOPOLOGY，0 交叉路网）与 18 枚零碰撞水墨地标、实时 176×114 小地图、伪 3D 三岔路车道变道，以及可步行柳树镇（24 种作物、8 并行工坊、12 居民三班倒与自定义镇名）。',
        '丰富田园与休闲系统：v5.0–v5.4 陆续落地四档星级品质（大师 ★★★ 2.0×）、4 处谷地地标修复与 3D 穿山隧道、地下 12 橡木桶酒窖、88 件室内外家具、1200×860 庄园年鉴 PNG 导出、5 项游乐场物理设施与「柳树顺风车」宠物副驾。',
        '真实多人联机与性能门禁（v5.6–v5.7）：基于 Supabase Realtime 实现统一好友直邀、真实 2P 在线 Boss Raid / 无尽鸟群协同、19 把武器远端 VFX 同步（mp-vfx.js），通过 164/164 全量 E2E、双浏览器联机测试与 1920×1080@2× 60 FPS 压力门禁。',
      ],
      en: [
        'Single-source 18-node planar WORLD_TOPOLOGY (0 road crossings) with 18 Ink & Wash icons, cached 176×114 mini-map, pseudo-3D 3-way crossroads & walkable Willow Town (24 crops, 8 parallel stations, 12 residents, custom town names).',
        'Deep estate & leisure loop (v5.0–v5.4): 4-tier star quality (Master ★★★), 4 restorable landmarks & 3D shortcut tunnels, underground 12-cask cellar, 88 indoor/outdoor furniture items, 1200×860 Estate Almanac PNG export, 5 physics rides & Willow Ride dispatch.',
        'Real 2P Multiplayer & Perf Gates (v5.6–v5.7): unified friend direct-invite over Supabase Realtime, real 2P online Boss Raid / Endless Flock & 2P PK with shared 19-weapon remote VFX sync, passing 164/164 E2E + 1920×1080@2× 60 FPS stress gate.',
      ],
    },
    tech: ['HTML5 Canvas', 'Vanilla JS', 'Supabase Realtime', 'Pseudo-3D Road', '164/164 E2E', 'Cloudflare Pages'],
    metrics: [
      { label: { zh: '线上最新版本', en: 'Live Version' }, value: 'v5.7.1 Live' },
      { label: { zh: '拓扑世界地标', en: 'Planar Atlas' }, value: '18 Nodes · 60 FPS' },
      { label: { zh: '自动化 E2E', en: 'Browser E2E' }, value: '164 / 164 Pass' },
    ],
    coverImage: './assets/birdrush-hunting.jpg',
    gallery: [
      {
        src: './assets/birdrush-hunting.jpg',
        caption: {
          zh: 'Bird Rush 狩猎模式 — 瞄准反馈、连击计分与多生态飞鸟波次',
          en: 'Bird Rush Hunting Mode — Crosshair Hit Feedback & Multi-Biome Bird Waves',
        },
      },
      {
        src: './assets/birdrush-farm.jpg',
        caption: {
          zh: '农场守卫模式 — 作物田种植、护卫犬与成群害鸟防线',
          en: 'Farm Defense Mode — Crop Beds, Guard Dog & Incoming Flock Defense',
        },
      },
      {
        src: './assets/birdrush-pk.jpg',
        caption: {
          zh: '双人联机 / 幽灵 PK 对决 — 60 秒共享天空积分榜与道具博弈',
          en: 'Two-Player / Ghost PK Duel — 60s Shared-Sky Scoreboard & Powerups',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/click-rush-game',
    liveUrl: 'https://bird-rush-clyti6qdu.pages.dev',
    repoVisibility: 'private',
    repoName: 'click-rush-game (v5.7.1)',
    accent: 'amber',
    miniLab: 'none',
  },
  {
    id: 'bird-rush-cocos',
    code: 'GAM-10',
    title: {
      zh: '《柳树谷》Bird Rush Cocos · 微信小游戏与实时联机重构',
      en: 'Willow Valley (Bird Rush Cocos) · WeChat Minigame & WS Rooms',
    },
    subtitle: {
      zh: 'Cocos Creator 3.8.8 + TypeScript (80+ 模块) · 1,812 格全手绘新图集 · 分间比例装修 · 户外自由铺路 (v0.8.8)',
      en: 'Cocos Creator 3.8.8 + TS (80+ Modules) · 1,812 Hand-Illustrated Atlas Tiles · 2F Remodel & Outdoor Paving (v0.8.8)',
    },
    category: 'games',
    year: '2026',
    role: { zh: '独立引擎迁移、美术管线与联机工程 (v0.8.8)', en: 'Solo Engine Migration, Art Pipeline & Multiplayer Engineer (v0.8.8)' },
    summary: {
      zh: '将网页版 Bird Rush 完整重构至 Cocos Creator 3.8.8 并持续迭代至 v0.8.8：17 张全新手绘原画图集（1,812 取样图块零重复）覆盖 18 处地貌与 12 座可入内商铺；新增按角色真实比例重构的双层分间装修（HomePlan / Partitions 无网格拖动与撤销）及户外自由铺路系统，通过 79 项自动测试、16 组浏览器 E2E 与 306 条有向寻路全验。',
      en: 'Full Cocos Creator 3.8.8 + TypeScript rebuild of Bird Rush iterated to v0.8.8: 17 hand-illustrated atlas sheets (1,812 verified tiles, zero stale pixels) spanning 18 biomes and 12 walkable shops; proportional 2-story room remodeling with gridless furniture drag/undo, live outdoor road paving editor, 79 automated tests, 16 browser E2E suites & 306-route pathfinding verification.',
    },
    highlights: {
      zh: [
        'v0.8.3–v0.8.8 手绘原画与比例重制：17 张图集 1,812 个图块全量边界/非空校验（928 组合画面核对），重新标定入户门/室内门/卫浴真实人体比例；上线免费壁纸地板循环试色、无网格拖拽撤销与户外石板/红砖自由铺路存档。',
        '连续大世界与 12 座可入内商街：过道分层缓存将店内纹理上传由 72–75 次降至 3–6 次（-92%+），覆盖车行展台、宠物屋、88 件家具铺、博物馆、邮局、下班顺风车与五座牧场圈舍清扫。',
        'Node 24 WebSocket + SQLite WAL 联机服与质量门禁：79 项 Node 测试 + 16 组 Chrome 触控 E2E 全通过，306 条有向寻路与 40,700 次居民采样零卡阻；微信小游戏主包 3.59 MiB + 五分包（16.77 MiB）静态检查通过。',
      ],
      en: [
        'v0.8.3–v0.8.8 Hand-Illustrated Overhaul & Proportional Remodel: 17 atlases / 1,812 verified tiles (928 composite checks), real-scale doors & bath fixtures, free wall/floor palette cycling, gridless drag/undo & live outdoor stone/brick paving editor.',
        '18 Biomes & 12 Walkable Shops: aisle-level caching cuts interior texture uploads from 72–75 down to 3–6 (-92%+), spanning car showroom, pet shop, 88-item furniture store, museum, post office, commuter rideshare & 5-pen barn sanitation.',
        'Node 24 WebSocket + SQLite WAL & Release Gates: 79 automated tests, 16 browser E2E suites, 306 directed pathfinding routes (40,700 resident samples, 0 blockers) & 3.59 MiB WeChat main bundle + 5 subpackages.',
      ],
    },
    tech: ['Cocos Creator 3.8.8', 'TypeScript (80+)', 'WeChat Minigame', 'Node 24 WebSocket', 'SQLite WAL', '79 Auto + 16 E2E'],
    metrics: [
      { label: { zh: '当前迭代版本', en: 'Release Build' }, value: 'v0.8.8 Verified' },
      { label: { zh: '全手绘图集校验', en: 'Verified Tiles' }, value: '1,812 Tiles' },
      { label: { zh: '测试 / 寻路验证', en: 'Tests / Routes' }, value: '79 Pass · 306 Rt' },
    ],
    coverImage: './assets/birdrush-cocos-town.jpg',
    gallery: [
      {
        src: './assets/birdrush-cocos-town.jpg',
        caption: {
          zh: '《柳树谷》v0.8.8 全新原画重绘 — 柳树镇喷泉广场、手绘商铺街区与四季光影',
          en: 'Willow Valley v0.8.8 Hand-Illustrated Town — Central Plaza, Artisan Shops & Willow Trees',
        },
      },
      {
        src: './assets/birdrush-cocos-pave.jpg',
        caption: {
          zh: 'v0.8.8 户外自由铺路编辑器 — 实时拖动铺设石板/红砖/木板并一键保存还原',
          en: 'v0.8.8 Live Outdoor Paving Editor — Drag-to-Paint Stone, Brick & Wood Roads with Undo',
        },
      },
      {
        src: './assets/birdrush-cocos-interior.jpg',
        caption: {
          zh: 'v0.8.7 比例重制双层小屋分间装修 — 独立门扇遮挡、无网格家具拖拽与墙地循环试色',
          en: 'v0.8.7 Proportional 2F Cottage Remodel — Real-Scale Doors, Gridless Drag & Palette Cycling',
        },
      },
      {
        src: './assets/birdrush-cocos-coop.jpg',
        caption: {
          zh: '双浏览器实时 WebSocket 联机实测 — 两位居民同屏荒野结伴狩猎（往返延迟 0–1 ms）',
          en: 'Live Dual-Browser WebSocket Co-op — Synchronized Shared-World Wilderness Hunting (0–1 ms RTT)',
        },
      },
    ],
    repoVisibility: 'local',
    repoName: 'bird-rush-cocos (v0.8.8)',
    accent: 'emerald',
    miniLab: 'none',
  },
  {
    id: 'cantolife',
    code: 'GAM-11',
    title: {
      zh: '《粤境人生》CantoLife v7.0 · 香港六区 3D 离线语音粤语 RPG',
      en: 'CantoLife v7.0 · 6-District 3D HK Cantonese ASR RPG',
    },
    subtitle: {
      zh: 'Godot 4.7 (106 MB 独立 .exe) + 无缝六区 3D 香港街景 + Sherpa-ONNX 离线粤语识别 + 香江通行證',
      en: 'Godot 4.7 (106 MB Standalone .exe) · 6 Seamless 3D HK Districts · Offline SenseVoice ASR · Stamp Passport',
    },
    category: 'games',
    year: '2026',
    role: { zh: '独立 3D 引擎迁移、离线语音管线与全六区内容设计', en: 'Solo Godot 4.7 3D Engineer, ASR Pipeline & World Designer' },
    summary: {
      zh: '针对本地环境从 UE 5.9 原型全面升级迁移至 Godot 4.7 独立可执行版（v7.0.0，106.13 MB）：无缝串联深水埗、旺角霓虹夜市、尖沙咀天星码头、上环凤凰大茶楼、太平山顶与铜锣湾叮叮车街等香港六大 3D 实景区域、13 间可互动老店与 77 句地道粤语；内置六色声调粤拼、听力挑战、DTW 音色对比与内存级 Sherpa-ONNX SenseVoice 离线粤语识别。',
      en: 'Upgraded from UE 5.9 prototype to a standalone Godot 4.7 Windows executable (v7.0.0, 106.13 MB): seamlessly walk across 6 3D Hong Kong districts (Sham Shui Po, Mong Kok neon market, TST Star Ferry, Sheung Wan Yum Cha hall, Victoria Peak & Causeway Bay ding-ding tramway), 13 interactive shops & 77 Cantonese phrases with 6-tone Jyutping, Stamp Passport, Listening Quiz, DTW & RAM-only offline SenseVoice ASR.',
    },
    highlights: {
      zh: [
        '六区无缝一体化 3D 香港世界（v7.0.0）：涵盖深水埗（旺記茶餐廳/金龍燒臘/榮記士多）、旺角港铁与女人街 PBR 霓虹、尖沙咀天星小轮/雪糕车、上环点心推车大茶楼、太平山顶与铜锣湾叮叮车/鸡蛋仔/凉茶街。',
        '完整游戏化学习与收集系统：13 枚店铺纪念红印与「香江通行證」印章手账、8 枚文化成就勋章、六色声调标注粤拼（詩史試時市事）、0.75× 慢读与听力连胜挑战，全进度自动持久化。',
        '零云端隐私离线语音闭环：本地 127.0.0.1:18742 回环运行 SHA-256 校验的 Sherpa-ONNX SenseVoice INT8（language="yue"）+ OpenCC 简繁转换，叠加 Godot 原生录音与 DTW 音色自比对，PCM 音频全程内存处理绝不落盘。',
      ],
      en: [
        '6 Seamless 3D HK Districts (v7.0.0): Sham Shui Po (Wong Kee, roast meats, tuck shop), Mong Kok PBR neon night market, TST Star Ferry & ice cream truck, Sheung Wan Yum Cha hall, Victoria Peak & Causeway Bay tram/egg waffles.',
        'Gamified Immersion & Progression: 13 collectible shop red stamps ("HK Stamp Passport"), 8 cultural badges, 6-color tone Jyutping chart, 0.75× slow playback, Listening Quiz & persistent saves.',
        'RAM-Only Offline ASR Pipeline: pairs Godot native mic + DTW self-comparison with loopback Sherpa-ONNX SenseVoice INT8 (language="yue") + OpenCC, ensuring zero cloud uploads or disk PCM writes.',
      ],
    },
    tech: ['Godot 4.7', 'GDScript 3D PBR', 'Sherpa-ONNX ASR', 'SenseVoice INT8 yue', 'DTW Pitch', '106 MB Win EXE'],
    metrics: [
      { label: { zh: '无缝 3D 香港区域', en: '3D HK Districts' }, value: '6 Zones · 13 Shops' },
      { label: { zh: '地道粤语 / 识别', en: 'Phrases / ASR' }, value: '77 · SenseVoice' },
      { label: { zh: '独立版本 / 隐私', en: 'Build / Privacy' }, value: 'v7.0 · RAM-Only' },
    ],
    coverImage: './assets/cantolife-v7-mk.jpg',
    gallery: [
      {
        src: './assets/cantolife-v7-mk.jpg',
        caption: {
          zh: '旺角・港铁站与女人街 PBR 霓虹夜市 — Godot 4.7 湿润地砖反光、摊档互动与六区导航条',
          en: 'Mong Kok MTR & Ladies Market — Godot 4.7 PBR Neon Night Market Reflections & District Bar',
        },
      },
      {
        src: './assets/cantolife-v7-cwb.jpg',
        caption: {
          zh: 'v7.0.0 铜锣湾・叮叮电车与凉茶街 — 双层电车、利强鸡蛋仔与任务灯塔指引',
          en: 'v7.0.0 Causeway Bay — Ding-Ding Tram, Egg Waffles Stall & Quest Beacon HUD',
        },
      },
      {
        src: './assets/cantolife-v7-tst.jpg',
        caption: {
          zh: '尖沙咀・维港天星码头与钟楼 — 富豪雪糕车、实时海面与晴朗日光光影',
          en: 'Tsim Sha Tsui Star Ferry Pier & Clock Tower — Ice Cream Truck & Victoria Harbour Daylight',
        },
      },
      {
        src: './assets/cantolife-v7-sw.jpg',
        caption: {
          zh: '上环・凤凰大茶楼 — 港式水磨石地砖、点心推车「一盅两件」与中式饼家实景',
          en: 'Sheung Wan Phoenix Yum Cha Hall — Terrazzo Tile Floor, Dim Sum Cart & Bakery Counter',
        },
      },
      {
        src: './assets/cantolife-v7-passport.jpg',
        caption: {
          zh: '香江通行證・印章手账 — 13 店纪念红印、8 枚文化勋章、六声调与口语闯关一体化面板',
          en: 'Hong Kong Stamp Passport — 13 Shop Stamps, 8 Badges, 77 Phrases & Speaking Challenge Hub',
        },
      },
    ],
    repoVisibility: 'local',
    repoName: 'cantolife-godot (v7.0.0)',
    accent: 'rose',
    miniLab: 'cantolife-menu',
  },
  {
    id: 'la-vitrine',
    code: 'APP-05',
    title: {
      zh: 'LA VITRINE · 预算橱窗',
      en: 'LA VITRINE · Luxury Bag Budget Finder',
    },
    subtitle: {
      zh: 'React 19 + Vite + Tailwind v4 · 杂志排版风多币种奢侈品预算探索工具',
      en: 'React 19 + Vite + Tailwind v4 · Editorial Multi-Currency Budget Discovery Vitrine',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立设计与前端开发', en: 'Solo Designer & Frontend Engineer' },
    summary: {
      zh: '输入预算，即时按「预算之内」与「差一点够到」分区陈列 9 大奢侈品牌 47 款经典手袋，配备可视化价格标尺、5 币种实时换算、3 款横向对比、URL 状态分享与中英双语切换。',
      en: 'Budget-first editorial handbag browser sorting 47 iconic bags across 9 houses into "Within Budget" and "Just Within Reach" with a visual price ruler, 5-currency conversion, 3-way comparison, URL state encoding & bilingual UI.',
    },
    highlights: {
      zh: [
        '收录 9 大品牌 47 款经典包袋，配备数据健康审计脚本 `audit-data`（47/47 Valid, 0 Errors）及可信度/购买状态标签。',
        '支持 USD / CNY / EUR / GBP / JPY 实时换算、全场价格标尺定位、品牌/包型/尺寸多维筛选与无图线稿剪影优雅回退。',
        '完整的冒烟测试、渲染测试与 Playwright 浏览器自动化测试体系。',
      ],
      en: [
        'Curated 47 classic bags across 9 luxury houses with automated data-health audit (47/47 valid, 0 errors) & verification badges.',
        'Real-time 5-currency conversion (USD/CNY/EUR/GBP/JPY), interactive price ruler, 3-bag comparator & custom vector silhouette fallbacks.',
        'Backed by automated smoke, render & Playwright browser test suites.',
      ],
    },
    tech: ['React 19', 'Vite 6', 'Tailwind CSS v4', 'i18n', 'Playwright', 'Data Audit CLI'],
    metrics: [
      { label: { zh: '收录经典包款', en: 'Catalog Items' }, value: '47 Bags' },
      { label: { zh: '覆盖品牌', en: 'Luxury Houses' }, value: '9 Brands' },
      { label: { zh: '数据健康检查', en: 'Data Audit' }, value: '47/47 OK' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/bag-budget-finder',
    liveUrl: 'https://hyclzq20042004.github.io/bag-budget-finder/',
    repoVisibility: 'private',
    repoName: 'bag-budget-finder',
    accent: 'amber',
    miniLab: 'vitrine-ruler',
  },
  {
    id: 'dont-forget',
    code: 'APP-06',
    title: {
      zh: '别忘啦 · Dont Forget 场景化提醒 App',
      en: 'Dont Forget · Scene-Based OCR Checklist App',
    },
    subtitle: {
      zh: 'Flutter / Dart 3.12 + Riverpod 3 + 设备端中文 OCR + Web 图片压缩 · v1.0.0 正式版',
      en: 'Flutter / Dart 3.12 + Riverpod 3 + On-Device Chinese OCR + Web Image Compression · v1.0.0 Release',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立架构与跨平台开发 (v1.0.0)', en: 'Solo Architect & Cross-Platform Engineer (v1.0.0)' },
    summary: {
      zh: '专为健忘时刻打造的纯本地场景检查应用（v1.0.0，Android APK + Web PWA 双端已同步 GitHub）。到点不仅响铃，还进入出门/高铁/登机等专属检查清单并语音播报未完成项；支持车票/机票截图本地 OCR 与 Web 端图片压缩。',
      en: 'Local-only scene checklist reminder app (v1.0.0, Android APK + Web PWA synced on GitHub). Triggers voice-announced departure checks (flight, train, daily) and extracts dates/seats/gates from ticket screenshots using on-device Google ML Kit OCR plus Web image compression.',
    },
    highlights: {
      zh: [
        '内置 6 大生活出行场景模板、3 种防误触确认模式（点击/长按/二次确认）与漏检重要项语音强警告机制。',
        '集成 Google ML Kit 中文设备端 OCR + Web 端截图压缩，自动提取车次/航班/检票口/座位，零图片上传云端。',
        'v1.0.0 正式收官：Riverpod 3 + Hive 本地持久化 + 108 个单元与组件测试 + 双语 README + Web PWA 部署。',
      ],
      en: [
        '6 built-in departure scene templates, 3 anti-accidental confirmation modes & spoken warnings if critical items are skipped.',
        'On-device Chinese ML Kit OCR + Web image compression parses train/flight tickets into structured itineraries with zero cloud uploads.',
        'Finalized v1.0.0 release: Riverpod 3, Hive DB, 108 unit/widget tests, bilingual README & Web PWA edition.',
      ],
    },
    tech: ['Flutter', 'Dart 3.12', 'Riverpod 3', 'Hive DB', 'ML Kit OCR', 'v1.0.0'],
    metrics: [
      { label: { zh: '正式版本 / 测试', en: 'Release / Tests' }, value: 'v1.0.0 · 108 Pass' },
      { label: { zh: '支持平台', en: 'Targets' }, value: 'Android + Web' },
      { label: { zh: '隐私架构', en: 'Privacy' }, value: '100% Local' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/dont_forget_app',
    liveUrl: 'https://hyclzq20042004.github.io/dont_forget_app/',
    repoVisibility: 'private',
    repoName: 'dont_forget_app',
    accent: 'emerald',
    miniLab: 'none',
  },
  {
    id: 'apocalypse-godot',
    code: 'GAM-07',
    title: {
      zh: '《末日营地：无限生存》· Godot 4.7 像素重制版',
      en: 'Apocalypse Camp: Infinite Survival (Godot 4.7)',
    },
    subtitle: {
      zh: 'Godot 4.7 GDScript · 640×360 整数像素缩放 · 数据驱动 RC 发布候选',
      en: 'Godot 4.7 GDScript · 640×360 Integer Pixel Art · Data-Driven Release Candidate',
    },
    category: 'games',
    year: '2026',
    role: { zh: '独立迁移架构与游戏工程', en: 'Solo Game Systems & Migration Engineer' },
    summary: {
      zh: '将原 Web 生存策略游戏完整重构迁移至 Godot 4.7 引擎。采用 8 大 Autoload 单例 + EventBus 解耦 + 23 个 JSON 数据表完全数据驱动，达成 5122/5122 逐叶数据校验与 689 项回归断言全通过的 RC 版本。',
      en: 'Complete engine migration of a post-apocalyptic base-management & survival-strategy game from web JS to Godot 4.7 (640×360 pixel viewport). Engineered with 8 autoload singletons, EventBus decoupling, 23 JSON data schemas, 5,122 leaf checks & 689 passing regression assertions.',
    },
    highlights: {
      zh: [
        '完整「白天经营 → 四面防线夜战 → 特别行动三小游戏 → 巢穴突入」主循环 + 32×28 城市搜寻沙盘 + 无人机救援。',
        '零硬编码数值：全部平衡参数由 23 份 JSON 驱动，Node.js 工具链自动完成 5122/5122 逐叶等价校验。',
        '31 个测试场景 + 集成测试共 689 项断言 0 失败（P0=0, P1=0），已验证 Windows x86_64 独立可执行文件导出。',
      ],
      en: [
        'Full Day Management → 4-Perimeter Night Defense → 3 Action Minigames → Nest Assault loop with 32×28 city sandbox & drones.',
        '100% data-driven balance across 23 JSON files verified by Node.js tooling (5,122/5,122 leaf parity checks passed).',
        '31 automated test scenes & integration suites with 689 passing assertions (0 failures, P0=0, P1=0) and verified Windows release build.',
      ],
    },
    tech: ['Godot 4.7', 'GDScript', 'EventBus Arch', 'JSON Data-Driven', 'Node.js Tooling', 'Windows Export'],
    metrics: [
      { label: { zh: '数据逐叶校验', en: 'Data Leaf Checks' }, value: '5122 / 5122' },
      { label: { zh: '回归测试断言', en: 'Regression Asserts' }, value: '689 Pass' },
      { label: { zh: '场景数量', en: 'Godot Scenes' }, value: '42 .tscn' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/apocalypse-godot',
    repoVisibility: 'private',
    repoName: 'apocalypse-godot',
    accent: 'violet',
    miniLab: 'none',
  },
  {
    id: 'tiny-break',
    code: 'GAM-08',
    title: {
      zh: '桌边小憩 · Tiny Break 治愈系程序化桌宠',
      en: 'Tiny Break · Procedural C# Desktop Companion',
    },
    subtitle: {
      zh: 'Godot 4.7 + C# (.NET 8) · v2.4.0「动物的家 · 回窝睡觉 · 陪你长大」· 零位图纯代码绘制 12 位伙伴',
      en: 'Godot 4.7 + C# (.NET 8) · v2.4.0 Animal Home, Wallpaper Nest & 4-Stage Growth · 12 Zero-Bitmap Pets',
    },
    category: 'games',
    year: '2026',
    role: { zh: '独立程序化图形与客户端开发 (v2.4.0)', en: 'Solo Procedural Graphics & C# Engineer (v2.4.0)' },
    summary: {
      zh: '基于 Godot 4.7 + C# (.NET 8) 打造的 Windows 逐像素透明桌宠，已持续迭代至 v2.4.0：零外部位图，纯代码绘制 12 位伙伴 4 阶段成长造型，并新增三主题「动物的家」小屋布置、最多 3 只宝宝同屏玩耍、讲故事与窗台开花、全家福 PNG 相册、一键生成桌面小屋壁纸「回窝睡觉」与 Open-Meteo 实时天气联动。',
      en: 'Windows 220×220 per-pixel transparent desktop pet built with Godot 4.7 + C# (.NET 8), evolved to v2.4.0: 12 100%-code-drawn companions across 4 growth morphologies, 3-theme Animal Home interior decorating, up to 3 simultaneous desktop pets, storytime & windowsill blooms, PNG family album, dynamic desktop-wallpaper nest sleeping & Open-Meteo live weather sync.',
    },
    highlights: {
      zh: [
        'v2.4.0 四阶段成长与形态演化：12 位纯代码伙伴均拥有幼年期（奶嘴围兜）、成长期（背带裤）、青春期（校服书包）与成熟期专属外观与招牌微表情，成长装束免费解锁。',
        'v2.1–v2.3 动物的家、动态桌面壁纸与多宠同屏：三套主题小屋自由拖拽摆放家具并可渲染为 Windows 桌面壁纸（记住三只宝宝各自窝位，点击「回窝睡觉」自动归巢）；支持最多 3 只宝宝到桌面互动、Open-Meteo 实况天气（雨伞/围巾）、讲故事、窗台开花与全员「拍全家福」PNG 导出。',
        '桌面物理、3D 花园屏保与健康陪伴：新增 Habitat 花园屏保模式（支持 .scr 导出与 3D 旋转微缩动物舞台），保留甩出反弹/扒窗、45 分钟久坐提醒、8 种休息引导、18 件装扮 + 14 件穿透家具与 v8 防污染存档。',
      ],
      en: [
        'v2.4.0 Four-Stage Procedural Growth: all 12 code-drawn companions evolve across Baby, Young, Teen & Adult forms with bespoke ears, tails, wings, outfits & signature preview animations.',
        'v2.1–v2.3 Animal Home, Wallpaper Nests & Multi-Pet Desktop: decorate 3-theme interiors, export the room as a Windows desktop wallpaper remembering 3 nest beds for "Sleep in Nest", invite up to 3 pets onto the desktop, sync Open-Meteo live weather, tell stories, bloom windowsill flowers & shoot PNG family portraits.',
        'Physics, 3D Habitat Screensaver & Wellness: added .scr Habitat screensaver & miniature 3D turntable stage (GardenAnimal), throw-and-bounce & window-perching physics, 45-min reminders, 8 guided rests & v8 JSON migration.',
      ],
    },
    tech: ['Godot 4.7', 'C# (.NET 8)', 'Procedural 2D Art', 'Dynamic Wallpaper', 'Open-Meteo Weather', 'v2.4.0'],
    metrics: [
      { label: { zh: '外部图片依赖', en: 'Bitmap Assets' }, value: '0 (100% Code)' },
      { label: { zh: '伙伴与成长阶段', en: 'Pets & Stages' }, value: '12 Pets × 4 Ages' },
      { label: { zh: '最新版本', en: 'Latest Build' }, value: 'v2.4.0' },
    ],
    coverImage: './assets/tinybreak-trio.png',
    gallery: [
      {
        src: './assets/tinybreak-trio.png',
        caption: {
          zh: 'Tiny Break 实机透明渲染 — 零位图纯 C# 代码绘制的烤薯龙、小橘猫与泡泡蛙雨天打伞合影',
          en: 'Tiny Break Live Render — 100% Code-Drawn Procedural Dragon, Cat & Frog Under Umbrellas',
        },
      },
      {
        src: './assets/tinybreak-ages.jpg',
        caption: {
          zh: 'v2.4.0「陪你长大」四阶段成长图鉴 — 幼年期 / 成长期 / 青春期 / 成熟期纯代码造型演化',
          en: 'v2.4.0 Four-Stage Procedural Growth Sheet — Baby, Young, Teen & Adult Morphologies',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/TinyBreak',
    repoVisibility: 'private',
    repoName: 'TinyBreak',
    accent: 'amber',
    miniLab: 'tinybreak-pet',
  },
  {
    id: 'blackboard',
    code: 'APP-09',
    title: {
      zh: 'Blackboard · 小黑板桌面思考台',
      en: 'Blackboard · Instant Desktop Sketch & Markup Studio',
    },
    subtitle: {
      zh: 'Electron + 原生 HTML5 Canvas + IndexedDB v2 · 快捷键随时召唤',
      en: 'Electron + Vanilla HTML5 Canvas + IndexedDB v2 · Global Ctrl+Alt+B Summon',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立桌面端开发 (v2.0.0 MIT)', en: 'Solo Desktop Engineer (v2.0.0 MIT)' },
    summary: {
      zh: '一块极简木框桌面思考台：集六色粉笔手写小黑板、纯文本备忘录与 Ctrl+V 截图即时批注于一体。多标签工作区自动落盘 IndexedDB，支持窗口置顶、双层原图坐标批注与零依赖 CDP 冒烟测试。',
      en: 'A minimal wooden-framed desktop thinking workspace unifying smooth 6-color chalkboard sketching, memo tabs, and Ctrl+V screenshot annotation. Persists tabs & image blobs to IndexedDB v2 with strict CSP sandbox and zero-dep CDP smoke testing.',
    },
    highlights: {
      zh: [
        '离屏缓存 + requestAnimationFrame 平滑粉笔笔迹、文字块拖拽编辑与 .json 二次编辑工程导出。',
        '双层 Canvas 原图坐标截图批注（缩放不偏移），支持画笔、荧光笔、箭头、矩形框与原图分辨率一键复制。',
        'Electron 安全加固（contextIsolation + sandbox + 严格 CSP）+ 退出前事务落盘协调 + 跨平台安装包配置。',
      ],
      en: [
        'Offscreen-buffered rAF smooth chalk strokes, movable text blocks, PNG copy & re-editable .json project export.',
        'Dual-layer native-resolution screenshot annotation canvas (zoom-invariant coordinates) with pen, highlighter, arrows & boxes.',
        'Hardened Electron security (contextIsolation, sandbox, strict CSP), graceful IndexedDB flush on exit & CDP smoke test.',
      ],
    },
    tech: ['Electron 31', 'HTML5 Canvas', 'IndexedDB v2', 'Global Shortcuts', 'CDP Smoke Test', 'MIT'],
    metrics: [
      { label: { zh: '全局召唤热键', en: 'Global Hotkey' }, value: 'Ctrl+Alt+B' },
      { label: { zh: '核心模式', en: 'Work Modes' }, value: '3 Studios' },
      { label: { zh: '发行版本', en: 'Release' }, value: 'v2.0.0' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/Blackboard',
    repoVisibility: 'private',
    repoName: 'Blackboard',
    accent: 'emerald',
    miniLab: 'blackboard-pad',
  },
  {
    id: 'quickshelf',
    code: 'APP-10',
    title: {
      zh: '快捷盒 · QuickShelf v3.0 桌面效率总控台',
      en: 'QuickShelf v3.0 · Native Windows Productivity Hub',
    },
    subtitle: {
      zh: 'C# / .NET 8 + WPF 纯原生（零 Electron/WebView2）· 工作台 / 全局拼音搜索 / 统一速记 / 服务总控',
      en: 'Native C# / .NET 8 + WPF (Zero Electron) · Workbench · Pinyin Mini-Search · Memos · Service Console',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立 Windows 客户端开发 (v3.0.0)', en: 'Solo Native Windows Systems Developer (v3.0.0)' },
    summary: {
      zh: '无 Electron / 无浏览器内核、托盘常驻 CPU 接近 0% 的纯原生 .NET 8 + WPF 桌面效率总控台（v3.0.0）。整合桌面管家（零弹窗直拖 .lnk + 托管清空桌面）、云盘同步 Markdown 速记本、进程树真关闭、本地 Web 服务控制台、悬浮暂存架与离线拼音全局搜索（Alt+Q / Ctrl+K）。',
      en: 'Zero-Electron, ~0%-idle-CPU native .NET 8 + WPF Windows command center (v3.0.0) unifying 5 core modules + Workbench: zero-popup desktop shortcut manager, cloud-synced Markdown memos, process-tree killer with safety whitelist, local Web service console, floating staging shelf & offline Pinyin global search.',
    },
    highlights: {
      zh: [
        'v3.0 工作台与多步工作空间：自由编排快捷项/Web 服务/速记的顺序、延迟与失败策略；v2.5 桌面健康检查可一键分类、查重、修复并支持撤销。',
        'v2.2 全局迷你搜索（Alt+Q / Ctrl+K）：基于 TinyPinyin.Net 支持中文离线拼音、首字母与 `>` 命令模式，毫秒级检索快捷项、速记正文与服务端口。',
        '五大核心模块 + v2.6 数据防丢护栏：零弹窗直拖解析高清 .ico、独立 .md 云同步速记本、不可绕过红线白名单进程清理、HTTP HEAD 服务巡检、31 天滚动配置快照与草稿恢复。',
      ],
      en: [
        'v3.0 Workbench & Multi-Step Workspaces: chain shortcuts, web services & memos with custom delays and failure policies; v2.5 Desktop Audit inspects & repairs broken .lnk/.url items with session undo.',
        'v2.2 Global Mini-Search (Alt+Q / Ctrl+K): offline Chinese Pinyin & initials search (TinyPinyin.Net) + ">" command mode across shortcuts, memo contents, and service ports.',
        '5 Core Modules + v2.6 Safety: zero-popup .lnk drag & HD .ico decoding, cloud-synced Markdown memos, whitelisted process-tree killer, HTTP HEAD service logs & 31-slot version history.',
      ],
    },
    tech: ['C# / .NET 8', 'Native WPF', 'TinyPinyin Search', 'Atomic Cloud Sync', 'Process Tree Guard', 'v3.0.0'],
    metrics: [
      { label: { zh: '最新版本', en: 'Latest Release' }, value: 'v3.0.0 Native' },
      { label: { zh: '核心效率模块', en: 'Core Modules' }, value: '5 + Workbench' },
      { label: { zh: '版本快照保护', en: 'History Slots' }, value: '31d + 20 Drafts' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/QuickShelf',
    repoVisibility: 'private',
    repoName: 'QuickShelf (v3.0.0)',
    accent: 'cyan',
    miniLab: 'none',
  },
  {
    id: 'hajimi-clock',
    code: 'APP-11',
    title: {
      zh: '哈基米闹钟 · Hajimi Clock v0.4.0',
      en: 'Hajimi Clock v0.4.0 · Desktop Schedule & Companion',
    },
    subtitle: {
      zh: 'Electron 45 + React + TypeScript · 悬浮桌搭 / 番茄钟 / 抽象战报 PNG / 素材工坊 · 144 Vitest 全过',
      en: 'Electron 45 + React + TypeScript · Floating Companion / Pomodoro / Analytics PNG / 144 Vitest Passing',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立全栈与桌面应用开发 (v0.4.0 MIT)', en: 'Solo Electron & UI Engineer (v0.4.0 MIT)' },
    summary: {
      zh: '从闹钟进化为完整的桌面日程与番茄专注助手（v0.4.0，Electron 45.7 + GitHub Pages 网页预览）：融合贴边半隐藏悬浮桌搭、红温等级与 Lv.3 鼠标穿透弹幕、演示免打扰、中文 TTS 播报、素材工坊、七天复盘 PNG 抽象战报、macOS Apple Silicon 平台分支与 144/144 Vitest 跨时区边界测试。',
      en: 'Evolved into a complete desktop schedule & Pomodoro assistant (v0.4.0 on Electron 45.7 + live web preview): edge-docking cat companion, escalating Red-Temp rage levels with Lv.3 click-through danmaku, Presentation DND, custom Asset Workshop, Chinese TTS, 7-day PNG battle reports, macOS Apple Silicon target & 144/144 Vitest tests.',
    },
    highlights: {
      zh: [
        'v0.4.0 稳定性与多端演进：修复重复闹钟次日停用、贪睡取消状态与删除误记等 4 项回归，17 个测试文件共 144 项测试连续三轮全过（覆盖跨午夜倒计时、多时区夏令时 DST 与旧档恢复），新增 macOS 菜单栏/Dock 与 Apple Silicon DMG 构建入口。',
        '完整日程闭环与趣味工坊：今日计划标签筛选与子任务、悬浮桌搭贴边半隐藏、任务栏缩略图控时、演示免打扰、魔性哈气/电子木鱼、极速心算/长按安抚关铃挑战与 5 状态本地素材工坊。',
        '严格发行验证：Windows 解包与便携/NSIS 双包启动验收，app.asar 42 个构建文件逐项校验一致，支持 schemaVersion 3 无损旧档迁移与七天战报 PNG 导出。',
      ],
      en: [
        'v0.4.0 Hardening & Cross-Platform: fixed 4 repeat-alarm & snooze edge cases with 144/144 Vitest tests passing 3 consecutive rounds (cross-midnight, multi-timezone DST, legacy recovery) plus macOS menu-bar/Dock & Apple Silicon DMG build branch.',
        'Daily Workflow & Workshop: tagged checklists, edge-docking desktop companion, taskbar thumbnail controls, Presentation DND, Lv.3 click-through danmaku, speed-math/pet-hold challenges & 5-state Asset Workshop.',
        'Verified Packaging: Windows NSIS & portable releases with 42-file app.asar parity audit, schema v3 migration & 7-day PNG analytics export.',
      ],
    },
    tech: ['Electron 45', 'React 18', 'TypeScript', 'Web Audio + TTS', 'Vitest (144)', 'GitHub Pages'],
    metrics: [
      { label: { zh: 'Vitest 单元测试', en: 'Vitest Suite' }, value: '144 / 144' },
      { label: { zh: '发行版本', en: 'Release' }, value: 'v0.4.0 MIT' },
      { label: { zh: '七天复盘导出', en: 'Analytics' }, value: 'PNG + Clipboard' },
    ],
    coverImage: './assets/hajimi-dark.png',
    gallery: [
      {
        src: './assets/hajimi-dark.png',
        caption: {
          zh: 'v0.4.0 深色主题计划中心 — 中文时段显示、免打扰切换与红温伴宠状态',
          en: 'v0.4.0 Dark Mode Schedule Hub — Chinese Time Periods, DND & Companion Status',
        },
      },
      {
        src: './assets/hajimi-report.png',
        caption: {
          zh: 'v0.4.0 七天复盘与每日抽象战报 — 历史日期回看、一键导出 PNG 或复制剪贴板',
          en: 'v0.4.0 7-Day Analytics & Daily Battle Report — History Picker & One-Click PNG Export',
        },
      },
      {
        src: './assets/hajimi-ring.png',
        caption: {
          zh: '打鼓叫醒动画实机验收截图',
          en: 'Drum Wake-Up Animation — Real E2E Capture',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/hajimi-clock',
    liveUrl: 'https://hyclzq20042004.github.io/hajimi-clock/',
    repoVisibility: 'private',
    repoName: 'hajimi-clock (v0.4.0)',
    accent: 'violet',
    miniLab: 'none',
  },
  {
    id: 'intel-center',
    code: 'AGT-12',
    title: {
      zh: '个人情报中心 · Personal Intelligence Center',
      en: 'Personal Intelligence Center',
    },
    subtitle: {
      zh: 'Node.js 24 + Cheerio + XML Parser + Playwright · 降噪本地情报雷达',
      en: 'Node.js 24 + Cheerio + XML Parser + Playwright · Local Low-Noise Intel Radar',
    },
    category: 'agentic',
    year: '2026',
    role: { zh: '独立全栈与爬虫引擎开发', en: 'Solo Full-Stack & Collector Engineer' },
    summary: {
      zh: '「少一些信息噪声，多一点值得关注。」纯本地运行的个人信息聚合中心，遵循 robots.txt 采集开发动态、学术进展与职业截止日期，以证据驱动原则过滤未核实内容并自动测试响应式界面。',
      en: '"Less information noise, more signal." A standalone local intelligence aggregator tracking dev updates, research milestones, and verified career deadlines — featuring robots-aware collectors, strict evidence-backed deadline cards, and automated multi-viewport Playwright audits.',
    },
    highlights: {
      zh: [
        '原生 Node.js 24 ESM 架构 + Cheerio + fast-xml-parser，支持 RSS/Atom/HTML 多源先测后启与严格 robots 规则检查。',
        '证据驱动 UI：绝不把普通更新伪装成高优告警，截止日期卡片仅呈现附带来源证据的核实日期。',
        '配套单元测试、实时源测试与 390px / 1024px / 桌面三端 Playwright 截图证据留档。',
      ],
      en: [
        'Native Node.js 24 ESM backend with Cheerio & fast-xml-parser, robots.txt enforcement & test-before-enable source onboarding.',
        'Evidence-first UX separating routine updates from high-priority verified deadlines without AI hallucination.',
        'Complete test suite: unit tests, live collector tests & multi-viewport (390px / 1024px / desktop) Playwright verification.',
      ],
    },
    tech: ['Node.js 24 ESM', 'Cheerio', 'fast-xml-parser', 'Playwright', 'Robots Parser', 'Local Store'],
    metrics: [
      { label: { zh: '运行架构', en: 'Architecture' }, value: 'Zero-Cloud' },
      { label: { zh: '多端验收', en: 'Viewport Audits' }, value: '3 Breakpoints' },
      { label: { zh: '测试覆盖', en: 'Test Layers' }, value: 'Unit + Live + E2E' },
    ],
    coverImage: './assets/intel-center.png',
    gallery: [
      {
        src: './assets/intel-center.png',
        caption: {
          zh: '个人情报中心桌面端实机截图（已通过 Playwright 自动化验收）',
          en: 'Personal Intelligence Center Desktop Screenshot (Playwright Verified)',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/personal-intel-hub',
    repoVisibility: 'public',
    repoName: 'personal-intel-hub',
    accent: 'emerald',
    miniLab: 'none',
  },
  {
    id: 'memory-journal-suite',
    code: 'APP-13',
    title: {
      zh: '《吃好饭》&《恋爱回忆记录》· 本地记忆长图套件',
      en: 'Chi Hao Fan & Love Memory · Local-First Journal Suite',
    },
    subtitle: {
      zh: 'React + TypeScript + Dexie (IndexedDB) + 2× 高清长图排版导出引擎',
      en: 'React + TypeScript + Dexie (IndexedDB) + 2× HD Long-Image Editorial Export Engine',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立产品设计与前端工程', en: 'Solo Product Designer & Frontend Engineer' },
    summary: {
      zh: '两款同样坚持「零后端、纯本地 IndexedDB 存储照片与故事」的生活仪式感 Web 应用：把每一顿值得记住的饭与恋爱纪念瞬间，通过确定性时段精选算法与多套杂志/手账/胶片模板一键生成 2× 高清分享长图。',
      en: 'Twin local-first IndexedDB web apps capturing meaningful meals ("Chi Hao Fan") and relationship milestones ("Love Memory"). Features client-side image compression, deterministic highlight selection across 6 time buckets, and 2× HD PNG export in 6 bespoke editorial templates.',
    },
    highlights: {
      zh: [
        'Dexie (IndexedDB) 本地存储照片 Blob 与缩略图，零云端依赖；双项目均于 2026.12 同步 GitHub v1.0 正式版并接入单元测试 CI 门禁与离线 Service Worker。',
        '《吃好饭》新增饭友/餐厅重命名合并工具、防抖草稿与全屏灯箱，内置 5 套真实模板（温暖手账 / 餐厅菜单 / 生活杂志 / 深夜食堂 / 胶片食记），通过 55 项 Playwright 端到端验收。',
        '《恋爱回忆记录》v1.0 上线合并恢复导入、确定性 6 时段高光筛选算法（星标 > 有图 > 时间）、离线 SW 与三套可微调模板。',
      ],
      en: [
        'Dexie (IndexedDB) stores photo blobs & thumbnails 100% locally; both apps shipped v1.0 on GitHub in Dec 2026 with unit-test CI gates and subpath-safe offline Service Workers.',
        'Chi Hao Fan adds a companion/restaurant rename-merge tool, debounced drafts, lightbox & 5 templates (Journal / Menu / Magazine / Midnight Diner / Film Strip), passing 55 Playwright E2E checks.',
        'Love Memory v1.0 adds merge restore, deterministic 6-bucket highlight curation, offline SW & live pre-export editor across 3 themes.',
      ],
    },
    tech: ['React 18', 'TypeScript', 'Dexie / IndexedDB', 'PWA Service Worker', 'html-to-image (2× PNG)', '55 E2E Pass'],
    metrics: [
      { label: { zh: '长图排版模板', en: 'Editorial Templates' }, value: '8 Themes' },
      { label: { zh: '导出清晰度', en: 'Export Scale' }, value: '2× Retina PNG' },
      { label: { zh: '端到端验收', en: 'Playwright E2E' }, value: '55 Pass · PWA' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/chi-hao-fan',
    liveUrl: 'https://hyclzq20042004.github.io/chi-hao-fan/',
    extraLinks: [
      {
        label: { zh: '恋爱回忆 (在线)', en: 'Love Memory Live' },
        url: 'https://hyclzq20042004.github.io/love-memory-journal/',
        kind: 'live',
      },
      {
        label: { zh: 'love-memory-journal', en: 'love-memory-journal' },
        url: 'https://github.com/HycLzq20042004/love-memory-journal',
        kind: 'github',
      },
    ],
    repoVisibility: 'private',
    repoName: 'chi-hao-fan & love-memory-journal',
    accent: 'rose',
    miniLab: 'none',
  },
  {
    id: 'worldcup-and-opencode',
    code: 'APP-14',
    title: {
      zh: '轻投 VoteHub · 通用多主题投票发布站',
      en: 'VoteHub · Universal Multi-Theme Polling Platform',
    },
    subtitle: {
      zh: '由「世界杯好友预测」全面重构升级 · 6 套 WCAG 主题 × 4 种投票玩法 × Canvas 海报导出 × PWA',
      en: 'Upgraded from World Cup Predictor · 6 WCAG Themes · 4 Voting Modes · PNG Report Poster · PWA',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立产品设计、前端架构与 PWA 开发', en: 'Solo Product Designer & Zero-Dep Web Engineer' },
    summary: {
      zh: '由早期「世界杯好友预测」全面升级重构的零依赖通用投票发布站：支持单选/多选/评分打分/赛事比分 4 种玩法、8+ 自定义题材、6 套 WCAG AA 主题皮肤与深浅模式、盲投防跟风、开放提名、Canvas 高清战报 PNG 海报与 UTF-8 CSV 导出，并通过 ?s=... 快照 URL 免后端跨设备分享。',
      en: 'Zero-dependency universal polling web app evolved from the World Cup predictor: 4 voting modes (Single / Multi / 5★-10pt Rating / Match Score), 8+ topics, 6 WCAG AA themes & 5 cover textures, blind anti-bandwagon voting, open nominations, Canvas PNG report posters, CSV export, PWA offline support & backend-less ?s=... snapshot sharing.',
    },
    highlights: {
      zh: [
        '6 套 WCAG AA 达标主题皮肤 + 5 种封面质感 + 浅/深外观一键切换，支持自动从旧版 v1 世界杯存档平滑迁移。',
        '完整防跟风与运营闭环：盲投（投后可见结果）、固定匿名编号、截止前修改、一句话观点留言、置顶排序与无原生弹窗应用内管理后台。',
        '数据可视化与跨端分享：动态环形图与排名进度条、一键生成高清 Canvas 战报 PNG 与群聊摘要，支持 URL 快照 (?s=...) 与整站 JSON 合并备份。',
      ],
      en: [
        '6 WCAG AA themes, 5 cover textures & light/dark toggle with seamless auto-migration from legacy v1 World Cup data.',
        'Complete anti-bandwagon & admin suite: blind voting, anonymous IDs, edits before deadline, opinion notes, pinning & custom in-app modals.',
        'Live analytics & sharing: animated donut charts, Canvas HD PNG report posters, UTF-8 CSV export & serverless ?s=... cross-device URL snapshots.',
      ],
    },
    tech: ['Vanilla JS / CSS', 'PWA Service Worker', 'Canvas PNG Poster', 'URL Snapshot (?s=)', 'WCAG AA Themes', 'CSV Export'],
    metrics: [
      { label: { zh: '主题与投票玩法', en: 'Themes / Modes' }, value: '6 Themes · 4 Modes' },
      { label: { zh: '运行依赖', en: 'Runtime Deps' }, value: '0 (PWA Offline)' },
      { label: { zh: '在线预览', en: 'Live Pages' }, value: 'Deployed' },
    ],
    coverImage: './assets/worldcup-mobile.png',
    gallery: [
      {
        src: './assets/worldcup-mobile.png',
        caption: {
          zh: '早期「世界杯好友预测」移动端原型走查图（已升级重构为通用多主题「轻投 VoteHub」）',
          en: 'Original World Cup Mobile H5 QA Capture (Upgraded into Universal VoteHub Platform)',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/worldcup-friend-predictor',
    liveUrl: 'https://hyclzq20042004.github.io/worldcup-friend-predictor/',
    repoVisibility: 'private',
    repoName: 'VoteHub / worldcup-friend-predictor',
    accent: 'cyan',
    miniLab: 'none',
  },
  {
    id: 'harness-lab',
    code: 'AGT-16',
    title: {
      zh: 'Harness Lab · 异构 AI 编码智能体并行竞技场',
      en: 'Harness Lab · Parallel Arena for AI Coding Agents',
    },
    subtitle: {
      zh: 'Bun + TypeScript · 隔离 Git Worktree 并行评测 Codex / OpenCode / CLI 代理 · Task Contract 门禁',
      en: 'Bun + TypeScript · Isolated Git Worktree Arena for Codex / OpenCode / CLI Harnesses · Task Contracts',
    },
    category: 'agentic',
    year: '2026',
    role: { zh: '独立评测基础设施与智能体工具链开发', en: 'Solo AI Eval Infrastructure & Tooling Engineer' },
    summary: {
      zh: '专为横向对比与协同不同 AI 编码代理（Codex、OpenCode、自定义 CLI）构建的并行竞技场 CLI：为每位参赛代理创建独立隔离的 Git Worktree，强制校验 .opencode/task-contract.json 允许/禁止路径白名单与黑名单，自动执行验收命令并汇总 Token、耗时与成本生成 Markdown 评分榜。',
      en: 'Parallel evaluation arena CLI built with Bun + TypeScript for benchmarking heterogeneous AI coding agent harnesses (Codex, OpenCode, arbitrary CLI): isolates every contestant inside its own Git worktree, enforces .opencode/task-contract.json allow/deny path boundaries, runs automated verify commands & renders scored Markdown leaderboards with token/cost telemetry.',
    },
    highlights: {
      zh: [
        '可插拔多代理适配器架构：内置 codex.ts、opencode.ts 与通用 command.ts 适配器，支持 `doctor` 环境自检与 `--only` 定向复测。',
        '严格契约边界（contract.ts）：强制解析并拦截越界改动文件（deny 优先于 allow），保护业务源码不受并行实验污染，报告统一外部落盘。',
        '端到端自动计分与可观测性：串联 diff 采集、超时控制验证命令执行、Token / 缓存命中 / 预估美元成本统计与自动化对比报告。',
      ],
      en: [
        'Pluggable multi-harness adapters (codex, opencode, generic command) with `doctor` environment probes & `--only` subset reruns.',
        'Strict Task Contract gate (allow/deny POSIX globs, deny-wins) preventing out-of-scope edits across isolated worktrees.',
        'Automated diff capture, timed verify-command scoring, token/cache/cost telemetry & Markdown scoreboard generation.',
      ],
    },
    tech: ['Bun', 'TypeScript', 'Git Worktrees', 'Codex + OpenCode', 'Task Contracts', 'Token Telemetry'],
    metrics: [
      { label: { zh: '隔离执行架构', en: 'Isolation' }, value: 'Git Worktrees' },
      { label: { zh: '契约门禁', en: 'Boundary Gate' }, value: 'Allow/Deny Glob' },
      { label: { zh: '支持代理', en: 'Adapters' }, value: 'Codex · OpenCode' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/opencode-agent-lab',
    repoVisibility: 'private',
    repoName: 'harness-lab (Bun/TS)',
    accent: 'emerald',
    miniLab: 'none',
  },
  {
    id: 'foam-glider',
    code: 'ROB-04',
    title: {
      zh: '纸翼 V0.1 · 参数化手抛滑翔机 CAD / STL 生成器',
      en: 'PaperWing V0.1 · Parametric Foam Glider CAD & STL',
    },
    subtitle: {
      zh: '零依赖纯 Python 参数化建模 · 水密流形 PLA 翼托 STL · OpenSCAD 爆炸图 · 3 页装配图册 PDF',
      en: 'Zero-Dep Python Parametric CAD · Watertight Manifold PLA STLs · OpenSCAD Assembly · 3-Page Blueprint PDF',
    },
    category: 'robotics',
    year: '2026',
    role: { zh: '独立机电结构设计与参数化几何算法', en: 'Solo Airframe Designer & Parametric CAD Engineer' },
    summary: {
      zh: '一套从数学截面直接生成可 3D 打印零件的零依赖 Python CAD 管线（wing span 440 mm / 360 mm 轻木方条机身）：内置耳切法三角剖分、边对称流形水密校验与有向体积核算，一键导出 00-fit 试配块与前/后 2° 安装角双翼托 STL、OpenSCAD 装配模型及 3 页工程装配蓝图 PDF。',
      en: 'Zero-dependency pure-Python parametric CAD script generating 3D-printable wing saddles for a 440mm-span foam glider: implements ear-clipping triangulation, manifold edge-pair validation & signed volume checks to emit watertight PLA STLs (fit gauge + front/rear 2° incidence saddles), an OpenSCAD exploded assembly & a 3-page printable blueprint PDF.',
    },
    highlights: {
      zh: [
        '纯 Python 零外部几何库：按轻木方条宽度与装配间隙（beam + clearance）实时生成无悬垂支撑打印截面，通过有向边对与正体积断言确保 STL 100% 流形水密。',
        '气动与可制造性兼顾：前高后低翼托形成约 2° 安装角与上反角（rise 24 mm），配套 00-fit 快速试配块避免盲打浪费材料。',
        '完整工程交付包：自动生成 OpenSCAD 组装/爆炸视图与 3 页极简工程装配图册 PDF（含备料尺寸、重心基准与试滑排障指南）。',
      ],
      en: [
        'Pure Python geometry kernel: parameterizes beam width & slot clearance into bridge-free STL extrusions verified for edge-pair manifoldness & positive PLA volume.',
        'Thoughtful aerodynamics & DFM: front/rear saddles establish ~2° wing incidence & dihedral (24mm rise), accompanied by a quick-print 00-fit gauge.',
        'Complete maker dossier: OpenSCAD exploded preview + 3-page printable engineering assembly manual PDF with CG balancing & trim troubleshooting.',
      ],
    },
    tech: ['Python CAD', 'Watertight STL', 'OpenSCAD', '3D Printing (PLA)', 'Airframe DFM', 'Blueprint PDF'],
    metrics: [
      { label: { zh: '翼展 / 机身长度', en: 'Span / Length' }, value: '440 × 360 mm' },
      { label: { zh: '几何算法依赖', en: 'Geometry Deps' }, value: '0 (Pure Python)' },
      { label: { zh: '交付图纸', en: 'Deliverables' }, value: '3 STL + 3p PDF' },
    ],
    coverImage: './assets/foam-glider-blueprint.jpg',
    gallery: [
      {
        src: './assets/foam-glider-blueprint.jpg',
        caption: {
          zh: '《纸翼 / 01》V0.1 工程装配总图 — 440mm 翼展、轻木定位刻度与重心基准线',
          en: 'PaperWing V0.1 Engineering Assembly Drawing — 440mm Span, Spar Stations & Initial CG Line',
        },
      },
    ],
    repoVisibility: 'local',
    repoName: 'foam-glider (CAD/STL)',
    accent: 'cyan',
    miniLab: 'none',
  },
  {
    id: 'codex-nightshift',
    code: 'AGT-15',
    title: {
      zh: 'Codex NightShift · 夜间无人值守工坊',
      en: 'Codex NightShift · Unattended Overnight Dev Orchestrator',
    },
    subtitle: {
      zh: 'Electron 35 + React + TypeScript + Windows 计划任务 · 多项目夜间 Codex CLI 编排台 (v0.3.0)',
      en: 'Electron 35 + React + TypeScript + Windows Task Scheduler · Overnight Codex CLI Workbench (v0.3.0)',
    },
    category: 'agentic',
    year: '2026',
    role: { zh: '独立桌面架构与自动化编排开发 (v0.3.0)', en: 'Solo Desktop Systems & Automation Engineer (v0.3.0)' },
    summary: {
      zh: '面向 Windows 10/11 的 AI 夜间无人值守开发编排桌面工具（v0.3.0）。将多项目睡前环境终检雷达、当前分支只读守卫与外部 agent_runs 归档、SQLite WAL + SHA-256 冷备、Win32 原生转义 PowerShell 5.1 执行器、原生 Windows 计划任务错峰调度与早起验收看板整合为一体化工作台。',
      en: 'Windows 10/11 Electron orchestrator (v0.3.0) for unattended overnight Codex CLI runs: preflight hardware/power/proxy radar, read-only branch guard & external agent_runs archiving, SHA-256 WAL backups, Win32-escaped PS 5.1 runner with safe streaming, Task Scheduler staggering & Morning Dashboard.',
    },
    highlights: {
      zh: [
        'v0.3.0 当前分支保护与外部产物归档：排期与启动双重只读校验（分支不符退出码 3 / 脏工作区退出码 5），所有脚本、日志、冷备与报告隔离写入外部 agent_runs 目录零污染业务库。',
        'Win32 故障防护执行器：直启可执行文件 + Win32 参数转义 + stdout/stderr 双路异步采集并修复空行误判，落盘即经 PowerShell Parser::ParseFile 校验 0 语法错误。',
        '早起验收看板与一键克隆：自动发现外部通宵任务、复核 SHA-256 冷备、崩溃断点续跑草稿、克隆到下一晚与四套项目预设（Web / Electron / Godot .NET / Agent）。',
      ],
      en: [
        'v0.3.0 Branch Guard & External Archiving: dual read-only verification at schedule & launch (exit 3/5), archiving scripts, logs, SHA-256 WAL backups & reports cleanly outside business repos.',
        'Hardened PS 5.1 / Win32 Runner: direct executable invocation with Win32 arg escaping, concurrent stdout/stderr streaming & empty-line-safe logging verified via Parser::ParseFile.',
        'Morning Dashboard & Clone-to-Next-Night: auto-discovers external overnight jobs, verifies SHA-256 integrity, generates resume drafts & exports versioned JSON configs.',
      ],
    },
    tech: ['Electron 35', 'React 18', 'TypeScript', 'Vite 6', 'Vitest', 'PowerShell 5.1', 'Task Scheduler'],
    metrics: [
      { label: { zh: '发行版本', en: 'Release' }, value: 'v0.3.0' },
      { label: { zh: '安全冷备', en: 'Backup Guard' }, value: 'SHA-256 WAL' },
      { label: { zh: '调度引擎', en: 'Scheduler' }, value: 'Win Task Sched' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/CodexNightShift',
    repoVisibility: 'private',
    repoName: 'CodexNightShift (v0.3.0)',
    accent: 'emerald',
    miniLab: 'none',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'robotics',
    name: { zh: '具身智能 & 仿真', en: 'Robotics & Sim' },
    score: 97,
    color: '#22d3ee',
    items: ['Isaac Sim 6.2 (Closed-Loop T-Shirt Fold)', 'Isaac Lab v3.0 / Newton PPO', 'Native MuJoCo & ZeroMQ VLA', 'AgileX PiPER 4-Arm USD Twin', 'π₀.₅ VLA Workflow', 'Parametric Python CAD / STL'],
    linkedProjectIds: ['piper-robotics', 'piper-mujoco-twin', 'piper-reach', 'foam-glider'],
  },
  {
    id: 'hardware',
    name: { zh: 'FPGA & 硬件测试', en: 'FPGA & Hardware' },
    score: 88,
    color: '#f59e0b',
    items: ['Verilog HDL & FSM', 'Xilinx Vivado', 'Oscilloscope & Multimeter', 'FPGA/MCU Flashing', 'KiCad PCB & OpenSCAD', 'MATLAB & AutoCAD'],
    linkedProjectIds: ['piper-robotics', 'foam-glider'],
  },
  {
    id: 'agentic',
    name: { zh: 'VLM 微调 & 智能体', en: 'VLM & Agentic AI' },
    score: 96,
    color: '#10b981',
    items: ['Qwen3.5-2B BF16 LoRA', 'Harness Lab (Parallel Arena)', 'AgentScope 3D Globe & MCP', 'Sherpa-ONNX Offline ASR', 'PyTorch / CUDA sm_120', 'Playwright Automation'],
    linkedProjectIds: ['chartqa-lora', 'agentscope-fyp', 'harness-lab', 'intel-center', 'codex-nightshift'],
  },
  {
    id: 'fullstack',
    name: { zh: '跨端应用 & 桌面端', en: 'Full-Stack & Apps' },
    score: 94,
    color: '#38bdf8',
    items: ['React 19 & TypeScript', 'Framer Motion & Tailwind v4', 'Electron 35 / 45', 'Flutter v1.0 & Dart', 'C# / .NET 8 WPF', 'IndexedDB / SQLite WAL'],
    linkedProjectIds: ['la-vitrine', 'dont-forget', 'blackboard', 'quickshelf', 'hajimi-clock', 'memory-journal-suite', 'worldcup-and-opencode'],
  },
  {
    id: 'gamedev',
    name: { zh: '游戏引擎 & 图形学', en: 'Games & Graphics' },
    score: 95,
    color: '#a78bfa',
    items: ['Godot 4.7 (6-District HK 3D / C#)', 'Cocos Creator 3.8.8 & WeChat', 'HTML5 Canvas & WebSocket Rooms', 'Procedural 2D/3D & Atlas Pipeline', 'Tiled TMX & EventBus Arch'],
    linkedProjectIds: ['oaths-shattered-lands', 'bird-rush', 'bird-rush-cocos', 'cantolife', 'apocalypse-godot', 'tiny-break'],
  },
  {
    id: 'cinema',
    name: { zh: 'AI 影视 & 创意工程', en: 'AI Cinema & Media' },
    score: 85,
    color: '#fb7185',
    items: ['Seedance V2 Shot Pipeline', 'Character Consistency Sheets', 'ComfyUI Wan 2.2 Video', 'Animatic & Storyboarding', 'Audio/SRT Mastering'],
    linkedProjectIds: ['8am-short-film', 'oaths-shattered-lands'],
  },
];

export const FILM_SHOTS = [
  { id: 'T01–T04', act: 'Act I', title: { zh: '冷晨惊醒与陀螺自稳', en: '07:55 Cold Wake & Self-Stabilizing Totem' }, desc: { zh: '宿舍压力蒙太奇 → 07:55 猛坐起 → 连续洗漱拿包长镜头 → 金属陀螺落地后诡异自稳暗示梦境。', en: 'Dorm pressure montage -> 07:55 jolt awake -> single-take rush -> spinning totem recovers balance, hinting the dream.' }, tone: 'cyan' },
  { id: 'T05–T09', act: 'Act II', title: { zh: '走廊循环与 B416 审判', en: 'Hallway Loop & B416 Lecture Trial' }, desc: { zh: '两次撞见 Kevin 的循环走廊 → 推门进入 B416 金融课堂 → 教授黑板转身压迫特写。', en: 'Twin hallway encounters with Kevin -> bursting into B416 Finance lecture -> professor courtroom close-up.' }, tone: 'amber' },
  { id: 'T10–T13', act: 'Act III', title: { zh: '镜中异象与梦境觉醒', en: 'Mirror Anomaly & Lucid Awakening' }, desc: { zh: '二次惊醒 → 镜中倒影异常骤退撞桌 → 桌面陀螺摇晃自稳 → Emily 识破循环并坏笑拽走 Kevin。', en: 'Second wake-up -> eerie mirror reflection -> desk totem steadies -> Emily realizes it is a dream and pulls Kevin out.' }, tone: 'rose' },
  { id: 'T14–T17', act: 'Act IV', title: { zh: '维港天台跃落与褪白', en: 'Victoria Harbour Rooftop Leap to White' }, desc: { zh: '香港维港黄昏全景 → 天台边缘对峙与 Kevin 坦白 → 牵手跃出慢坠 → 整个世界彻底褪白。', en: 'Victoria Harbour dusk panorama -> rooftop confrontation & confession -> slow-motion leap -> total fade to pure white.' }, tone: 'violet' },
  { id: 'T18–T24', act: 'Act V', title: { zh: '暖晨现实、陀螺倒下与释然', en: 'Warm Reality, Fallen Totem & Release' }, desc: { zh: '暖晨醒来 → 金属陀螺自然倒下确认现实 → 22 秒第一人称 POV 读完教授邮件 → 一滴泪落屏幕后翻身休息。', en: 'Warm morning wake -> totem topples naturally -> 22s 1st-person POV reading professor email -> single tear & peaceful rest.' }, tone: 'emerald' },
];
