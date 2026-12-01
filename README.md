# Zhewen Zhang (张哲闻) — Interactive 3D Resume

参考 [dayinji/sen-3d-resume](https://github.com/dayinji/sen-3d-resume) 的“滚动即运镜（Scroll-driven Camera）+ 双层架构 + 数据驱动内容”理念，结合具身智能 / 机器人方向背景从零构建的纯前端 3D 交互式个人简历（无任何第三方版权资产）。

## 核心特性

- **滚动驱动 3D 运镜**：由 `src/data/focusPoints.ts` 统一管理 6 个镜头停靠点（Overview → About → Experience → Education → Portfolio → Contact），页面滚动直接平滑插值驱动相机轨道。
- **具身智能主题 3D 主角 + 光学追踪**：程序化构建人形/太空维护机器人与 6-DoF 机械臂、悬浮立方星与遥测光环；头部与光学传感器实时追踪鼠标光标，机械臂随滚动进度联动。
- **中英双语一键切换**：完整结构化个人简介、4 段机器人与工业大厂实习、教育背景、核心技能与 4 个代表性项目详情弹窗（内嵌太空维护 VLA 架构图）。
- **纯静态部署**：无后端、无 API Key，`npm run build` 输出 `dist/` 即可直接部署至 Vercel、Cloudflare Pages 或 GitHub Pages。

## 本地运行

```bash
npm install
npm run dev
```

## 静态构建与部署

```bash
npm run build
npm run preview
```

- **Vercel**：导入仓库后，Framework Preset 选 `Vite`，Build Command 为 `npm run build`，Output Directory 为 `dist`。
- **Cloudflare Pages**：同上，输出目录填 `dist`。
- **GitHub Pages**：已配置 `base: './'`，可直接将 `dist/` 发布到 `gh-pages` 分支。

## 后续自定义指南

- 修改个人文案与经历：`src/data/resumeData.ts`
- 修改/新增项目作品集与图片：`src/data/works.ts` + `public/images/`
- 调整 3D 镜头停靠点与视角：`src/data/focusPoints.ts`
- 替换为自定义 `.glb` 模型：可在 `src/components/Scene3D.tsx` 中用 `useGLTF('./models/your-robot.glb')` 替换 `EmbodiedRobotHero`。
