import { BilingualText } from './resumeData';

export interface WorkItem {
  id: string;
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  role: BilingualText;
  period: string;
  tags: string[];
  coverImage?: string;
  gallery?: { src: string; caption: BilingualText }[];
  metrics: { value: string; label: BilingualText }[];
  summary: BilingualText;
  sections: {
    heading: BilingualText;
    points: BilingualText[];
  }[];
  accentColor: string;
}

export const WORKS: WorkItem[] = [
  {
    id: 'space-maintenance-vla',
    code: 'PRJ_01',
    title: {
      zh: '面向太空维护场景的多模态数据集与 VLA 工程流',
      en: 'On-Orbit Space Maintenance Multimodal Dataset & VLA Pipeline',
    },
    subtitle: {
      zh: '4 类在轨维护任务仿真 · LeRobot v3.0 标准化 · 10,000+ 有效样本验收交付',
      en: '4 On-Orbit Maintenance Scenarios · LeRobot v3.0 · 10,000+ Validated Episodes',
    },
    role: { zh: '项目总负责人', en: 'Project Lead' },
    period: '2025.09 — 2026.10',
    tags: ['Space Robotics', 'VLA', 'LeRobot v3.0', 'LLM Auto-Labeling'],
    coverImage: './images/space-vla-arch.png',
    gallery: [
      {
        src: './images/space-vla-arch.png',
        caption: {
          zh: '太空维修抓取姿态估计与动作生成 VLA 系统架构图',
          en: 'Space Maintenance Grasp Pose Estimation & Action Generation VLA Architecture',
        },
      },
      {
        src: './images/space-vla-research.png',
        caption: {
          zh: '在轨维护多工况仿真与视觉-语言-动作研究管线',
          en: 'On-Orbit Multi-Scenario Simulation & VLA Research Pipeline',
        },
      },
    ],
    metrics: [
      { value: '10,000+', label: { zh: '验收交付有效样本', en: 'Validated Episodes' } },
      { value: '4', label: { zh: '类在轨维护工况', en: 'Orbital Scenarios' } },
      { value: 'v3.0', label: { zh: 'LeRobot 统一规范', en: 'LeRobot Standard' } },
    ],
    summary: {
      zh: '统筹电池维修、帆板展开、动态抓捕、在轨加注 4 类太空维护仿真场景，打通从仿真数据生成、大模型自动任务分解标注到 LeRobot v3.0 归档与项目验收的全流程，并独立产出架构图与高管汇报级 Demo 视频。',
      en: 'Led end-to-end delivery across 4 orbital maintenance tasks (battery replacement, solar array deployment, dynamic capture, on-orbit refueling), integrating LeRobot v3.0 standardization, LLM-assisted task decomposition, and executive-ready demo videos.',
    },
    sections: [
      {
        heading: { zh: '工程架构与数据流创新', en: 'System Architecture & Data Pipeline' },
        points: [
          {
            zh: '统一设计多视角视觉观测、机械臂位姿估计与末端动作生成的结构化数据格式，严格对齐 LeRobot v3.0 标准。',
            en: 'Unified multi-view visual observations, 6-DoF grasp pose estimation, and action chunking under the LeRobot v3.0 schema.',
          },
          {
            zh: '引入大语言模型实现长程在轨维护任务的自动子任务分解与语义标注，显著降低人工标注成本并提升数据集一致性。',
            en: 'Introduced LLM-driven automatic sub-task decomposition and semantic annotation, scaling throughput and label consistency across 10,000+ episodes.',
          },
        ],
      },
      {
        heading: { zh: '项目统筹与可视化叙事', en: 'Program Ownership & Technical Storytelling' },
        points: [
          {
            zh: '统筹仿真流程设计、关键里程碑排期与验收基准对齐，确保 4 类工况全部顺利通过正式项目验收。',
            en: 'Managed simulation milestones, acceptance criteria, and cross-module integration to pass formal project acceptance review.',
          },
          {
            zh: '主导撰写技术演示脚本、绘制系统架构图并完成配音、字幕与成品 Demo 视频剪辑，将复杂机器人系统清晰传达给评审与非技术受众。',
            en: 'Authored narrative scripts, designed technical architecture diagrams, and produced polished demo videos with voiceover and subtitles.',
          },
        ],
      },
    ],
    accentColor: '#38bdf8',
  },
  {
    id: 'dyflow-vla',
    code: 'PRJ_02',
    title: {
      zh: 'DyFlow：基于潜空间动态建模的 VLA 泛化操控研究',
      en: 'DyFlow: Latent Dynamics Modeling for Generalized VLA Manipulation',
    },
    subtitle: {
      zh: 'arXiv Preprint · 解耦训练与推理分布偏移 · LIBERO 98.0% / CALVIN 4.60',
      en: 'arXiv Preprint · Decoupled Two-Stage Solution · LIBERO 98.0% / CALVIN 4.60',
    },
    role: { zh: '核心研究者', en: 'Lead Researcher' },
    period: '2025.06 — 2026.07',
    tags: ['arXiv Preprint', 'Flow Matching', 'LIBERO', 'CALVIN'],
    metrics: [
      { value: '98.0%', label: { zh: 'LIBERO 平均成功率', en: 'LIBERO Avg Success' } },
      { value: '4.60', label: { zh: 'CALVIN ABC→D 长度', en: 'CALVIN ABC→D Length' } },
      { value: '+1.1%', label: { zh: '相对强基线提升', en: 'Gain Over Baseline' } },
    ],
    summary: {
      zh: '独立识别主流具身控制模型在训练与推理阶段的分布偏移（Train-Inference Gap）问题，提出两阶段解耦的潜空间动态建模与 Flow Matching 动作生成方案，在 LIBERO 与 CALVIN 两大主流基准上取得 SOTA 级表现。',
      en: 'Independently diagnosed a systemic train-inference gap in mainstream VLA control policies and proposed a two-stage decoupled latent dynamics + flow matching framework validated on LIBERO and CALVIN.',
    },
    sections: [
      {
        heading: { zh: '问题洞察与方法设计', en: 'Problem Insight & Methodology' },
        points: [
          {
            zh: '从第一性原理出发拆解多步操控中的误差累积与视觉状态漂移问题，设计潜空间动态预测模块以解耦表征学习与动作解码。',
            en: 'Decomposed error accumulation and visual drift in long-horizon manipulation, decoupling latent world dynamics from flow-matched action generation.',
          },
          {
            zh: '独立完成核心代码实现、系统性消融实验与超参敏感性分析，验证各模块对跨任务泛化的独立贡献。',
            en: 'Independently implemented the full training/inference stack and conducted rigorous ablation studies across task distributions.',
          },
        ],
      },
      {
        heading: { zh: '量化基准验证', en: 'Benchmark Validation' },
        points: [
          {
            zh: '在 LIBERO 四个任务套件上取得 98.0% 平均成功率（较基线提升 +1.1%）。',
            en: 'Achieved 98.0% average success rate across LIBERO suites (+1.1% over strong baselines).',
          },
          {
            zh: '在极具挑战的 CALVIN ABC→D 零样本长程泛化基准上达到 4.60 平均连续完成任务长度。',
            en: 'Reached 4.60 average sequential task length on the zero-shot CALVIN ABC→D generalization benchmark.',
          },
        ],
      },
    ],
    accentColor: '#818cf8',
  },
  {
    id: 'unitree-g1-deployment',
    code: 'PRJ_03',
    title: {
      zh: '宇树 G1 人形机器人 VLA 评测与登高真机部署',
      en: 'Unitree G1 Humanoid VLA Benchmarking & Real-World Deployment',
    },
    subtitle: {
      zh: '多模型 8×H20 横评 · MuJoCo / Isaac Sim 80% 闭环 · G1 登高真机 Demo',
      en: '8×H20 Frontier Benchmarking · 80% Sim Closed-Loop · Physical G1 Demo',
    },
    role: { zh: '算法与系统落地实习生（乐享智能）', en: 'Embodied AI Intern (LeXiang)' },
    period: '2026.05 — 2026.07',
    tags: ['Unitree G1', 'Qwen3-VL / GR00T / π0', 'Isaac Sim', 'Real-World'],
    metrics: [
      { value: '80%', label: { zh: '仿真闭环成功率', en: 'Sim Closed-Loop' } },
      { value: '97.4%', label: { zh: 'LIBERO 评测基线', en: 'LIBERO Benchmark' } },
      { value: '+20.8%', label: { zh: '后训练最高增益', en: 'Max Post-Train Gain' } },
    ],
    summary: {
      zh: '打通宇树 G1 人形机器人从多模态推理服务、MuJoCo / Isaac Sim 仿真闭环验证到真机联调部署的完整工程链路，同时完成 Qwen3-VL、GR00T、Psi-0、π0 等前沿模型的系统级 ROI 评测。',
      en: 'Delivered full-pipeline integration for the Unitree G1 humanoid from model inference serving and simulation verification to live physical step-climbing execution, alongside frontier VLA ROI benchmarking.',
    },
    sections: [
      {
        heading: { zh: '软硬件闭环与真机排障', en: 'Sim-to-Real Integration & Debugging' },
        points: [
          {
            zh: '定位并解决推理延迟、多模块通信抖动与控制频率失配等联调异常，将 MuJoCo/Isaac Sim 闭环成功率提升至 80%。',
            en: 'Resolved inference latency, inter-module synchronization, and control-loop anomalies to push MuJoCo/Isaac Sim closed-loop success to 80%.',
          },
          {
            zh: '构建负载均衡与断点精确恢复机制，解决长序列交互中的状态遗忘瓶颈，顺利交付 G1 登高真机演示。',
            en: 'Implemented load balancing and exact checkpoint recovery to mitigate multi-step state forgetting during live Unitree G1 demonstrations.',
          },
        ],
      },
    ],
    accentColor: '#34d399',
  },
  {
    id: 'lightwheel-qa-system',
    code: 'PRJ_04',
    title: {
      zh: '面向国际头部客户的具身数据自动化质检与归因体系',
      en: 'Automated Multimodal Data QA & Root-Cause Attribution System',
    },
    subtitle: {
      zh: 'OpenAI / Meta 交付口径 · 93.32% 自动化拦截精度 · 200 场景 15 万样本',
      en: 'OpenAI / Meta Standards · 93.32% Precision · 200 Scenes / 150k Samples',
    },
    role: { zh: '算法与数据质检实习生（光轮智能）', en: 'Data Ops & Algorithm Intern (Lightwheel)' },
    period: '2026.08 — 2026.10',
    tags: ['Data QA', 'Root-Cause Analysis', 'Global Ops', 'SOP'],
    metrics: [
      { value: '93.32%', label: { zh: '严苛口径 Precision', en: 'Strict Precision' } },
      { value: '200', label: { zh: '覆盖真实采集场景', en: 'Captured Scenes' } },
      { value: '53.7%', label: { zh: '首要失效归因(遮挡)', en: 'Top Failure (Occlusion)' } },
    ],
    summary: {
      zh: '面向全球化具身数据采集与交付业务，搭建跨印尼与国内团队的多维异常监控、自动化模型质检与标准化验收体系，实现高标准客户交付（坏帧率 ≤ 5% 时通过率 ≥ 95%）的工程闭环。',
      en: 'Architected a cross-region anomaly attribution and automated QA screening system across Indonesia and China collection pipelines to meet strict international client acceptance thresholds.',
    },
    sections: [
      {
        heading: { zh: '系统级缺陷定位与闭环优化', en: 'Systemic Defect RCA & Optimization' },
        points: [
          {
            zh: '通过全链路日志复盘，发现“双目时序过滤与单帧图像分类器 AND 门控强耦合”导致高分异常样本漏拦截的核心逻辑缺陷。',
            en: 'Identified an AND-gating coupling flaw between stereo temporal filters and frame-level vision classifiers that allowed high-severity anomalies to slip through.',
          },
          {
            zh: '输出判定逻辑解耦方案与针对性难例样本补强，建立统一的“AI 预标 + 人工复核” SOP 与多维 KPI 看板。',
            en: 'Delivered gate decoupling and targeted hard-negative augmentation, establishing a unified AI-prelabel + human-QA SOP and KPI suite.',
          },
        ],
      },
    ],
    accentColor: '#f59e0b',
  },
];
