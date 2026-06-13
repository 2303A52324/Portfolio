/* ─────────────────────────────────────────────────────────────
   SNEHITH GUNDA — BMW M Performance Portfolio · Data Layer
   ───────────────────────────────────────────────────────────── */

// ── Personal ────────────────────────────────────────────────
export const personalInfo = {
  name: 'SNEHITH GUNDA',
  title: 'AI/ML Engineer · Full Stack Developer · Researcher',
  email: 'snehithgunda@gmail.com',
  phone: '+91 9676362222',
  github: 'https://github.com/2303A52324',
  linkedin: 'https://www.linkedin.com/in/snehith-gunda/',
  location: 'Warangal, India',
  university: 'SR University, Warangal',
  degree: 'B.Tech — Computer Science Engineering (AI & ML)',
  cgpa: '9.147',
  graduationYear: '2023 - 2027',
} as const;

// ── Education ───────────────────────────────────────────────
export interface EducationEntry {
  degree: string;
  institution: string;
  score: string;
  year: string;
  status: 'In Progress' | 'Completed';
}

export const education: EducationEntry[] = [
  {
    degree: 'B.Tech — Computer Science Engineering (AI & ML)',
    institution: 'SR University, Warangal, India',
    score: 'CGPA: 9.147',
    year: '2023 - 2027',
    status: 'In Progress',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'SR Edu Center, Hanamkonda, Warangal',
    score: '93.9%',
    year: '2021 - 2023',
    status: 'Completed',
  },
];

// ── Skills ──────────────────────────────────────────────────
export type SkillCategory =
  | 'language'
  | 'ai'
  | 'framework'
  | 'frontend'
  | 'database'
  | 'analytics'
  | 'tools'
  | 'fundamentals';

export interface Skill {
  name: string;
  category: SkillCategory;
  power: number; // 0-100 — drives gauge / bar animations
}

export const skills: Skill[] = [
  { name: 'Python', category: 'language', power: 95 },
  { name: 'Machine Learning', category: 'ai', power: 92 },
  { name: 'Deep Learning', category: 'ai', power: 88 },
  { name: 'TensorFlow / Keras', category: 'framework', power: 85 },
  { name: 'React', category: 'frontend', power: 80 },
  { name: 'Java', category: 'language', power: 78 },
  { name: 'SQL / MySQL', category: 'database', power: 82 },
  { name: 'OpenCV', category: 'ai', power: 75 },
  { name: 'NLP', category: 'ai', power: 80 },
  { name: 'Data Analytics', category: 'analytics', power: 90 },
  { name: 'NumPy / Pandas', category: 'framework', power: 90 },
  { name: 'Scikit-learn', category: 'framework', power: 88 },
  { name: 'HTML / CSS', category: 'frontend', power: 85 },
  { name: 'Git / GitHub', category: 'tools', power: 82 },
  { name: 'DSA', category: 'fundamentals', power: 78 },
];

// ── Projects ────────────────────────────────────────────────
export interface Project {
  title: string;
  description: string;
  highlight: string;
  tech: string[];
  timeline: string;
  github: string;
  demo: string;
  published?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Crop Recommendation System',
    description:
      'Built a crop recommendation system enabling farmers to select optimal crops based on soil composition and environmental conditions. Implemented Logistic Regression, SVM, KNN, and Perceptron classification algorithms.',
    highlight: '~98% accuracy using Linear SVM',
    tech: ['Python', 'Scikit-learn', 'SVM', 'KNN', 'Logistic Regression'],
    timeline: 'Dec 2023 – Mar 2024',
    github: '#',
    demo: '#',
  },
  {
    title: 'Solar Radiation Prediction',
    description:
      'Developed a hybrid forecasting model combining Discrete Wavelet Transform (DWT) with an Artificial Neural Network (ANN) for solar energy prediction. Comprehensive data preprocessing and correlation-based feature selection.',
    highlight: 'Hybrid DWT + ANN model',
    tech: ['Python', 'DWT', 'ANN', 'NumPy', 'Pandas'],
    timeline: 'Jun 2024 – Oct 2024',
    github: '#',
    demo: '#',
  },
  {
    title: 'Lung Cancer Prediction',
    description:
      'Designed and implemented a lung cancer prediction system leveraging patient demographic, lifestyle, and medical history data. Applied Explainable AI techniques including SHAP, LIME, PDP, and ICE plots.',
    highlight: '~98% accuracy with XGBoost • IEEE Published',
    tech: ['XGBoost', 'SHAP', 'LIME', 'PDP', 'Scikit-learn'],
    timeline: 'Aug 2025 – Nov 2025',
    github: '#',
    demo: '#',
    published: true,
  },
];

// ── Research ────────────────────────────────────────────────
export interface ResearchPaper {
  title: string;
  authors: string;
  venue: string;
  publisher: string;
  year: string;
  url: string;
}

export const research: ResearchPaper[] = [
  {
    title:
      'Explainable AI-Powered Lung Cancer Prediction: A Multi-Model Machine Learning Study with Feature Interpretation and Risk Analysis',
    authors: 'Gunda Snehith',
    venue: 'IEEE Conference Publication',
    publisher: 'IEEE Xplore',
    year: '2025',
    url: 'https://ieeexplore.ieee.org/abstract/document/11502927',
  },
];

// ── Certificates ────────────────────────────────────────────
export interface Certificate {
  name: string;
  issuer: string;
  year: string;
}

export const certificates: Certificate[] = [
  { name: 'Python for Data Science, AI and Development', issuer: 'IBM', year: '2023' },
  { name: 'Introduction to Artificial Intelligence', issuer: 'IBM', year: '2024' },
  { name: 'Generative AI: Introduction and Applications', issuer: 'IBM', year: '2024' },
  { name: 'Building AI-Powered Chatbots Without Programming', issuer: 'IBM', year: '2024' },
  { name: 'AI Foundations for Everyone', issuer: 'IBM', year: '2024' },
];

// ── Gear Map (M-Sport Sequential Shift) ─────────────────────
export const gearMap = {
  R: { label: 'CONTACT', section: 'contact', speed: -10 },
  N: { label: 'RESUME', section: 'resume', speed: 0 },
  '1': { label: 'ABOUT ME', section: 'about', speed: 20 },
  '2': { label: 'SKILLS', section: 'skills', speed: 50 },
  '3': { label: 'PROJECTS', section: 'projects', speed: 80 },
  '4': { label: 'RESEARCH', section: 'research', speed: 120 },
} as const;

export type GearKey = keyof typeof gearMap;

// ── Frame Sequence Config (Scroll-linked Video) ─────────────
export interface FrameSequence {
  path: string;
  count: number;
  prefix: string;
  padLength: number;
  suffix: string;
}

export const frameConfig: Record<string, FrameSequence> = {
  scene1: {
    path: '/frames/scene-1',
    count: 120,
    prefix: 'frame_',
    padLength: 3,
    suffix: '_delay-0.066s.png',
  },
  scene2: {
    path: '/frames/scene-2',
    count: 60,
    prefix: 'frame_',
    padLength: 2,
    suffix: '_delay-0.066s.png',
  },
  scene3: {
    path: '/frames/scene-3',
    count: 60,
    prefix: 'frame_',
    padLength: 2,
    suffix: '_delay-0.066s.png',
  },
};
