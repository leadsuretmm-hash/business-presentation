import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Layers, Wrench, Zap, Palette, Plus, Sparkles } from 'lucide-react';

interface Props { isDark: boolean; }

const usps = [
  {
    icon: Target,
    title: 'Business-Focused Solutions',
    desc: 'Every product we build is designed around your specific business goals and growth targets — not generic templates.',
    color: '#6C3CFF',
    gradient: 'linear-gradient(135deg, #6C3CFF, #7C3AED)',
  },
  {
    icon: Layers,
    title: 'Scalable Systems',
    desc: 'We architect systems that grow with you. From MVP to enterprise scale, our platforms handle millions of users without breaking a sweat.',
    color: '#A855F7',
    gradient: 'linear-gradient(135deg, #A855F7, #8B5CF6)',
  },
  {
    icon: Wrench,
    title: 'Custom-Built Platforms',
    desc: 'No cookie-cutter solutions. Every line of code is crafted specifically for your use case, ensuring perfect fit and maximum efficiency.',
    color: '#10B981',
    gradient: 'linear-gradient(135deg, #10B981, #059669)',
  },
  {
    icon: Zap,
    title: 'End-to-End Execution',
    desc: 'From discovery and design to development, deployment, and support — we own the complete journey so you never have to juggle multiple vendors.',
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B, #D97706)',
  },
  {
    icon: Palette,
    title: 'Strong UI/UX Approach',
    desc: 'Beautiful, intuitive interfaces that users love. We believe great software should look as good as it performs — because first impressions matter.',
    color: '#EC4899',
    gradient: 'linear-gradient(135deg, #EC4899, #BE185D)',
  },
];

export default function USPModule({ isDark }: Props) {
  const [revealed, setRevealed] = useState<number[]>([]);

  const toggle = (i: number) => {
    setRevealed(prev =>
      prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]
    );
  };

  const revealAll = () => setRevealed(usps.map((_, i) => i));
  const allRevealed = revealed.length === usps.length;

  return (
    <div className={`min-h-screen px-4 py-20 ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      <div className="max-w-3xl mx-auto">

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
            Why Choose Us
          </div>
          <h2 className={`font-display text-4xl md:text-6xl font-black leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Our{' '}
            <span
              style={{
                backgroundImage: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Unique Edge
            </span>
          </h2>
          <p className={`mt-3 text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Discover what makes us different
          </p>
        </motion.div>

        {/* Reveal All button */}
        <div className="flex justify-end mb-5">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={revealAll}
            disabled={allRevealed}
            className="text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300"
            style={
              allRevealed
                ? {
                    opacity: 0.4,
                    border: '1px solid rgba(108,60,255,0.3)',
                    color: '#6C3CFF',
                    cursor: 'not-allowed',
                  }
                : {
                    border: '1.5px solid #6C3CFF',
                    color: '#6C3CFF',
                    background: 'rgba(108,60,255,0.06)',
                  }
            }
          >
            Reveal All
          </motion.button>
        </div>

        {/* USP Accordion List */}
        <div className="space-y-3">
          {usps.map((usp, i) => {
            const isOpen = revealed.includes(i);
            return (
              <motion.div
                key={usp.title}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  onClick={() => toggle(i)}
                  className={`rounded-2xl cursor-pointer transition-all duration-300 overflow-hidden ${
                    isDark
                      ? 'bg-[#1E293B] border border-slate-700/50 hover:border-slate-600'
                      : 'bg-white border border-slate-100 hover:border-slate-300 shadow-sm hover:shadow-md'
                  }`}
                  style={{
                    borderLeft: `3px solid ${usp.color}`,
                  }}
                >
                  <div className="p-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {/* Gradient Icon */}
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ background: usp.gradient }}
                      >
                        <usp.icon size={18} className="text-white" />
                      </div>
                      <h3 className={`font-bold text-sm md:text-base font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        {usp.title}
                      </h3>
                    </div>
                    {/* Plus / X toggle */}
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.25, type: 'spring', stiffness: 300 }}
                      className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
                      style={{
                        background: isOpen ? usp.color : isDark ? 'rgba(148,163,184,0.1)' : 'rgba(148,163,184,0.15)',
                      }}
                    >
                      <Plus size={14} className={isOpen ? 'text-white' : isDark ? 'text-slate-400' : 'text-slate-500'} />
                    </motion.div>
                  </div>

                  {/* Expandable Description */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-5 pb-5 pt-0"
                          style={{
                            marginLeft: '3.75rem',
                          }}
                        >
                          <div
                            className="h-px mb-4"
                            style={{ background: `linear-gradient(to right, ${usp.color}30, transparent)` }}
                          />
                          <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                            {usp.desc}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Celebration Card */}
        <AnimatePresence>
          {allRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
              className="mt-8 p-7 rounded-3xl text-center overflow-hidden relative"
              style={{
                background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
              }}
            >
              {/* Decorative glow orbs */}
              <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, white, transparent)' }} />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, white, transparent)' }} />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                  <Sparkles size={22} className="text-white" />
                </div>
                <p className="text-white font-black text-xl font-display mb-2">
                  You've discovered all our advantages!
                </p>
                <p className="text-white/75 text-sm">
                  Now imagine them working for your business.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
