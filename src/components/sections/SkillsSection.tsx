'use client';

import { motion } from 'framer-motion';

interface Skill {
  name: string;
  power: number;
  category: string;
}

const skills: Skill[] = [
  { name: 'Python', power: 95, category: 'POWERTRAIN' },
  { name: 'Machine Learning', power: 92, category: 'POWERTRAIN' },
  { name: 'Deep Learning', power: 88, category: 'POWERTRAIN' },
  { name: 'TensorFlow / Keras', power: 85, category: 'TURBO SYSTEM' },
  { name: 'Scikit-learn', power: 88, category: 'TURBO SYSTEM' },
  { name: 'NumPy / Pandas', power: 90, category: 'TURBO SYSTEM' },
  { name: 'Data Analytics', power: 90, category: 'TELEMETRY' },
  { name: 'React', power: 80, category: 'CHASSIS' },
  { name: 'HTML / CSS', power: 85, category: 'CHASSIS' },
  { name: 'Java', power: 78, category: 'AUXILIARY' },
  { name: 'SQL / MySQL', power: 82, category: 'AUXILIARY' },
  { name: 'OpenCV', power: 75, category: 'VISION SYSTEM' },
  { name: 'NLP', power: 80, category: 'INTELLIGENCE' },
  { name: 'Git / GitHub', power: 82, category: 'CONTROL UNIT' },
  { name: 'DSA', power: 78, category: 'CORE ENGINE' },
];

const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
  if (!acc[skill.category]) acc[skill.category] = [];
  acc[skill.category].push(skill);
  return acc;
}, {});

const avgPower = Math.round(skills.reduce((s, sk) => s + sk.power, 0) / skills.length);
const peakSkill = skills.reduce((a, b) => (a.power > b.power ? a : b));

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' as const } },
};

export default function SkillsSection() {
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
            background: 'linear-gradient(180deg, #1c69d4, #00f5ff)',
            borderRadius: '2px',
          }}
        />
        <h2
          className="font-mono font-bold tracking-widest"
          style={{ fontSize: '24px', color: '#fff', textShadow: '0 0 20px rgba(0,245,255,0.15)' }}
        >
          PERFORMANCE ANALYTICS
        </h2>
      </div>
      <p
        className="font-mono"
        style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.08em', marginTop: '-12px' }}
      >
        // REAL-TIME CAPABILITY DIAGNOSTICS
      </p>

      {/* Skill Categories */}
      <div className="flex flex-col gap-6">
        {Object.entries(grouped).map(([category, catSkills]) => (
          <motion.div key={category} variants={itemVariants} className="flex flex-col gap-2">
            {/* Category Header */}
            <span
              className="font-mono"
              style={{
                fontSize: '10px',
                color: '#00f5ff',
                letterSpacing: '0.15em',
                opacity: 0.7,
              }}
            >
              // {category}
            </span>

            {/* Skill Bars */}
            {catSkills.map((skill, i) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="flex items-center gap-3"
                style={{ height: '32px' }}
              >
                {/* Skill Name */}
                <span
                  className="font-mono shrink-0"
                  style={{
                    width: '140px',
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.85)',
                    letterSpacing: '0.02em',
                  }}
                >
                  {skill.name}
                </span>

                {/* Bar Track */}
                <div
                  className="relative flex-1"
                  style={{
                    height: '6px',
                    background: '#1a1a1a',
                    borderRadius: '3px',
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.power}%` }}
                    transition={{ duration: 1, delay: i * 0.05 + 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    style={{
                      height: '100%',
                      background: `linear-gradient(90deg, #1c69d4, #00f5ff)`,
                      borderRadius: '3px',
                      boxShadow: '0 0 8px rgba(0,245,255,0.3)',
                    }}
                  />
                </div>

                {/* Power Value */}
                <span
                  className="font-mono shrink-0 text-right"
                  style={{
                    width: '50px',
                    fontSize: '12px',
                    color: '#00f5ff',
                    letterSpacing: '0.05em',
                  }}
                >
                  {skill.power} <span style={{ fontSize: '9px', opacity: 0.6 }}>HP</span>
                </span>
              </motion.div>
            ))}
          </motion.div>
        ))}
      </div>

      {/* Summary Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-3 gap-4 mt-4"
      >
        {[
          { label: 'TOTAL SYSTEMS', value: skills.length.toString(), unit: '' },
          { label: 'AVG POWER', value: avgPower.toString(), unit: 'HP' },
          { label: 'PEAK OUTPUT', value: peakSkill.power.toString(), unit: `HP · ${peakSkill.name}` },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '8px',
              padding: '16px',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span
              className="font-mono block"
              style={{ fontSize: '9px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em', marginBottom: '6px' }}
            >
              {stat.label}
            </span>
            <span
              className="font-mono font-bold"
              style={{ fontSize: '28px', color: '#00f5ff', textShadow: '0 0 15px rgba(0,245,255,0.2)' }}
            >
              {stat.value}
            </span>
            {stat.unit && (
              <span
                className="font-mono ml-1"
                style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}
              >
                {stat.unit}
              </span>
            )}
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
