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
    zh: '香港大学电子工程本科生，申请 Robotics & Intelligent Systems 方向硕士。一边在 NVIDIA Isaac Sim / Lab 与真实 PiPER 双臂平台上跑通 VLA π₀.₅ 抓取闭环、在 RTX 5080 上完成 Qwen3.5-2B 多模态 ChartQA BF16 LoRA 消融研究，并在医疗与芯片公司做硬件与 Verilog FPGA 验证；一边持续高产打造 AgentScope 智能体工作台、独立策略游戏、十余款跨平台应用与 AI 电影短片。',
    en: 'HKU Electronic Engineering undergraduate & MSc(Eng) Robotics applicant. Bridging hardware-grounded AI (NVIDIA Isaac Sim/Lab bimanual PiPER manipulation, π₀.₅ VLA, Qwen3.5-2B ChartQA BF16 LoRA ablation, medical hardware R&D, Verilog HDL FPGA) with relentless full-stack shipping: AgentScope FYP workbench, original strategy games, 10+ local-first apps, and AI short cinema.',
  },
  githubStats: {
    totalRepos: 21,
    publicRepos: 4,
    privateRepos: 17,
    shippedProjects: '16+',
    automatedTests: '980+',
    languages: [
      { name: 'TypeScript / JS', pct: 35, color: '#22d3ee' },
      { name: 'Python / PyTorch / Isaac', pct: 26, color: '#10b981' },
      { name: 'C# / GDScript', pct: 17, color: '#f59e0b' },
      { name: 'Verilog / MATLAB', pct: 12, color: '#a78bfa' },
      { name: 'Dart / Flutter', pct: 10, color: '#fb7185' },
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
      zh: 'PiPER 双臂数字孪生 & VLA π₀.₅ 具身操控',
      en: 'AgileX PiPER Bimanual Digital Twin & π₀.₅ VLA',
    },
    subtitle: {
      zh: 'HKU Emerge Robotics · Isaac Sim 6.2 + Isaac Lab 并行仿真 + 真机自主抓取',
      en: 'HKU Emerge Robotics · Isaac Sim 6.2 + Isaac Lab Parallel Sim + Physical Autonomous Grasping',
    },
    category: 'robotics',
    featured: true,
    year: '2026',
    role: {
      zh: '仿真与测试工作流负责人 (Emerge Robotics)',
      en: 'Simulation & Testing Lead (Emerge Robotics)',
    },
    summary: {
      zh: '基于官方 AgileX dual_piper v2 几何与 600mm 臂距搭建高保真 Isaac Sim 数字孪生工作站，结合 RGB-D 视觉检测、逆运动学抓取、Isaac Lab 并行数据采集与 π₀.₅ VLA 真机策略验证。同时协同团队的 COBOT MAGIC 操作工作台实现真机遥操作与部署。',
      en: 'Built an official-geometry AgileX PiPER dual-arm digital twin (600mm base span) in NVIDIA Isaac Sim 6.2 with RGB-D visual pose estimation, IK pick-and-place verification, parallel Isaac Lab data generation, and end-to-end π₀.₅ VLA real-robot execution alongside the Emerge Robotics COBOT MAGIC stack.',
    },
    highlights: {
      zh: [
        '严格按官方 STL（base_link / lifting_camera_Link）与 600mm 底座跨距构建 USDA 数字孪生场景，完成 3.1s 物理稳定性验收。',
        'RGB-D 相机实时定位红块三维中心 (-0.1796, -0.1997, 0.8050m)，右臂逆运动学双指接触抓取、抬升 16.5cm 并稳定投入绿色托盘。',
        '搭建 Isaac Lab 多环境并行仿真平台，打通仿真数据、真实遥操作演示与 π₀.₅ 视觉-语言-动作模型训练闭环。',
        '协作使用并 Fork 团队 COBOT MAGIC Operator Workbench（SSH 边缘推理与录包回放），团队已在物理真机跑通自主识别抓放。',
      ],
      en: [
        'Constructed official-geometry USDA workcell (600mm dual-arm span, verified STL mounts) passing 3.1s contact-stability checks.',
        'RGB-D perception localizes target block at (-0.1796, -0.1997, 0.8050m) for closed-loop IK two-finger grasp, 16.5cm lift & tray placement.',
        'Engineered parallel multi-env simulation & synchronized data collection in NVIDIA Isaac Lab feeding the π₀.₅ VLA pipeline.',
        'Collaborated across Emerge Robotics physical robot trials & COBOT MAGIC operator stack to demonstrate autonomous pick-and-place.',
      ],
    },
    tech: ['NVIDIA Isaac Sim 6.2', 'Isaac Lab', 'π₀.₅ VLA', 'RGB-D Vision', 'Inverse Kinematics', 'USD / USDA', 'Python'],
    metrics: [
      { label: { zh: '双臂底座跨距', en: 'Dual-Arm Span' }, value: '600 mm' },
      { label: { zh: '抓取抬升高度', en: 'Verified Lift' }, value: '16.5 cm' },
      { label: { zh: '检测精度', en: 'RGB-D Center' }, value: '0.1 mm' },
      { label: { zh: '真机策略', en: 'Real-Robot Policy' }, value: 'π₀.₅ VLA' },
    ],
    coverImage: './assets/piper-workcell.png',
    gallery: [
      {
        src: './assets/piper-workcell.png',
        caption: {
          zh: 'NVIDIA Isaac Sim 6.2 — AgileX PiPER 官方 v2 双臂数字孪生工作台',
          en: 'NVIDIA Isaac Sim 6.2 — AgileX PiPER Official v2 Bimanual Digital-Twin Workcell',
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
        src: './assets/piper-final.png',
        caption: {
          zh: '闭环接触抓取验证完成：双指稳定夹取并落入目标绿色托盘',
          en: 'Closed-Loop Grasp Acceptance: Stable Two-Finger Pickup & Green Tray Placement',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/cobot-magic-workbench',
    liveUrl: 'https://eddy-yang.github.io/cobot-magic-workbench/',
    repoVisibility: 'public',
    repoName: 'cobot-magic-workbench (Team Fork)',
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
      zh: '香港大学毕业设计 (Supervisor: Prof. Edith Ngai) · React + Fastify + SQLite',
      en: 'HKU Final-Year Design Project (Prof. Edith Ngai) · React + Fastify + SQLite',
    },
    category: 'agentic',
    featured: true,
    year: '2026',
    role: {
      zh: '核心设计与全栈开发 (HKU FYP)',
      en: 'Lead Interaction Design & Full-Stack Engineer (FYP)',
    },
    summary: {
      zh: '面向 AI 辅助软件工程的本地可观测工作台：将多轮 Agent 开发会话、需求约束、功能层级树、项目回忆录与 Git 证据整合为可审计的治理闭环，并以真实复杂项目《裂土之誓》作为完整业务验收沙盒。',
      en: 'A local-first agentic development governance workbench turning chaotic AI coding sessions into structured requirements, visual feature trees, verifiable project memoirs, and audited checkpoints — validated end-to-end on a full real-world game codebase.',
    },
    highlights: {
      zh: [
        '六大核心导航工作区：工作台、要求与设计、可视化功能树画布、项目回忆录、工具诊断、数据同步与凭证设置。',
        '构建本地 Fastify + SQLite 后端与结构化信息提炼流水线，实现独立账本写入与完整指纹校验的来源同步保护。',
        '设计严格的安全隔离机制与合成数据 / Mock 模型验收测试套件（typecheck + server/web tests + acceptance CLI）。',
        '在《裂土之誓》完整工程副本上开展 Phase 4.6 真实业务验收，持续验证功能树映射与开发历史回溯。',
      ],
      en: [
        'Six-module engineering interface: Workbench, Requirements & Design, Visual Feature Tree Canvas, Project Memoir, Dev Tools, and Sync Settings.',
        'Built local Fastify + SQLite backend with structured extraction workflows, independent audit ledgers, and fingerprint-guarded source syncing.',
        'Validated core flows in isolated synthetic-data & mock-model test environments with automated acceptance gates.',
        'Battle-tested on a complete production replica of Oaths of the Shattered Lands (Phase 4.6 real-project acceptance).',
      ],
    },
    tech: ['React', 'TypeScript', 'Fastify', 'SQLite', 'Structured Extraction', 'Monorepo Workspaces', 'Acceptance CLI'],
    metrics: [
      { label: { zh: '核心功能分区', en: 'Workbench Modules' }, value: '6 Views' },
      { label: { zh: '本地持久化', en: 'Local Engine' }, value: 'Fastify + SQLite' },
      { label: { zh: '真实业务验收', en: 'Acceptance Target' }, value: 'Phase 4.6' },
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
        '纯原生 HTML5 Canvas 2D + Vanilla JS，支持双击 file:// 零依赖离线运行，配套完整自动化烟雾与架构治理测试。',
        '手绘与编辑 6 张 Tiled (.tmx) 战略地图（主地图、战争大陆、伐木场、狮鹫岛、金矿岛、羊岛）及数十个自定义图块集。',
        '建立工程级文档体系：全局双战斗规范、战争时钟（WAR_CLOCK）、导航系统、美术规范与《灰雾之后》创作圣经 v1.9。',
        '配套制作 22 首场景原声配乐（营地晨光、紫荆守序、狮阵行、潮临等）与 5 分钟概念先导片分镜设定资产。',
      ],
      en: [
        'Zero-framework Vanilla JS + Canvas 2D architecture runnable directly offline via file://, backed by automated smoke & governance tests.',
        'Handcrafted 6 Tiled (.tmx) strategic maps (Main Camp, War Continent, Griffin Island, Goldmine Island, Sheep Island, Lumberyard).',
        'Authored formal engineering specs: Dual-Combat Authority Spec, War Clock, Navigation System, Art Bible & Creative Bible v1.9.',
        'Produced 22 original regional soundtracks and visual concept art / storyboards for a 5-minute pilot trailer.',
      ],
    },
    tech: ['Vanilla JS', 'Canvas 2D', 'Tiled TMX/TSX', 'Custom War Clock', 'Game Architecture', '22 OST Tracks'],
    metrics: [
      { label: { zh: 'Tiled 战略地图', en: 'Tiled Maps' }, value: '6 Realms' },
      { label: { zh: '原创场景配乐', en: 'Original OST' }, value: '22 Tracks' },
      { label: { zh: '创作圣经版本', en: 'Lore Bible' }, value: 'v1.9 + Pilot' },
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
      zh: 'Flutter / Dart 3.12 + Riverpod 3 + 设备端中文 OCR + TTS 语音播报',
      en: 'Flutter / Dart 3.12 + Riverpod 3 + On-Device Chinese ML Kit OCR + TTS Voice',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立架构与跨平台开发', en: 'Solo Architect & Cross-Platform Engineer' },
    summary: {
      zh: '专为健忘时刻打造的纯本地场景检查应用（Android APK + Web PWA 双端）。到点不仅响铃，还进入出门/高铁/登机等专属检查清单并语音播报未完成项；支持车票/机票截图本地 OCR 自动建提醒。',
      en: 'Local-only scene checklist reminder app (Android APK + Web PWA). Triggers voice-announced item-by-item departure checks (flight, train, daily) and extracts dates/seats/gates from ticket screenshots using on-device Google ML Kit OCR.',
    },
    highlights: {
      zh: [
        '内置 6 大生活出行场景模板、3 种防误触确认模式（点击/长按/二次确认）与漏检重要项语音强警告机制。',
        '集成 Google ML Kit 中文设备端 OCR，自动提取车次/航班/检票口/座位生成结构化行程，零图片上传云端。',
        '工程质量扎实：7 大业务模型 + Hive 本地持久化 + 108 个单元与组件测试 + 模拟器集成冒烟测试 + Web PWA 版。',
      ],
      en: [
        '6 built-in departure scene templates, 3 anti-accidental confirmation modes & spoken warnings if critical items are skipped.',
        'On-device Chinese ML Kit OCR parses train/flight tickets into structured itineraries with zero cloud uploads.',
        'Production-grade Flutter engineering: Riverpod 3, Hive DB, 108 unit/widget tests, integration smoke tests & Web PWA edition.',
      ],
    },
    tech: ['Flutter', 'Dart 3.12', 'Riverpod 3', 'Hive DB', 'ML Kit OCR', 'Flutter TTS', 'PWA'],
    metrics: [
      { label: { zh: '单元/组件测试', en: 'Unit & Widget Tests' }, value: '108 Pass' },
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
      zh: 'Godot 4.7 + C# (.NET 8) · 零位图纯代码绘制 6 种萌宠 · Windows 透明置顶窗',
      en: 'Godot 4.7 + C# (.NET 8) · Zero-Bitmap 100% Procedural Rendering · Transparent Overlay',
    },
    category: 'games',
    year: '2026',
    role: { zh: '独立程序化图形与客户端开发', en: 'Solo Procedural Graphics & C# Engineer' },
    summary: {
      zh: '驻留在 Windows 桌面角落的 220×220 逐像素透明桌宠，不使用任何外部图片，6 种动物（小橘猫、垂耳兔、小黄鸭、水豚、小狐狸、云朵精灵）、三部位装扮与穿透家具全部由 C# 代码程序化绘制，温柔提醒久坐起身休息。',
      en: 'A lightweight 220×220 per-pixel transparent Windows desktop companion built with Godot 4.7 + C# (.NET 8). Six unlockable animals, 3-slot outfits, and click-through furniture are drawn 100% procedurally in code — tracking sedentary focus and rewarding healthy breaks.',
    },
    highlights: {
      zh: [
        '零外部位图素材：6 只动物表情动作、头/颈/身装扮及全穿透独立家具窗口均由 C# 几何算法实时渲染。',
        '融合 Windows 空闲检测、45 分钟久坐提醒、番茄专注模式、亲密度养成与小星星商店，已发布 v0.4.3 可执行版本。',
        '完整系统集成：系统托盘、全局热键 Ctrl+Alt+T 唤回、单实例锁与防污染 JSON 存档。',
      ],
      en: [
        'Zero external bitmaps: 6 animals, animated expressions, outfits, and background click-through furniture rendered procedurally in C#.',
        'Tracks Windows idle state for 45-min sedentary break reminders, Pomodoro focus timer, intimacy levels & star reward shop (v0.4.3).',
        'Full Windows shell integration: system tray, global Ctrl+Alt+T summon hotkey, single-instance lock & safe JSON saves.',
      ],
    },
    tech: ['Godot 4.7', 'C# (.NET 8)', 'Procedural 2D Art', 'Win32 Transparent Window', 'System Tray'],
    metrics: [
      { label: { zh: '外部图片依赖', en: 'Bitmap Assets' }, value: '0 (100% Code)' },
      { label: { zh: '可解锁伙伴', en: 'Companions' }, value: '8 Animals' },
      { label: { zh: '最新版本', en: 'Latest Build' }, value: 'v0.8.0' },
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
      zh: '快捷盒 · QuickShelf Windows 启动中心',
      en: 'QuickShelf · Local Windows Quick-Launch Hub',
    },
    subtitle: {
      zh: 'C# / .NET 8 Windows 原生桌面应用 · 原子备份 · 70 项单元测试全过',
      en: 'C# / .NET 8 Native Windows App · Atomic Backups · 70/70 Unit Tests Passing',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立 Windows 客户端开发', en: 'Solo Windows Systems Developer' },
    summary: {
      zh: '专为重度开发者设计的纯本地 Windows 快捷启动与项目索引中心。支持拖拽解析 .lnk 快捷方式、失效路径智能重定位、软件扫描候选导入、临时文件原子替换落盘与系统托盘常驻。',
      en: 'An offline-only Windows launcher hub organizing deep project folders, scripts, commands, and tools into clean cards. Features drag-and-drop .lnk resolution, broken-path auto-relocation, safe atomic writes with 5 rotating backups, and 70 passing unit tests.',
    },
    highlights: {
      zh: [
        '零联网零上传安全承诺：支持软件/文件夹/网页/脚本/命令行卡片管理，集成 Windows Terminal / PowerShell 启动。',
        '启动自动路径巡检 + 智能「重新定位」搜索，损坏时从最近 5 份启动快照自动恢复，绝不丢数据。',
        '核心纯逻辑（原子写入、重复检测、搜索排序、路径规范化、导入冲突）全覆盖 70 个 xUnit/MSTest 单元测试。',
      ],
      en: [
        'Strict offline safety: manages apps, folders, scripts (.bat/.cmd/.ps1), URLs & shell commands with Terminal integration.',
        'Startup path health check + smart relocator, atomic temp-file writes & automatic fallback across 5 startup backups.',
        '70 automated unit tests covering serialization, corruption recovery, path normalization, search & import conflict handling.',
      ],
    },
    tech: ['C#', '.NET 8', 'Windows Desktop', 'Atomic Storage', '.lnk Parser', '70 Unit Tests'],
    metrics: [
      { label: { zh: '单元测试通过', en: 'Unit Tests' }, value: '70 / 70' },
      { label: { zh: '自动滚动备份', en: 'Auto Backups' }, value: '5 Snapshots' },
      { label: { zh: '运行平台', en: 'Platform' }, value: 'Win 10/11' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/QuickShelf',
    repoVisibility: 'private',
    repoName: 'QuickShelf',
    accent: 'cyan',
    miniLab: 'none',
  },
  {
    id: 'hajimi-clock',
    code: 'APP-11',
    title: {
      zh: '哈基米闹钟 · Hajimi Clock',
      en: 'Hajimi Clock · Animated Desktop Alarm',
    },
    subtitle: {
      zh: 'Electron + React + TypeScript · Web Audio 合成音效 · 60 Vitest + Playwright 验收',
      en: 'Electron + React + TypeScript · Web Audio Synth · 60 Vitest + Playwright E2E',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立全栈与桌面应用开发', en: 'Solo Electron & UI Engineer' },
    summary: {
      zh: '以「凌晨/早上/中午/下午/晚上」中文时段取代易混淆 AM/PM 的原创猫咪桌面闹钟。内置打鼓/敲门/蹦跳/喇叭/暴躁催促 5 种动画、长按 1 秒防误触关闭、Web Audio 程序合成音与系统休眠 5 分钟补偿唤醒。',
      en: 'A charming Windows desktop alarm replacing confusing AM/PM labels with clear Chinese time periods. Features 5 original cat wake-up animations, rage mode requiring a 1s hold to dismiss, Web Audio API synthesized chimes, and sleep-wake missed-alarm recovery.',
    },
    highlights: {
      zh: [
        'Electron 主进程可靠后台调度 + 系统托盘常驻 + 睡眠唤醒 / 时间跳变 5 分钟补偿窗口。',
        'Web Audio API 实时程序合成多套主题渐强铃声，支持自定义本地音频安全拷贝与缺失自动回退。',
        '双 tsconfig 类型检查 + ESLint 0 警告 + 60/60 Vitest 单元测试 + Playwright 真实响铃与长按全链路 E2E 验收。',
      ],
      en: [
        'Reliable Electron main-process scheduler with system tray persistence and 5-minute sleep-wake compensation window.',
        'Real-time Web Audio API procedural sound synthesis with crescendo support plus safe local MP3/WAV/OGG fallback.',
        'Dual TS checks, 0 ESLint warnings, 60/60 Vitest unit tests, NSIS/portable build & Playwright E2E acceptance.',
      ],
    },
    tech: ['Electron 33', 'React 18', 'TypeScript', 'Web Audio API', 'Vitest (60)', 'Playwright E2E'],
    metrics: [
      { label: { zh: 'Vitest 单元测试', en: 'Vitest Suite' }, value: '60 / 60' },
      { label: { zh: '原创响铃动画', en: 'Cat Animations' }, value: '5 Modes' },
      { label: { zh: 'ESLint 质量', en: 'Lint Status' }, value: '0 Err / 0 Warn' },
    ],
    coverImage: './assets/hajimi-dark.png',
    gallery: [
      {
        src: './assets/hajimi-dark.png',
        caption: {
          zh: '深色主题主界面 — 清晰中文时段显示与睡眠猫咪插画',
          en: 'Dark Mode Main Interface — Chinese Time-Period Display & Sleeping Cat Illustration',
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
    repoName: 'hajimi-clock (v0.3.0)',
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
    repoVisibility: 'private',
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
        'Dexie (IndexedDB) 本地存储照片 Blob 与缩略图，零云端依赖，支持含图 Base64 JSON 全量备份与恢复。',
        '《吃好饭》自动按饭友/餐厅归档并内置温暖手账/餐厅菜单/生活杂志三套长图模板。',
        '《恋爱回忆记录》内置确定性 6 时段高光筛选算法（星标 > 有图 > 时间）+ 余温手账/胶片情书/清透日记三套可微调模板。',
      ],
      en: [
        'Dexie (IndexedDB) stores photo blobs & thumbnails 100% locally with full JSON backup/restore including embedded images.',
        'Chi Hao Fan auto-indexes dining companions & restaurants with 3 shareable templates (Journal / Menu / Magazine).',
        'Love Memory implements deterministic 6-bucket highlight curation & live pre-export editor across 3 cinematic themes.',
      ],
    },
    tech: ['React 18', 'TypeScript', 'Dexie / IndexedDB', 'html-to-image (2× PNG)', 'date-fns', 'E2E Verified'],
    metrics: [
      { label: { zh: '长图排版模板', en: 'Editorial Templates' }, value: '6 Themes' },
      { label: { zh: '导出清晰度', en: 'Export Scale' }, value: '2× Retina PNG' },
      { label: { zh: '后端依赖', en: 'Cloud Deps' }, value: '0 (IndexedDB)' },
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
    code: 'LAB-14',
    title: {
      zh: '世界杯好友预测 H5 & OpenCode Agent Lab',
      en: 'World Cup Friend Predictor & OpenCode Agent Lab',
    },
    subtitle: {
      zh: '移动端 H5 社交预测原型 + 基于 OpenCode 的项目感知编码智能体实验',
      en: 'Mobile-First Match Prediction H5 + Project-Aware Coding Agent Fork (TypeScript/Bun)',
    },
    category: 'apps',
    year: '2026',
    role: { zh: '独立实验与快速原型工程', en: 'Solo Rapid Prototyping & Agent Lab' },
    summary: {
      zh: '覆盖消费级 H5 社交工具与底层 AI 编码智能体改造的两项前沿实验：《世界杯好友预测》面向微信群提供零后端比分统计与 URL Hash 分享；OpenCode Agent Lab 探索 TypeScript/Bun 架构下的项目上下文感知编程代理。',
      en: 'Two focused experiments spanning social mobile UX and coding-agent internals: a zero-backend mobile H5 match score predictor with hash-routed sharing & hot-score analytics, alongside an experimental project-aware coding agent lab built on OpenCode.',
    },
    highlights: {
      zh: [
        '《世界杯好友预测》：完整活动创建、胜负自动推导、热门比分分布统计、匿名开关与 Design QA 移动端走查通过。',
        'OpenCode Agent Lab：基于开源 OpenCode 生态（Bun + TypeScript + OpenTUI）开展项目感知上下文与工具链改造实验。',
        '配套个人早期公开小游戏 `click-rush-game`（原生 JS），持续记录从零到全栈工程化的快速演进轨迹。',
      ],
      en: [
        'World Cup Predictor: complete mobile H5 flow with match creation, win/draw auto-inference, popular scorelines & passed mobile Design QA.',
        'OpenCode Agent Lab: TypeScript/Bun fork exploring project-aware context indexing and developer workflow automation.',
        'Complements public JS prototype click-rush-game, showcasing rapid iteration across web & CLI tooling.',
      ],
    },
    tech: ['Mobile H5', 'localStorage / Hash Routing', 'TypeScript', 'Bun', 'OpenCode SDK', 'Design QA'],
    metrics: [
      { label: { zh: '移动端验收', en: 'Design QA' }, value: 'PASSED' },
      { label: { zh: '开源原型', en: 'Public Repo' }, value: 'click-rush' },
      { label: { zh: '智能体实验', en: 'Agent Lab' }, value: 'OpenCode TS' },
    ],
    coverImage: './assets/worldcup-mobile.png',
    gallery: [
      {
        src: './assets/worldcup-mobile.png',
        caption: {
          zh: '《世界杯好友预测》移动端 Design QA 实机走查截图',
          en: 'World Cup Friend Predictor — Mobile H5 Design QA Capture',
        },
      },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/opencode-agent-lab',
    liveUrl: 'https://hyclzq20042004.github.io/worldcup-friend-predictor/',
    extraLinks: [
      {
        label: { zh: 'Bird Rush (在线)', en: 'Bird Rush Live' },
        url: 'https://hyclzq20042004.github.io/click-rush-game/',
        kind: 'live',
      },
      {
        label: { zh: 'worldcup-friend-predictor', en: 'worldcup-friend-predictor' },
        url: 'https://github.com/HycLzq20042004/worldcup-friend-predictor',
        kind: 'github',
      },
      {
        label: { zh: 'click-rush-game', en: 'click-rush-game' },
        url: 'https://github.com/HycLzq20042004/click-rush-game',
        kind: 'github',
      },
    ],
    repoVisibility: 'private',
    repoName: 'worldcup-friend-predictor / click-rush-game / opencode-agent-lab',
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
      zh: 'Electron 35 + React + TypeScript + Windows 计划任务 · 多项目夜间 Codex CLI 编排台 (v0.2.0)',
      en: 'Electron 35 + React + TypeScript + Windows Task Scheduler · Overnight Codex CLI Workbench (v0.2.0)',
    },
    category: 'agentic',
    year: '2026',
    role: { zh: '独立桌面架构与自动化编排开发', en: 'Solo Desktop Systems & Automation Engineer' },
    summary: {
      zh: '面向 Windows 10/11 的 AI 夜间无人值守开发编排桌面工具。将多项目睡前环境终检雷达、Git 分支安全隔离与 SHA-256 冷备、无坑 PowerShell 5.1 执行脚本生成、原生 Windows 计划任务错峰调度与早起验收看板整合为一体化工作台。',
      en: 'A Windows 10/11 Electron desktop orchestrator for unattended overnight Codex CLI engineering runs: preflight environment radar, isolated-branch & SHA-256 WAL backup safety, syntax-verified PowerShell 5.1 runner generation, native Windows Task Scheduler staggering, and a Morning Dashboard with crash diagnosis.',
    },
    highlights: {
      zh: [
        '睡前环境终检雷达：只读审计 Windows Update、电源/休眠/RTCWAKE/合盖风险、代理与 TUN 网卡、干净工具链与 codex doctor。',
        '安全隔离与冷备：工作区脏改动自动阻断、独立分支保护 main/master、纯文件 SQLite WAL 三件套冷备与 SHA-256 零污染校验。',
        '早起验收看板 v0.2.0：支持崩溃归因诊断、续跑提示词生成、外部任务监控、4 套项目模板预设与沙盒自检。',
      ],
      en: [
        'Preflight radar auditing Windows Update windows, AC/sleep/RTCWAKE/lid policies, proxy/TUN interfaces, clean toolchains & codex doctor.',
        'Strict branch isolation protecting main/master, dirty-tree guards, file-level SQLite WAL cold backups & SHA-256 manifest verification.',
        'Morning Dashboard v0.2.0 with crash postmortem diagnosis, resume prompt generator, 4 project templates, port/process radar & sandbox self-test.',
      ],
    },
    tech: ['Electron 35', 'React 18', 'TypeScript', 'Vite 6', 'Vitest', 'PowerShell 5.1', 'Task Scheduler'],
    metrics: [
      { label: { zh: '发行版本', en: 'Release' }, value: 'v0.2.0' },
      { label: { zh: '安全冷备', en: 'Backup Guard' }, value: 'SHA-256 WAL' },
      { label: { zh: '调度引擎', en: 'Scheduler' }, value: 'Win Task Sched' },
    ],
    githubUrl: 'https://github.com/HycLzq20042004/CodexNightShift',
    repoVisibility: 'private',
    repoName: 'CodexNightShift (v0.2.0)',
    accent: 'emerald',
    miniLab: 'none',
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'robotics',
    name: { zh: '具身智能 & 仿真', en: 'Robotics & Sim' },
    score: 94,
    color: '#22d3ee',
    items: ['NVIDIA Isaac Sim 6.2', 'Isaac Lab Parallel Sim', 'AgileX PiPER Dual-Arm', 'π₀.₅ VLA Workflow', 'RGB-D / IK Grasping', 'Real-Robot Teleop'],
    linkedProjectIds: ['piper-robotics'],
  },
  {
    id: 'hardware',
    name: { zh: 'FPGA & 硬件测试', en: 'FPGA & Hardware' },
    score: 88,
    color: '#f59e0b',
    items: ['Verilog HDL & FSM', 'Xilinx Vivado', 'Oscilloscope & Multimeter', 'FPGA/MCU Flashing', 'KiCad PCB & PSpice', 'MATLAB & AutoCAD'],
    linkedProjectIds: ['piper-robotics'],
  },
  {
    id: 'agentic',
    name: { zh: 'VLM 微调 & 智能体', en: 'VLM & Agentic AI' },
    score: 93,
    color: '#10b981',
    items: ['Qwen3.5-2B BF16 LoRA', 'PyTorch / CUDA sm_120', 'ChartQA Ablation & Gradio', 'AgentScope Governance', 'Fastify & SQLite', 'Playwright Automation'],
    linkedProjectIds: ['chartqa-lora', 'agentscope-fyp', 'intel-center', 'codex-nightshift', 'worldcup-and-opencode'],
  },
  {
    id: 'fullstack',
    name: { zh: '跨端应用 & 桌面端', en: 'Full-Stack & Apps' },
    score: 93,
    color: '#38bdf8',
    items: ['React 19 & TypeScript', 'Tailwind CSS v4', 'Electron 31/33', 'Flutter & Dart (Riverpod)', 'C# / .NET 8 Desktop', 'IndexedDB / Dexie / Hive'],
    linkedProjectIds: ['la-vitrine', 'dont-forget', 'blackboard', 'quickshelf', 'hajimi-clock', 'memory-journal-suite'],
  },
  {
    id: 'gamedev',
    name: { zh: '游戏引擎 & 图形学', en: 'Games & Graphics' },
    score: 87,
    color: '#a78bfa',
    items: ['Godot 4.7 (GDScript / C#)', 'HTML5 Canvas 2D', 'Procedural 2D Rendering', 'Tiled TMX World Design', 'EventBus & Data-Driven Arch'],
    linkedProjectIds: ['oaths-shattered-lands', 'apocalypse-godot', 'tiny-break'],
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
