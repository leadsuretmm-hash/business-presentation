import { motion } from 'framer-motion';
import { Building2, Rocket, ShoppingBag, Briefcase, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import type { Module } from '../../types';

interface Props { isDark: boolean; onChange: (m: Module) => void; }

const targets = [
  {
    icon: Building2,
    title: 'Business Owners',
    desc: 'Ready to digitize and scale your operations with a custom system built for your workflow.',
    gradient: 'linear-gradient(135deg, #6C3CFF, #7C3AED)',
    glowColor: 'rgba(108,60,255,0.3)',
    tintColor: 'rgba(108,60,255,0.05)',
    accentColor: '#6C3CFF',
  },
  {
    icon: Rocket,
    title: 'Startups',
    desc: 'Fast-moving teams needing an MVP or full platform built right the first time.',
    gradient: 'linear-gradient(135deg, #A855F7, #EC4899)',
    glowColor: 'rgba(168,85,247,0.3)',
    tintColor: 'rgba(168,85,247,0.05)',
    accentColor: '#A855F7',
  },
  {
    icon: ShoppingBag,
    title: 'Retail Chains',
    desc: 'Multi-location businesses needing centralized management and real-time visibility.',
    gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    glowColor: 'rgba(245,158,11,0.3)',
    tintColor: 'rgba(245,158,11,0.05)',
    accentColor: '#F59E0B',
  },
  {
    icon: Briefcase,
    title: 'Service Providers',
    desc: 'Professionals looking to automate bookings, payments, and client management.',
    gradient: 'linear-gradient(135deg, #10B981, #3B82F6)',
    glowColor: 'rgba(16,185,129,0.3)',
    tintColor: 'rgba(16,185,129,0.05)',
    accentColor: '#10B981',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhatINeedModule({ isDark, onChange }: Props) {
  const { ref, isInView } = useScrollAnimation();

  return (
    <div className={`min-h-screen px-4 py-20 ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: isDark ? 'rgba(108,60,255,0.15)' : 'rgba(108,60,255,0.08)',
              color: '#6C3CFF',
              border: '1px solid rgba(108,60,255,0.25)',
            }}
          >
            Let's Build Together
          </div>
          <h2 className={`font-display text-4xl md:text-6xl font-black leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Who We{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Work With
            </span>
          </h2>
          <p className={`mt-4 max-w-xl mx-auto text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            We partner with ambitious businesses ready to leverage technology for growth.
          </p>
        </motion.div>

        {/* Target Cards 2x2 grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14"
        >
          {targets.map(({ icon: Icon, title, desc, gradient, glowColor, tintColor, accentColor }) => (
            <motion.div
              key={title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className={`group relative p-7 rounded-3xl cursor-pointer transition-all duration-300 overflow-hidden ${
                isDark
                  ? 'bg-[#1E293B] border border-slate-700/50'
                  : 'bg-white border border-slate-100 shadow-sm'
              }`}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.boxShadow = `0 12px 48px ${glowColor}`;
                el.style.borderColor = `${accentColor}40`;
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.boxShadow = '';
                el.style.borderColor = '';
              }}
            >
              {/* Gradient tint background */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ background: `linear-gradient(145deg, ${tintColor}, transparent)` }}
              />

              {/* Large gradient icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5 relative z-10"
                style={{ background: gradient }}
              >
                <Icon size={28} className="text-white" />
              </div>

              {/* Title */}
              <h3 className={`font-display font-black text-xl mb-3 relative z-10 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {title}
              </h3>

              {/* Description */}
              <p className={`text-sm leading-relaxed mb-5 relative z-10 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {desc}
              </p>

              {/* "Explore Partnership" link */}
              <div
                className="flex items-center gap-1.5 text-sm font-semibold relative z-10 transition-all duration-200 group-hover:gap-2.5"
                style={{ color: accentColor }}
              >
                Explore Partnership
                <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <p className={`text-xl font-bold mb-6 font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Does this sound like you?
          </p>
          <motion.button
            whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(108,60,255,0.5)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onChange('contact' as Module)}
            className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl text-white font-bold text-base font-display transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
              boxShadow: '0 4px 24px rgba(108,60,255,0.35)',
            }}
          >
            Let's Build Together
            <ArrowRight size={18} />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
