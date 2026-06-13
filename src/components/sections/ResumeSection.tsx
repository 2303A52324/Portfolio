'use client';

import { motion } from 'framer-motion';

const stats = [
  { label: 'EDUCATION', value: 'B.Tech CSE', sub: 'AI & ML · CGPA 9.147' },
  { label: 'SKILLS', value: '15+', sub: 'Technical Skills' },
  { label: 'PROJECTS', value: '3', sub: 'Major Projects' },
  { label: 'RESEARCH', value: '1', sub: 'IEEE Publication' },
];

const education = [
  {
    year: '2023 — 2027',
    degree: 'B.Tech — Computer Science Engineering (AI & ML)',
    institution: 'SR University, Warangal, India',
    score: 'CGPA: 9.147',
    status: 'IN PROGRESS',
    statusColor: '#00ff88',
  },
  {
    year: '2021 — 2023',
    degree: 'Intermediate (MPC)',
    institution: 'SR Edu Center, Hanamkonda, Warangal',
    score: '93.9%',
    status: 'COMPLETED',
    statusColor: '#1c69d4',
  },
];

const techAreas = [
  {
    category: 'AI / MACHINE LEARNING',
    items: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'XGBoost', 'Deep Learning', 'NLP', 'Transfer Learning'],
  },
  {
    category: 'DATA SCIENCE',
    items: ['NumPy', 'Pandas', 'Matplotlib', 'EDA', 'Feature Engineering', 'Statistical Modeling'],
  },
  {
    category: 'WEB DEVELOPMENT',
    items: ['React', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'TOOLS & DATABASES',
    items: ['MySQL', 'Git/GitHub', 'Jupyter', 'Google Colab', 'VS Code'],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function ResumeSection() {
  return (
    <motion.div
      className="flex flex-col gap-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-2">
        <div
          style={{
            width: '4px',
            height: '28px',
            background: 'linear-gradient(180deg, #c0c0c0, #666)',
            borderRadius: '2px',
          }}
        />
        <h2
          className="font-mono font-bold tracking-widest"
          style={{ fontSize: '24px', color: '#fff', textShadow: '0 0 20px rgba(192,192,192,0.1)' }}
        >
          UTILITY MODE — RESUME
        </h2>
        <span
          className="font-mono font-bold ml-auto"
          style={{
            fontSize: '14px',
            color: '#999',
            background: 'rgba(192,192,192,0.08)',
            border: '1px solid rgba(192,192,192,0.15)',
            borderRadius: '6px',
            padding: '4px 12px',
            letterSpacing: '0.15em',
          }}
        >
          N
        </span>
      </div>

      {/* Quick Stats */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '10px',
              padding: '18px 16px',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span
              className="font-mono block"
              style={{ fontSize: '9px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', marginBottom: '8px' }}
            >
              {stat.label}
            </span>
            <span
              className="font-mono font-bold block"
              style={{ fontSize: '24px', color: '#00f5ff', textShadow: '0 0 12px rgba(0,245,255,0.2)' }}
            >
              {stat.value}
            </span>
            <span
              className="font-mono block"
              style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '4px', letterSpacing: '0.04em' }}
            >
              {stat.sub}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Education Timeline */}
      <motion.div variants={itemVariants}>
        <h3
          className="font-mono font-bold mb-4"
          style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em' }}
        >
          EDUCATION TIMELINE
        </h3>
        <div className="flex flex-col gap-0 relative">
          {/* Vertical line */}
          <div
            className="absolute"
            style={{
              left: '87px',
              top: '8px',
              bottom: '8px',
              width: '2px',
              background: 'linear-gradient(180deg, #1c69d4, #00f5ff, #1c69d4)',
              opacity: 0.3,
              borderRadius: '1px',
            }}
          />

          {education.map((edu, i) => (
            <div key={i} className="flex gap-5 relative" style={{ padding: '12px 0' }}>
              {/* Year */}
              <span
                className="font-mono shrink-0"
                style={{
                  width: '80px',
                  fontSize: '11px',
                  color: '#00f5ff',
                  letterSpacing: '0.05em',
                  textAlign: 'right',
                  paddingTop: '2px',
                }}
              >
                {edu.year}
              </span>

              {/* Dot */}
              <div
                className="shrink-0"
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: edu.statusColor,
                  boxShadow: `0 0 8px ${edu.statusColor}60`,
                  marginTop: '4px',
                }}
              />

              {/* Content */}
              <div className="flex flex-col gap-1">
                <span
                  className="font-mono font-bold"
                  style={{ fontSize: '14px', color: '#fff', letterSpacing: '0.02em' }}
                >
                  {edu.degree}
                </span>
                <span
                  className="font-mono"
                  style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.02em' }}
                >
                  {edu.institution}
                </span>
                <div className="flex items-center gap-3 mt-1">
                  <span
                    className="font-mono"
                    style={{ fontSize: '12px', color: '#ff9500', letterSpacing: '0.03em' }}
                  >
                    {edu.score}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '8px',
                      color: edu.statusColor,
                      background: `${edu.statusColor}15`,
                      border: `1px solid ${edu.statusColor}30`,
                      borderRadius: '3px',
                      padding: '2px 6px',
                      letterSpacing: '0.1em',
                    }}
                  >
                    {edu.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Technical Highlights */}
      <motion.div variants={itemVariants}>
        <h3
          className="font-mono font-bold mb-4"
          style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.12em' }}
        >
          TECHNICAL HIGHLIGHTS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {techAreas.map((area) => (
            <div
              key={area.category}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.05)',
                borderRadius: '8px',
                padding: '14px 16px',
              }}
            >
              <span
                className="font-mono block mb-2"
                style={{ fontSize: '9px', color: '#00f5ff', letterSpacing: '0.12em', opacity: 0.7 }}
              >
                {area.category}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {area.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono"
                    style={{
                      fontSize: '10px',
                      color: 'rgba(255,255,255,0.6)',
                      background: 'rgba(255,255,255,0.04)',
                      borderRadius: '3px',
                      padding: '2px 6px',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Download */}
      <motion.div
        variants={itemVariants}
        className="flex items-center gap-4 mt-2"
        style={{
          background: 'rgba(0,245,255,0.03)',
          border: '1px solid rgba(0,245,255,0.1)',
          borderRadius: '12px',
          padding: '20px 24px',
        }}
      >
        <div className="flex flex-col gap-1 flex-1">
          <span className="font-mono font-bold" style={{ fontSize: '14px', color: '#fff', letterSpacing: '0.05em' }}>
            DOWNLOAD RESUME
          </span>
          <span className="font-mono" style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em' }}>
            PDF · 203 KB · Last updated 2025
          </span>
        </div>
        <a
          href="/SnehithResume.pdf"
          download
          className="font-mono font-bold"
          style={{
            background: 'rgba(0,245,255,0.1)',
            border: '1px solid rgba(0,245,255,0.3)',
            color: '#00f5ff',
            borderRadius: '8px',
            padding: '10px 24px',
            fontSize: '11px',
            letterSpacing: '0.12em',
            textDecoration: 'none',
            textShadow: '0 0 10px rgba(0,245,255,0.3)',
            transition: 'all 0.2s ease',
            whiteSpace: 'nowrap',
          }}
        >
          ↓ DOWNLOAD
        </a>
      </motion.div>
    </motion.div>
  );
}
