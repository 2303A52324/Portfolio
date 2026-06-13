'use client';

import { motion } from 'framer-motion';
import { useState, FormEvent } from 'react';

const contactItems = [
  {
    icon: '✉',
    label: 'EMAIL',
    value: 'snehithgunda@gmail.com',
    href: 'mailto:snehithgunda@gmail.com',
    color: '#ff9500',
  },
  {
    icon: '☎',
    label: 'PHONE',
    value: '+91 9676362222',
    href: 'tel:+919676362222',
    color: '#ff9500',
  },
  {
    icon: '⟁',
    label: 'GITHUB',
    value: 'github.com/2303A52324',
    href: 'https://github.com/2303A52324',
    color: '#00f5ff',
  },
  {
    icon: '◈',
    label: 'LINKEDIN',
    value: 'snehith-gunda',
    href: 'https://www.linkedin.com/in/snehith-gunda/',
    color: '#1c69d4',
  },
  {
    icon: '◎',
    label: 'LOCATION',
    value: 'Warangal, India',
    href: '#',
    color: '#e22718',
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

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.open(`mailto:snehithgunda@gmail.com?subject=${subject}&body=${body}`, '_self');
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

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
            background: 'linear-gradient(180deg, #e22718, #ff4040)',
            borderRadius: '2px',
          }}
        />
        <h2
          className="font-mono font-bold tracking-widest"
          style={{ fontSize: '24px', color: '#fff', textShadow: '0 0 20px rgba(226,39,24,0.15)' }}
        >
          REAR VIEW — CONTACT
        </h2>
        {/* Reverse badge */}
        <span
          className="font-mono font-bold ml-auto"
          style={{
            fontSize: '14px',
            color: '#e22718',
            background: 'rgba(226,39,24,0.1)',
            border: '1px solid rgba(226,39,24,0.25)',
            borderRadius: '6px',
            padding: '4px 12px',
            letterSpacing: '0.15em',
            textShadow: '0 0 10px rgba(226,39,24,0.4)',
          }}
        >
          R
        </span>
      </div>

      {/* Contact Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {contactItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            className="group relative block"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '10px',
              padding: '18px 20px',
              textDecoration: 'none',
              transition: 'all 0.3s ease',
              overflow: 'hidden',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = `${item.color}44`;
              el.style.boxShadow = `0 0 20px ${item.color}15, inset 0 0 20px ${item.color}08`;
              el.style.transform = 'scale(1.01)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.borderColor = 'rgba(255,255,255,0.06)';
              el.style.boxShadow = 'none';
              el.style.transform = 'scale(1)';
            }}
          >
            {/* Left border accent */}
            <div
              className="absolute left-0 top-0 bottom-0"
              style={{
                width: '3px',
                background: item.color,
                opacity: 0.5,
                borderRadius: '10px 0 0 10px',
              }}
            />

            <div className="flex items-center gap-4 pl-2">
              {/* Icon */}
              <span style={{ fontSize: '20px', filter: `drop-shadow(0 0 6px ${item.color}40)` }}>
                {item.icon}
              </span>

              <div className="flex flex-col gap-0.5">
                <span
                  className="font-mono"
                  style={{ fontSize: '9px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.12em' }}
                >
                  {item.label}
                </span>
                <span
                  className="font-mono"
                  style={{ fontSize: '14px', color: '#fff', letterSpacing: '0.02em' }}
                >
                  {item.value}
                </span>
              </div>

              {/* Arrow */}
              {item.href !== '#' && (
                <span
                  className="ml-auto font-mono"
                  style={{ fontSize: '14px', color: 'rgba(255,255,255,0.15)', transition: 'color 0.2s' }}
                >
                  →
                </span>
              )}
            </div>
          </a>
        ))}
      </motion.div>

      {/* Contact Form */}
      <motion.div variants={itemVariants} className="mt-2">
        <h3
          className="font-mono font-bold mb-4"
          style={{
            fontSize: '14px',
            color: 'rgba(255,255,255,0.6)',
            letterSpacing: '0.12em',
          }}
        >
          SEND A MESSAGE
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="YOUR NAME"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="font-mono"
              style={{
                background: '#111',
                border: '1px solid #333',
                borderRadius: '8px',
                padding: '12px 16px',
                color: '#fff',
                fontSize: '13px',
                letterSpacing: '0.05em',
                outline: 'none',
                transition: 'border-color 0.2s ease',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#00f5ff')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#333')}
            />
            <input
              type="email"
              placeholder="YOUR EMAIL"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="font-mono"
              style={{
                background: '#111',
                border: '1px solid #333',
                borderRadius: '8px',
                padding: '12px 16px',
                color: '#fff',
                fontSize: '13px',
                letterSpacing: '0.05em',
                outline: 'none',
                transition: 'border-color 0.2s ease',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#00f5ff')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#333')}
            />
          </div>

          <textarea
            placeholder="YOUR MESSAGE"
            required
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="font-mono"
            style={{
              background: '#111',
              border: '1px solid #333',
              borderRadius: '8px',
              padding: '12px 16px',
              color: '#fff',
              fontSize: '13px',
              letterSpacing: '0.05em',
              outline: 'none',
              resize: 'vertical',
              transition: 'border-color 0.2s ease',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = '#00f5ff')}
            onBlur={(e) => (e.currentTarget.style.borderColor = '#333')}
          />

          <button
            type="submit"
            className="font-mono font-bold self-start"
            style={{
              background: sent ? 'rgba(0,255,136,0.15)' : 'rgba(0,245,255,0.1)',
              border: `1px solid ${sent ? 'rgba(0,255,136,0.3)' : 'rgba(0,245,255,0.3)'}`,
              color: sent ? '#00ff88' : '#00f5ff',
              borderRadius: '8px',
              padding: '10px 28px',
              fontSize: '12px',
              letterSpacing: '0.15em',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              textShadow: `0 0 10px ${sent ? 'rgba(0,255,136,0.3)' : 'rgba(0,245,255,0.3)'}`,
            }}
          >
            {sent ? '✓ TRANSMITTED' : 'TRANSMIT →'}
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
}
