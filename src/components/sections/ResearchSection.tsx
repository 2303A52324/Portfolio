'use client';

import { motion } from 'framer-motion';

const publications = [
  {
    title:
      'Explainable AI-Powered Lung Cancer Prediction: A Multi-Model Machine Learning Study with Feature Interpretation and Risk Analysis',
    authors: 'Gunda Snehith',
    venue: 'IEEE Conference Publication',
    publisher: 'IEEE Xplore',
    year: '2025',
    url: 'https://ieeexplore.ieee.org/abstract/document/11502927',
    keywords: ['Explainable AI', 'XGBoost', 'SHAP', 'LIME', 'Lung Cancer', 'Machine Learning'],
  },
];

const impactMetrics = [
  { label: 'PUBLICATIONS', value: '1' },
  { label: 'CONFERENCE', value: 'IEEE' },
  { label: 'YEAR', value: '2025' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

export default function ResearchSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden py-24 px-6 md:px-12 lg:px-20">
      {/* Floating data streams background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${10 + i * 12}%`,
              width: '1px',
              height: '100%',
              background: `linear-gradient(180deg, transparent 0%, rgba(0,245,255,${0.04 + i * 0.01}) 40%, rgba(0,245,255,${0.08 + i * 0.01}) 50%, transparent 100%)`,
            }}
            animate={{ y: ['-100%', '100%'] }}
            transition={{
              duration: 6 + i * 1.2,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.7,
            }}
          />
        ))}
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-5xl"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="mb-14 flex items-center gap-4">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="shrink-0">
            <circle cx="14" cy="10" r="6" stroke="#00f5ff" strokeWidth="1.5" fill="none" />
            <circle cx="14" cy="10" r="2" fill="#00f5ff" opacity="0.7" />
            <ellipse cx="14" cy="10" rx="10" ry="4" stroke="#00f5ff" strokeWidth="0.8" opacity="0.4" />
            <line x1="14" y1="16" x2="14" y2="26" stroke="#00f5ff" strokeWidth="1.5" />
            <line x1="10" y1="22" x2="14" y2="26" stroke="#00f5ff" strokeWidth="1.2" />
            <line x1="18" y1="22" x2="14" y2="26" stroke="#00f5ff" strokeWidth="1.2" />
          </svg>
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.25em] text-hud-cyan text-glow-cyan">
              RESEARCH COMMAND CENTER
            </h2>
            <div className="mt-1 h-px w-48 bg-gradient-to-r from-hud-cyan/60 to-transparent" />
          </div>
        </motion.div>

        {/* Publication Card */}
        {publications.map((pub, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="scanline-overlay relative mb-12 rounded-lg p-[1px]"
            style={{
              background: 'linear-gradient(135deg, rgba(0,245,255,0.3), rgba(0,245,255,0.05), rgba(0,245,255,0.15))',
            }}
          >
            <div
              className="relative rounded-lg p-8 md:p-10"
              style={{
                background: 'linear-gradient(135deg, rgba(10,10,10,0.95) 0%, rgba(17,17,17,0.9) 50%, rgba(10,10,10,0.95) 100%)',
                backdropFilter: 'blur(20px)',
              }}
            >
              {/* Corner brackets */}
              <div className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-hud-cyan/40" />
              <div className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-hud-cyan/40" />
              <div className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-hud-cyan/40" />
              <div className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-hud-cyan/40" />

              {/* IEEE Badge */}
              <div className="mb-5 flex items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-widest text-emerald-400">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6.5L4.5 9L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  IEEE PUBLICATION
                </span>
              </div>

              {/* Title */}
              <h3
                className="mb-4 text-xl font-semibold leading-relaxed text-white md:text-2xl"
                style={{ textShadow: '0 0 30px rgba(255,255,255,0.08)' }}
              >
                {pub.title}
              </h3>

              {/* Authors */}
              <p className="mb-4 text-base text-neutral-400">{pub.authors}</p>

              {/* Venue / Publisher / Year */}
              <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-wider text-hud-cyan/80">
                <span>{pub.venue}</span>
                <span className="text-neutral-600">•</span>
                <span>{pub.publisher}</span>
                <span className="text-neutral-600">•</span>
                <span>{pub.year}</span>
              </div>

              {/* Keywords */}
              <div className="mb-8 flex flex-wrap gap-2">
                {pub.keywords.map((kw) => (
                  <motion.span
                    key={kw}
                    whileHover={{
                      boxShadow: '0 0 12px rgba(0,245,255,0.35)',
                      borderColor: 'rgba(0,245,255,0.5)',
                    }}
                    className="cursor-default rounded-full border border-hud-cyan/20 bg-hud-cyan/5 px-3 py-1 font-mono text-[10px] font-medium tracking-wider text-hud-cyan/70 transition-colors"
                  >
                    {kw}
                  </motion.span>
                ))}
              </div>

              {/* CTA Button */}
              <motion.a
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded border border-hud-cyan/40 bg-transparent px-5 py-2.5 font-mono text-xs font-semibold tracking-widest text-hud-cyan transition-all duration-300 hover:bg-hud-cyan/10 hover:shadow-[0_0_20px_rgba(0,245,255,0.2)]"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                VIEW ON IEEE XPLORE
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.a>
            </div>
          </motion.div>
        ))}

        {/* Research Impact Metrics */}
        <motion.div variants={itemVariants}>
          <h4 className="mb-5 font-mono text-[10px] font-semibold tracking-[0.3em] text-neutral-500">
            RESEARCH IMPACT
          </h4>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {impactMetrics.map((metric) => (
              <motion.div
                key={metric.label}
                whileHover={{ borderColor: 'rgba(0,245,255,0.35)', y: -2 }}
                className="glass-panel rounded-lg border border-hud-cyan/10 p-5 text-center transition-all duration-300"
              >
                <p className="mb-1 font-mono text-2xl font-bold text-hud-cyan text-glow-cyan">
                  {metric.value}
                </p>
                <p className="font-mono text-[10px] tracking-[0.2em] text-neutral-500">
                  {metric.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
