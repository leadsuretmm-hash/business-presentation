import { motion } from 'framer-motion';
import { Code2, GitBranch, Lightbulb, HeartHandshake } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface Props { isDark: boolean; }

const items = [
  {
    icon: Code2,
    title: 'Complete Digital Solutions',
    desc: 'End-to-end product delivery from wireframes to production — fully yours.',
    gradient: 'linear-gradient(135deg, #6C3CFF, #7C3AED)',
    glowColor: 'rgba(108,60,255,0.25)',
    tintColor: 'rgba(108,60,255,0.06)',
  },
  {
    icon: GitBranch,
    title: 'Scalable Architecture',
    desc: 'Systems built to handle 10 users or 10 million. Future-proofed from day one.',
    gradient: 'linear-gradient(135deg, #A855F7, #EC4899)',
    glowColor: 'rgba(168,85,247,0.25)',
    tintColor: 'rgba(168,85,247,0.06)',
  },
  {
    icon: Lightbulb,
    title: 'Business-Focused Thinking',
    desc: 'We think ROI, not just code. Every decision is made with your business outcomes in mind.',
    gradient: 'linear-gradient(135deg, #F59E0B, #FB7185)',
    glowColor: 'rgba(245,158,11,0.25)',
    tintColor: 'rgba(245,158,11,0.06)',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Support',
    desc: 'We stay with you after launch. Iterate, improve, and scale together.',
    gradient: 'linear-gradient(135deg, #10B981, #3B82F6)',
    glowColor: 'rgba(16,185,129,0.25)',
    tintColor: 'rgba(16,185,129,0.06)',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhatIGiveModule({ isDark }: Props) {
  const { ref, isInView } = useScrollAnimation();

  return (
    <div className={`min-h-screen px-4 py-20 ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      <div className="max-w-6xl mx-auto">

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
            My Commitment
          </div>
          <h2 className={`font-display text-4xl md:text-6xl font-black leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            What We{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Give
            </span>
          </h2>
        </motion.div>

        {/* Quote Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative mb-14 p-1 rounded-3xl"
          style={{
            background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
          }}
        >
          <div
            className={`rounded-[20px] px-8 py-10 text-center ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}
          >
            {/* Decorative quote marks */}
            <div
              className="text-7xl leading-none font-serif absolute top-3 left-6 opacity-20 select-none"
              style={{
                backgroundImage: 'linear-gradient(135deg, #6C3CFF, #EC4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              &ldquo;
            </div>
            <p className={`text-xl md:text-2xl font-bold italic leading-relaxed relative z-10 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              I don't just build software.{' '}
              <span
                style={{
                  backgroundImage: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                I build systems that help businesses grow.
              </span>
            </p>
          </div>
        </motion.div>

        {/* Two column layout: feature cards + decorative panel */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* Feature Cards 2x2 grid */}
          <motion.div
            ref={ref}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {items.map(({ icon: Icon, title, desc, gradient, glowColor, tintColor }) => (
              <motion.div
                key={title}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                className={`glass-card p-6 rounded-2xl relative overflow-hidden transition-all duration-300 ${
                  isDark
                    ? 'bg-[#1E293B] border border-slate-700/50'
                    : 'bg-white border border-slate-100 shadow-sm'
                }`}
                style={{
                  background: isDark
                    ? `linear-gradient(145deg, #1E293B, #1E293B), ${tintColor}`
                    : `linear-gradient(145deg, white, white)`,
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px ${glowColor}`;
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '';
                }}
              >
                {/* Subtle bg tint */}
                <div
                  className="absolute inset-0 opacity-[0.04] pointer-events-none"
                  style={{ background: gradient }}
                />
                {/* Gradient icon */}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 relative z-10"
                  style={{ background: gradient }}
                >
                  <Icon size={20} className="text-white" />
                </div>
                <h3 className={`font-bold text-base font-display mb-2 relative z-10 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {title}
                </h3>
                <p className={`text-sm leading-relaxed relative z-10 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Decorative Abstract Panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-2 flex items-center justify-center"
          >
            <div className="float-anim w-full max-w-xs">
              <div
                className={`relative rounded-3xl p-6 overflow-hidden ${isDark ? 'bg-[#1E293B]' : 'bg-white'} shadow-2xl`}
                style={{
                  border: '1px solid rgba(108,60,255,0.2)',
                }}
              >
                {/* Stacked gradient layers — abstract system visualization */}
                <div className="space-y-2 mb-6">
                  {[
                    { label: 'UI Layer', gradient: 'linear-gradient(90deg, #6C3CFF, #A855F7)', width: '100%' },
                    { label: 'API Layer', gradient: 'linear-gradient(90deg, #A855F7, #EC4899)', width: '85%' },
                    { label: 'Logic Layer', gradient: 'linear-gradient(90deg, #EC4899, #F59E0B)', width: '72%' },
                    { label: 'Data Layer', gradient: 'linear-gradient(90deg, #10B981, #3B82F6)', width: '60%' },
                  ].map(({ label, gradient, width }, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <div
                        className="h-8 rounded-xl flex items-center px-3 flex-shrink-0"
                        style={{ background: gradient, width }}
                      >
                        <span className="text-white text-xs font-semibold whitespace-nowrap">{label}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Floating status badges */}
                <div className="space-y-2.5">
                  {[
                    { text: 'System Active', color: '#10B981', dot: '#10B981' },
                    { text: 'Scaling Up', color: '#6C3CFF', dot: '#A855F7' },
                    { text: 'Growth Mode', color: '#EC4899', dot: '#EC4899' },
                  ].map(({ text, color, dot }, i) => (
                    <motion.div
                      key={text}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.8 + i * 0.12, type: 'spring', stiffness: 250 }}
                      className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl ${
                        isDark ? 'bg-slate-800/60' : 'bg-slate-50'
                      }`}
                      style={{ border: `1px solid ${color}30` }}
                    >
                      <span
                        className="w-2 h-2 rounded-full flex-shrink-0 animate-pulse"
                        style={{ background: dot }}
                      />
                      <span className="text-xs font-semibold" style={{ color }}>
                        {text}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Glow effect */}
                <div
                  className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-20 pointer-events-none"
                  style={{ background: 'radial-gradient(circle, #6C3CFF, transparent)' }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
