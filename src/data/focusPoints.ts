export type SectionId =
  | 'hero'
  | 'about'
  | 'experience'
  | 'education'
  | 'portfolio'
  | 'contact';

export interface FocusPoint {
  id: SectionId;
  progress: number;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
  label: {
    zh: string;
    en: string;
  };
  telemetry: string;
}

/**
 * Single source of truth for scroll-driven camera stops,
 * mirroring the focus-point architecture of sen-3d-resume.
 */
export const FOCUS_POINTS: FocusPoint[] = [
  {
    id: 'hero',
    progress: 0.0,
    cameraPos: [0.2, 1.55, 6.4],
    targetPos: [0.0, 1.15, 0.0],
    label: { zh: '首页', en: 'Overview' },
    telemetry: 'CAM_01 // FULL_FRAME_STANDBY',
  },
  {
    id: 'about',
    progress: 0.18,
    cameraPos: [2.5, 2.05, 3.6],
    targetPos: [0.0, 1.65, 0.0],
    label: { zh: '关于', en: 'About' },
    telemetry: 'CAM_02 // OPTICAL_VISOR_LOCK',
  },
  {
    id: 'experience',
    progress: 0.42,
    cameraPos: [-3.4, 1.45, 3.8],
    targetPos: [0.4, 1.05, 0.0],
    label: { zh: '经历', en: 'Experience' },
    telemetry: 'CAM_03 // MANIPULATOR_KINEMATICS',
  },
  {
    id: 'education',
    progress: 0.64,
    cameraPos: [3.2, 0.95, 4.3],
    targetPos: [-0.2, 0.95, 0.0],
    label: { zh: '教育与技能', en: 'Education' },
    telemetry: 'CAM_04 // CONTROL_SYSTEM_CORE',
  },
  {
    id: 'portfolio',
    progress: 0.84,
    cameraPos: [0.0, 3.6, 5.2],
    targetPos: [0.0, 0.9, 0.0],
    label: { zh: '作品集', en: 'Portfolio' },
    telemetry: 'CAM_05 // ORBITAL_WORKSPACE_TOP',
  },
  {
    id: 'contact',
    progress: 1.0,
    cameraPos: [-1.8, 1.8, 5.6],
    targetPos: [0.0, 1.3, 0.0],
    label: { zh: '联系', en: 'Contact' },
    telemetry: 'CAM_06 // TELEMETRY_UPLINK',
  },
];
