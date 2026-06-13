'use client';

import { motion } from 'framer-motion';

/* ── Animation Variants ─────────────────────────────────────── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

/* ── Data ────────────────────────────────────────────────────── */
const education = [
  {
    year: '2023–2027',
    institution: 'SR University, Warangal',
    degree: 'B.Tech CSE (AI & ML)',
    score: 'CGPA: 9.147',
    status: 'IN PROGRESS' as const,
  },
  {
    year: '2021–2023',
    institution: 'SR Edu Center',
    degree: 'Intermediate (MPC)',
    score: '93.9%',
    status: 'COMPLETED' as const,
  },
];

const certifications = [
  { name: 'Python for Data Science, AI and Development', issuer: 'IBM', year: '2023' },
  { name: 'Introduction to Artificial Intelligence', issuer: 'IBM', year: '2024' },
  { name: 'Generative AI: Introduction and Applications', issuer: 'IBM', year: '2024' },
  { name: 'Building AI-Powered Chatbots Without Programming', issuer: 'IBM', year: '2024' },
  { name: 'AI Foundations for Everyone', issuer: 'IBM', year: '2024' },
];

/* ── Component ──────────────────────────────────────────────── */
export default function AboutSection() {
  return (
    <motion.section
      className="min-h-screen w-full px-6 py-16 md:px-12 lg:px-20"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* ── Header ──────────────────────────────────────────── */}
      <motion.div variants={itemVariants} className="mb-12">
        <h2 className="font-mono text-sm tracking-[0.3em] uppercase text-hud-cyan text-glow-cyan">
          // GEAR 01
        </h2>
        <h1 className="mt-2 font-mono text-3xl font-bold tracking-widest uppercase text-white md:text-4xl">
          DRIVER PROFILE
        </h1>
        <div className="mt-3 h-[2px] w-32 bg-gradient-to-r from-hud-cyan to-transparent" />
      </motion.div>

      {/* ── Main Grid ───────────────────────────────────────── */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        {/* ── Left Column: Driver ID Card (3/5) ─────────── */}
        <motion.div variants={itemVariants} className="lg:col-span-3">
          <div className="glass-panel relative overflow-hidden rounded-lg p-8">
            {/* M-Stripe accent */}
            <div className="m-stripe absolute top-0 left-0 h-1 w-full" />

            {/* Scanline texture */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,245,255,0.08) 2px, rgba(0,245,255,0.08) 4px)',
              }}
            />

            <div className="relative z-10">
              {/* Label */}
              <div className="mb-6 flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-hud-cyan animate-pulse-glow" />
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-hud-cyan/70">
                  DRIVER IDENTIFICATION MODULE
                </span>
              </div>

              {/* Name */}
              <h2 className="text-3xl font-bold tracking-wide text-white md:text-4xl">
                SNEHITH GUNDA
              </h2>

              {/* Title */}
              <p className="mt-2 font-mono text-sm tracking-wider text-chrome/70">
                AI/ML Engineer · Full Stack Developer · Researcher
              </p>

              {/* Divider */}
              <div className="my-6 h-px w-full bg-gradient-to-r from-bmw-blue/40 via-hud-cyan/20 to-transparent" />

              {/* Bio */}
              <p className="max-w-2xl leading-relaxed text-chrome/60 text-[15px]">
                Passionate AI/ML engineer and researcher currently pursuing B.Tech in Computer
                Science Engineering with specialization in AI &amp; ML at SR University, Warangal.
                Dedicated to pushing the boundaries of machine learning, explainable AI, and
                data-driven solutions.
              </p>

              {/* Quick Stats Row */}
              <div className="mt-8 flex flex-wrap gap-6">
                {[
                  { label: 'CGPA', value: '9.147' },
                  { label: 'CERTS', value: '05' },
                  { label: 'STATUS', value: 'ACTIVE' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <span className="block font-mono text-xl font-bold text-hud-cyan">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-chrome/40 uppercase">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Right Column: Education Timeline (2/5) ────── */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <div className="mb-4">
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-hud-cyan/70">
              // EDUCATION LOG
            </span>
          </div>

          <div className="relative space-y-6">
            {/* Timeline line */}
            <div className="absolute top-0 left-[52px] h-full w-px bg-gradient-to-b from-bmw-blue via-bmw-blue/40 to-transparent" />

            {education.map((edu, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                className="relative flex gap-5"
              >
                {/* Year badge */}
                <div className="z-10 flex h-[26px] shrink-0 items-center justify-center">
                  <span className="font-mono text-[11px] font-semibold text-hud-cyan whitespace-nowrap">
                    {edu.year}
                  </span>
                </div>

                {/* Timeline dot */}
                <div className="relative z-10 mt-[6px] flex shrink-0 items-start">
                  <div
                    className={`h-3 w-3 rounded-full border-2 ${
                      edu.status === 'IN PROGRESS'
                        ? 'border-green-400 bg-green-400/30 shadow-[0_0_8px_rgba(74,222,128,0.5)]'
                        : 'border-bmw-blue bg-bmw-blue/30'
                    }`}
                  />
                </div>

                {/* Content card */}
                <div className="glass-panel-light flex-1 rounded-md p-4">
                  <h4 className="text-sm font-semibold text-white">{edu.institution}</h4>
                  <p className="mt-1 text-xs text-chrome/60">{edu.degree}</p>
                  <p className="mt-0.5 font-mono text-xs text-hud-cyan/80">{edu.score}</p>

                  {/* Status badge */}
                  <div className="mt-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[9px] tracking-wider uppercase ${
                        edu.status === 'IN PROGRESS'
                          ? 'border border-green-500/30 bg-green-500/10 text-green-400'
                          : 'border border-bmw-blue/30 bg-bmw-blue/10 text-bmw-blue'
                      }`}
                    >
                      {edu.status === 'IN PROGRESS' && (
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-400" />
                      )}
                      {edu.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Certifications Grid ─────────────────────────────── */}
      <motion.div variants={itemVariants} className="mt-14">
        <div className="mb-6">
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-hud-cyan/70">
            // CERTIFIED MODULES
          </span>
        </div>

        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          variants={containerVariants}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{
                borderColor: 'rgba(28, 105, 212, 0.5)',
                transition: { duration: 0.2 },
              }}
              className="glass-panel group relative overflow-hidden rounded-lg border border-white/[0.04] p-5 transition-colors duration-300 hover:border-bmw-blue/40"
            >
              {/* Subtle hover glow */}
              <div className="pointer-events-none absolute inset-0 rounded-lg bg-bmw-blue/[0.03] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative z-10 flex items-start gap-4">
                {/* IBM Badge */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-bmw-blue/20 bg-bmw-blue/10">
                  <span className="font-mono text-[10px] font-bold text-bmw-blue">IBM</span>
                </div>

                <div className="flex-1">
                  <h4 className="text-sm font-medium leading-snug text-white/90">
                    {cert.name}
                  </h4>
                  <p className="mt-1.5 font-mono text-[10px] tracking-wider text-hud-cyan/60">
                    {cert.issuer} · {cert.year}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Footer System Status ────────────────────────────── */}
      <motion.div
        variants={itemVariants}
        className="mt-12 flex items-center justify-between border-t border-white/[0.04] pt-4"
      >
        <span className="font-mono text-[9px] tracking-wider text-chrome/30 uppercase">
          SYS:DRIVER_PROFILE v1.0 · MODULE LOADED
        </span>
        <span className="font-mono text-[9px] tracking-wider text-hud-cyan/40">
          ■ ONLINE
        </span>
      </motion.div>
    </motion.section>
  );
}
