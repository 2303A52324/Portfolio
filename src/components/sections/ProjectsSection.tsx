'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface Project {
  id: number;
  title: string;
  description: string;
  highlight: string;
  tech: string[];
  timeline: string;
  github: string;
  published?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Crop Recommendation System',
    description:
      'Built a crop recommendation system enabling farmers to select optimal crops based on soil composition and environmental conditions. Implemented and evaluated Logistic Regression, SVM, KNN, and Perceptron classification algorithms for multi-class prediction.',
    highlight: '~98% accuracy using Linear SVM',
    tech: ['Python', 'Scikit-learn', 'SVM', 'KNN', 'Logistic Regression'],
    timeline: 'Dec 2023 – Mar 2024',
    github: '#',
  },
  {
    id: 2,
    title: 'Solar Radiation Prediction',
    description:
      'Developed a hybrid forecasting model combining Discrete Wavelet Transform (DWT) with an Artificial Neural Network (ANN) for solar energy prediction. Performed comprehensive data preprocessing including missing value imputation, outlier handling, normalization, and correlation-based feature selection.',
    highlight: 'Hybrid DWT + ANN Model',
    tech: ['Python', 'DWT', 'ANN', 'NumPy', 'Pandas'],
    timeline: 'Jun 2024 – Oct 2024',
    github: '#',
  },
  {
    id: 3,
    title: 'Lung Cancer Prediction',
    description:
      'Designed and implemented a lung cancer prediction system leveraging patient demographic, lifestyle, and medical history data across multiple ML models. Applied Explainable AI techniques including SHAP, LIME, PDP, and ICE plots to identify critical risk factors such as age, smoking duration, and toxic exposure.',
    highlight: '~98% accuracy · IEEE Published',
    tech: ['XGBoost', 'SHAP', 'LIME', 'PDP', 'Scikit-learn'],
    timeline: 'Aug 2025 – Nov 2025',
    github: '#',
    published: true,
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' as const } },
};

export default function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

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
            background: 'linear-gradient(180deg, #ff9500, #e22718)',
            borderRadius: '2px',
          }}
        />
        <h2
          className="font-mono font-bold tracking-widest"
          style={{ fontSize: '24px', color: '#fff', textShadow: '0 0 20px rgba(255,149,0,0.15)' }}
        >
          NAVIGATION SYSTEM
        </h2>
        {/* Nav icon */}
        <div
          className="ml-auto flex items-center gap-2"
          style={{ opacity: 0.4 }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff9500" strokeWidth="2" strokeLinecap="round">
            <polygon points="3 11 22 2 13 21 11 13 3 11" />
          </svg>
          <span className="font-mono" style={{ fontSize: '10px', color: '#ff9500', letterSpacing: '0.1em' }}>
            {projects.length} DESTINATIONS
          </span>
        </div>
      </div>

      {/* Project Cards */}
      <div className="flex flex-col gap-5">
        {projects.map((project) => (
          <motion.div
            key={project.id}
            variants={cardVariants}
            onClick={() => setExpandedId(expandedId === project.id ? null : project.id)}
            className="relative cursor-pointer group"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '12px',
              padding: '24px',
              backdropFilter: 'blur(8px)',
              overflow: 'hidden',
              transition: 'border-color 0.3s ease, transform 0.2s ease',
            }}
            whileHover={{
              borderColor: 'rgba(255,149,0,0.3)',
              y: -2,
            }}
          >
            {/* Left Accent */}
            <div
              className="absolute left-0 top-0 bottom-0"
              style={{
                width: project.published ? '4px' : '3px',
                background: project.published
                  ? 'linear-gradient(180deg, #00ff88, #00f5ff)'
                  : 'linear-gradient(180deg, #ff9500, #e22718)',
                borderRadius: '12px 0 0 12px',
              }}
            />

            {/* Background Number */}
            <span
              className="absolute font-mono font-bold pointer-events-none select-none"
              style={{
                right: '24px',
                top: '10px',
                fontSize: '80px',
                color: 'rgba(255,255,255,0.02)',
                lineHeight: 1,
              }}
            >
              0{project.id}
            </span>

            {/* Content */}
            <div className="relative flex flex-col gap-3 pl-3">
              {/* Top row */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h3
                    className="font-mono font-bold"
                    style={{
                      fontSize: '18px',
                      color: '#fff',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {project.title}
                  </h3>
                  <span
                    className="font-mono"
                    style={{ fontSize: '11px', color: '#00f5ff', letterSpacing: '0.08em' }}
                  >
                    {project.timeline}
                  </span>
                </div>

                {/* Published Badge */}
                {project.published && (
                  <span
                    className="font-mono shrink-0"
                    style={{
                      fontSize: '9px',
                      color: '#00ff88',
                      background: 'rgba(0,255,136,0.08)',
                      border: '1px solid rgba(0,255,136,0.2)',
                      borderRadius: '4px',
                      padding: '3px 8px',
                      letterSpacing: '0.1em',
                    }}
                  >
                    ✓ IEEE PUBLISHED
                  </span>
                )}
              </div>

              {/* Highlight */}
              <div className="flex items-center gap-2">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ff9500" strokeWidth="2.5">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                <span
                  className="font-mono font-semibold"
                  style={{ fontSize: '13px', color: '#ff9500', letterSpacing: '0.03em' }}
                >
                  {project.highlight}
                </span>
              </div>

              {/* Description (always visible) */}
              <p
                style={{
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.55)',
                  lineHeight: '1.6',
                  maxHeight: expandedId === project.id ? '200px' : '42px',
                  overflow: 'hidden',
                  transition: 'max-height 0.4s ease',
                }}
              >
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="font-mono"
                    style={{
                      fontSize: '10px',
                      color: 'rgba(255,255,255,0.6)',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      borderRadius: '4px',
                      padding: '2px 8px',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Expand indicator */}
              <div className="flex items-center justify-between mt-1">
                <span
                  className="font-mono"
                  style={{ fontSize: '9px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em' }}
                >
                  {expandedId === project.id ? 'CLICK TO COLLAPSE' : 'CLICK TO EXPAND'}
                </span>
                {project.github !== '#' && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="font-mono"
                    style={{
                      fontSize: '10px',
                      color: '#00f5ff',
                      letterSpacing: '0.08em',
                      textDecoration: 'none',
                      border: '1px solid rgba(0,245,255,0.2)',
                      borderRadius: '4px',
                      padding: '3px 10px',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    VIEW SOURCE →
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
