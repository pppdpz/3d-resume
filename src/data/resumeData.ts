export type Lang = 'zh' | 'en';

export interface BilingualText {
  zh: string;
  en: string;
}

export interface ExperienceItem {
  id: string;
  company: BilingualText;
  role: BilingualText;
  period: string;
  location: BilingualText;
  tags: string[];
  metrics: { value: string; label: BilingualText }[];
  bullets: BilingualText[];
}

export interface EducationItem {
  school: BilingualText;
  degree: BilingualText;
  period: string;
  highlights: BilingualText;
}

export interface SkillGroup {
  category: BilingualText;
  items: string[];
  description: BilingualText;
}

export const RESUME_DATA = {
  profile: {
    name: { zh: '张哲闻', en: 'Zhewen Zhang' },
    tagline: {
      zh: '具身智能 · 机器人系统落地 · 工程与产品跨界推进',
      en: 'Embodied AI · Robotics Systems · Engineering & Program Delivery',
    },
    intro: {
      zh: '华东理工大学控制科学与工程硕士在读（本科自动化前 10%）。兼具具身智能 VLA 算法研发、人形机器人真机部署、大规模数据质检体系搭建与跨国工业项目统筹经验，致力于将前沿物理 AI 从仿真实验室推向真实世界落地。',
      en: 'M.S. candidate in Control Science & Engineering at ECUST (B.E. in Automation, Top 10%). Bridging Embodied AI / VLA research, humanoid robot real-world deployment, large-scale data QA pipelines, and multinational program delivery.',
    },
    location: { zh: '中国 · 上海', en: 'Shanghai, China' },
    availability: {
      zh: '可尽快到岗 · 每周 4–5 天 · 实习 6 个月',
      en: 'Available Immediately · 4–5 Days/Week · 6 Months',
    },
    email: 'zhewenzhang975@gmail.com',
    phone: '+86 13738482180',
    photo: './images/photo.jpg',
    badges: [
      { zh: '具身智能 & VLA', en: 'Embodied AI & VLA' },
      { zh: '人形机器人真机落地', en: 'Humanoid Deployment' },
      { zh: '数据体系与自动化质检', en: 'Data QA & Pipelines' },
      { zh: '跨国项目 & 英文流利 (IELTS 7.0)', en: 'Global Delivery (IELTS 7.0)' },
    ],
    quickStats: [
      { value: '4', label: { zh: '段机器人与工业大厂实习', en: 'Robotics & Industry Internships' } },
      { value: '98.0%', label: { zh: 'DyFlow LIBERO 成功率', en: 'DyFlow LIBERO Success' } },
      { value: '150k+', label: { zh: '质检数据集样本规模', en: 'QA Dataset Samples' } },
      { value: 'Top 10%', label: { zh: '本科加权均分 90.15', en: 'B.E. GPA 90.15 / 100' } },
    ],
  },

  experiences: [
    {
      id: 'lightwheel',
      company: { zh: '光轮智能（Lightwheel AI）', en: 'Lightwheel AI' },
      role: {
        zh: '算法与数据质检实习生 · 异常分析与系统优化',
        en: 'Data Operations & Algorithm Intern',
      },
      period: '2026.08 — 2026.10',
      location: { zh: '上海', en: 'Shanghai' },
      tags: ['OpenAI / Meta Standard', 'Data QA', 'RCA', 'Python'],
      metrics: [
        { value: '93.32%', label: { zh: '自动化质检 Precision', en: 'Auto-QA Precision' } },
        { value: '150k+', label: { zh: '结构化帧级样本', en: 'Structured Samples' } },
        { value: '≥95%', label: { zh: '交付 Case 通过率', en: 'Case Pass Rate' } },
      ],
      bullets: [
        {
          zh: '深度对接 OpenAI、Meta 等国际头部客户交付标准（坏帧率 ≤ 5% 时 Case 通过率 ≥ 95%）；跨印尼海外与国内采集团队搭建多维异常归因体系，量化定位核心失效分布（遮挡 53.7% / 出画 35.5% / 边缘手 20.1%）。',
          en: 'Aligned data delivery with Tier-1 client standards (OpenAI, Meta; ≥95% pass rate at ≤5% defect rate). Coordinated Indonesia and China collection pipelines and quantified failure root causes (occlusion 53.7%, out-of-frame 35.5%, edge-hand 20.1%).',
        },
        {
          zh: '跟进自动化质检分类模型研发（Precision 93.32%），复盘线上误漏检案例，精准定位“双目时序过滤与图像模型 AND 门控耦合”缺陷，输出判定解耦与样本补强方案，闭环提升拦截可靠性。',
          en: 'Built an automated QA classifier (93.32% precision) and diagnosed an end-to-end AND-gating coupling defect between stereo temporal filtering and vision scoring, delivering decoupling and data-augmentation fixes.',
        },
        {
          zh: '将复杂质检标准拆解为统一的帧级/单手级结构化口径与任务级防泄露规范，推动覆盖 200 场景、7.5 万+ 帧（约 15 万样本）的数据归档与验收基准落地。',
          en: 'Standardized frame-level and hand-level QA taxonomies with task-isolated splits, delivering a 200-scene, 75k+ frame (~150k samples) acceptance benchmark.',
        },
      ],
    },
    {
      id: 'lexiang',
      company: {
        zh: '苏州乐享智能科技有限公司（乐享灵境实验室）',
        en: 'Suzhou LeXiang Intelligent Technology',
      },
      role: {
        zh: '具身智能算法与系统落地实习生',
        en: 'Embodied AI Evaluation & Algorithm Intern',
      },
      period: '2026.05 — 2026.07',
      location: { zh: '苏州', en: 'Suzhou' },
      tags: ['Unitree G1', 'VLA', 'MuJoCo / Isaac Sim', '8×H20'],
      metrics: [
        { value: '97.4%', label: { zh: 'LIBERO 评测成功率', en: 'LIBERO Success Rate' } },
        { value: '80%', label: { zh: '仿真闭环执行成功率', en: 'Closed-Loop Sim Rate' } },
        { value: '+20.8%', label: { zh: '目标任务后训练增益', en: 'Post-Training Gain' } },
      ],
      bullets: [
        {
          zh: '负责宇树 G1 人形机器人从模型推理服务配置、仿真测试到真机部署的全链路落地，推动 MuJoCo / Isaac Sim 闭环执行成功率达 80%，高质量完成 G1 登高真机 Demo 节点交付。',
          en: 'Owned end-to-end deployment on the Unitree G1 humanoid from inference serving to simulation and physical execution, achieving 80% closed-loop sim success and delivering a live G1 step-climbing demo.',
        },
        {
          zh: '横向评测 Qwen3-VL、GR00T、Psi-0、π0 等前沿具身模型，在 8×H20 GPU 集群上验证后训练策略（LIBERO 达 97.4%，目标任务提升 +14.4% 至 +20.8%），并解决多步交互状态遗忘与断点恢复稳定性瓶颈。',
          en: 'Benchmarked frontier models (Qwen3-VL, GR00T, Psi-0, π0) on 8×H20 GPUs (97.4% LIBERO success; +14.4% to +20.8% target task gains) while resolving multi-step state-forgetting and checkpoint recovery bottlenecks.',
        },
      ],
    },
    {
      id: 'zhejiang-humanoid',
      company: {
        zh: '浙江人形机器人创新中心有限公司',
        en: 'Zhejiang Humanoid Robot Innovation Center',
      },
      role: {
        zh: '操作算法部 · 算法实习生',
        en: 'Manipulation Algorithm Intern',
      },
      period: '2025.06 — 2025.08',
      location: { zh: '宁波 / 杭州', en: 'Zhejiang' },
      tags: ['IsaacLab', 'PICO VR', 'Teleoperation', 'Humanoid'],
      metrics: [
        { value: '200+', label: { zh: 'VR 遥操作真机示范', en: 'VR Teleop Demos' } },
        { value: 'IsaacLab', label: { zh: '独立搭建双足仿真框架', en: 'Bipedal Sim Framework' } },
      ],
      bullets: [
        {
          zh: '独立搭建双足人形机器人 IsaacLab 仿真训练与测试框架，基于 PICO VR 遥操作完成 200 条人类示范数据采集与策略验证，平衡真机采集成本与仿真验证效率。',
          en: 'Independently built an IsaacLab simulation training and verification framework for bipedal humanoids and collected 200 PICO VR teleoperation demonstrations for policy validation.',
        },
      ],
    },
    {
      id: 'endress-hauser',
      company: {
        zh: '恩德斯豪斯（中国）自动化有限公司（Endress+Hauser）',
        en: 'Endress+Hauser (China) Automation Co., Ltd.',
      },
      role: {
        zh: 'Solution 部门实习生 · 跨国工业自动化工程',
        en: 'Solution Department Intern (Project Operations)',
      },
      period: '2024.09 — 2025.05',
      location: { zh: '上海', en: 'Shanghai' },
      tags: ['Multinational PM', 'Industrial Automation', 'SOP', 'Compliance'],
      metrics: [
        { value: '10,000+', label: { zh: '全周期核验工程文档', en: 'Verified Tech Docs' } },
        { value: '2', label: { zh: '大型跨国自动化项目', en: 'Global Projects' } },
      ],
      bullets: [
        {
          zh: '深度参与 2 个大型跨国工业自动化项目，高频协同项目执行、技术工程与销售团队，负责逾万条工程技术文档的全周期状态核对、合规归档与结构化整理，直接支撑项目经理（PM）关键里程碑决策。',
          en: 'Supported 2 large-scale multinational industrial automation projects across Sales, Engineering, and Execution, managing lifecycle verification and compliance archiving for 10,000+ technical documents to inform PM milestone gates.',
        },
        {
          zh: '持续追踪交付进度并输出结构化风险报表，主动识别交付延误与文档缺漏并推动闭环解决，显著降低跨部门沟通损耗。',
          en: 'Tracked delivery health via structured status reporting, proactively identifying schedule delays and documentation gaps while establishing standardized handover SOPs.',
        },
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      school: {
        zh: '华东理工大学（ECUST）',
        en: 'East China University of Science and Technology (ECUST)',
      },
      degree: {
        zh: '控制科学与工程 · 工学硕士',
        en: 'M.S. in Control Science and Engineering',
      },
      period: '2025.09 — 2028.06',
      highlights: {
        zh: '校级一等奖学金×1、二等奖学金×1、社会工作奖×1；担任学生会体育部负责人，统筹校院级赛事规划与跨部门协作落地。',
        en: '1st-Class, 2nd-Class & Social Work Scholarships; Head of Sports Department (Student Union), coordinating university-wide tournaments across departments.',
      },
    },
    {
      school: {
        zh: '华东理工大学（ECUST）',
        en: 'East China University of Science and Technology (ECUST)',
      },
      degree: {
        zh: '自动化 · 工学学士',
        en: 'B.E. in Automation',
      },
      period: '2021.09 — 2025.06',
      highlights: {
        zh: '加权均分 90.15 / 100（前 10%），校级一等奖学金×3；系统掌握自动控制原理、工业自动化与数据建模基础。',
        en: 'Weighted Average 90.15/100 (Top 10%), 3× 1st-Class University Scholarship; strong foundation in control theory, automation, and quantitative modeling.',
      },
    },
  ] as EducationItem[],

  skills: [
    {
      category: { zh: '具身智能与机器人工程', en: 'Embodied AI & Robotics' },
      items: ['VLA / Diffusion / Flow Matching', 'MuJoCo', 'Isaac Sim / IsaacLab', 'ROS / MoveIt2', 'LeRobot v3.0', 'Unitree G1'],
      description: {
        zh: '覆盖仿真环境搭建、VLA 策略训练与后训练评测、VR 遥操作采数到人形机器人真机闭环部署全链路。',
        en: 'Full-stack workflow from simulation setup, VLA training & post-training evaluation, VR teleoperation to physical humanoid deployment.',
      },
    },
    {
      category: { zh: '数据体系、自动化与 AI 开发', en: 'Data Engineering & AI Tooling' },
      items: ['Python', 'C / C++', 'PyTorch', 'Linux / Docker / Git', 'Claude Code / Codex / Gemini', 'RCA & KPI / SOP Design'],
      description: {
        zh: '擅长多维诊断数据清洗、异常分布归因、自动化质检/核验管线开发，以及用 AI Coding 工作流加速原型落地。',
        en: 'Experienced in multi-dimensional anomaly attribution, automated QA/verification pipelines, and rapid prototyping with AI coding agents.',
      },
    },
    {
      category: { zh: '跨国沟通与项目交付', en: 'Global Communication & Delivery' },
      items: ['IELTS 7.0 (L8.5 / R7.5)', 'CET-6 (505)', 'Cross-Functional PM', 'Tech Demo Storytelling'],
      description: {
        zh: '流利英文工作沟通，具备国际头部客户质量标准对齐、跨国工业项目推进与高管级技术 Demo 叙事交付能力。',
        en: 'Fluent English working proficiency with hands-on global client alignment, cross-team program tracking, and executive demo production.',
      },
    },
  ] as SkillGroup[],
};
