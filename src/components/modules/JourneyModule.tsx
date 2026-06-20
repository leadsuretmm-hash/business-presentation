import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, RefreshCw } from 'lucide-react';

interface Props { isDark: boolean; }

const milestones = [
  {
    year: '2022',
    title: 'Where It All Began',
    description: 'An idea sparked over a simple tea shop conversation among friends… what started as a thought soon became a vision.',
    color: '#6C3CFF',
    team: '1',
    num: '01',
  },
  {
    year: '2022',
    title: 'The Solo Start',
    description: 'With nothing but determination, the journey began alone— operating from a coworking space as a Website Development Company, laying the first foundation.',
    color: '#7C3AED',
    team: '1',
    num: '02',
  },
  {
    year: '2023',
    title: 'The First Breakthrough',
    description: 'The team grew to 5 passionate individuals. A major milestone followed—our first digital marketing project signed with TNVL Chennai team, marking our entry into real business impact.',
    color: '#A855F7',
    team: '5',
    num: '03',
  },
  {
    year: '2024',
    title: 'Building Our Own Space',
    description: 'Now a team of 8, we took a big leap— moving into our very own office in Egmore, turning ambition into reality.',
    color: '#F59E0B',
    team: '8',
    num: '04',
  },
  {
    year: '2025',
    title: 'The Transformation Era',
    description: 'A defining shift—evolving from a service-based company into a full-fledged software company. Secured our first core software project and rapidly scaled the team to 20 members.',
    color: '#10B981',
    team: '20',
    num: '05',
  },
];

const closing = '"From a tea shop idea to a growing tech force — this is just the beginning."';

export default function JourneyModule({ isDark }: Props) {
  const [current, setCurrent] = useState(0);
  const [showClosing, setShowClosing] = useState(false);
  const [direction, setDirection] = useState(1);

  const go = (next: number) => {
    if (next >= milestones.length) {
      setDirection(1);
      setShowClosing(true);
      return;
    }
    if (next < 0) return;
    setDirection(next > current ? 1 : -1);
    setCurrent(next);
    setShowClosing(false);
  };

  const navigateDot = (i: number) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
    setShowClosing(false);
  };

  const reset = () => {
    setDirection(-1);
    setCurrent(0);
    setShowClosing(false);
  };

  const milestone = milestones[current];

  const slideVariants = {
    enter: (dir: number) => ({ x: dir * 80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: -dir * 80, opacity: 0 }),
  };

  return (
    <div className={`min-h-screen px-4 py-20 flex flex-col ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      <div className="max-w-4xl mx-auto w-full flex flex-col flex-1">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase font-display">Our Story</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
            The{' '}
            <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Progress Dots Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center justify-center mb-10 px-2"
        >
          <div className="flex items-center gap-0">
            {milestones.map((m, i) => {
              const isActive = !showClosing && current === i;
              const isPast = showClosing || current > i;
              return (
                <div key={i} className="flex items-center">
                  <button
                    onClick={() => navigateDot(i)}
                    className="relative flex flex-col items-center group"
                    aria-label={`Go to milestone ${i + 1}`}
                  >
                    {/* Glow ring for active */}
                    {isActive && (
                      <motion.div
                        layoutId="dot-glow"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: m.color,
                          filter: 'blur(8px)',
                          opacity: 0.5,
                          transform: 'scale(1.8)',
                        }}
                      />
                    )}
                    <motion.div
                      animate={{
                        scale: isActive ? 1.3 : 1,
                        boxShadow: isActive ? `0 0 0 3px ${m.color}40, 0 0 16px ${m.color}60` : 'none',
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                      className="relative w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold z-10 transition-all"
                      style={{
                        background: isActive
                          ? m.color
                          : isPast
                          ? `${m.color}60`
                          : isDark ? '#1E293B' : '#E2E8F0',
                        border: isActive ? `2px solid ${m.color}` : `2px solid ${isPast ? m.color + '40' : isDark ? '#334155' : '#CBD5E1'}`,
                        color: isActive || isPast ? '#fff' : isDark ? '#64748B' : '#94A3B8',
                      }}
                    >
                      {m.year.slice(2)}
                    </motion.div>
                    <span
                      className="text-[10px] mt-1.5 font-medium font-display hidden sm:block whitespace-nowrap"
                      style={{ color: isActive ? m.color : isDark ? '#475569' : '#94A3B8' }}
                    >
                      {m.year}
                    </span>
                  </button>

                  {/* Connector line */}
                  {i < milestones.length - 1 && (
                    <div className="relative w-10 sm:w-16 h-0.5 mx-1" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }}>
                      <motion.div
                        className="absolute top-0 left-0 h-full rounded-full"
                        animate={{ width: current > i || showClosing ? '100%' : '0%' }}
                        transition={{ duration: 0.4 }}
                        style={{ background: `linear-gradient(90deg, ${m.color}, ${milestones[i + 1].color})` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}

            {/* End dot connector */}
            <div className="relative w-10 sm:w-16 h-0.5 mx-1" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }}>
              <motion.div
                className="absolute top-0 left-0 h-full rounded-full"
                animate={{ width: showClosing ? '100%' : '0%' }}
                transition={{ duration: 0.4 }}
                style={{ background: 'linear-gradient(90deg, #10B981, #6C3CFF)' }}
              />
            </div>

            {/* End dot */}
            <button
              onClick={() => setShowClosing(true)}
              className="relative flex flex-col items-center group"
              aria-label="Go to closing slide"
            >
              {showClosing && (
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{ background: '#6C3CFF', filter: 'blur(8px)', opacity: 0.5, transform: 'scale(1.8)' }}
                />
              )}
              <motion.div
                animate={{ scale: showClosing ? 1.3 : 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold z-10"
                style={{
                  background: showClosing
                    ? 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)'
                    : isDark ? '#1E293B' : '#E2E8F0',
                  border: showClosing ? '2px solid #A855F7' : `2px solid ${isDark ? '#334155' : '#CBD5E1'}`,
                  color: showClosing ? '#fff' : isDark ? '#64748B' : '#94A3B8',
                }}
              >
                ★
              </motion.div>
              <span
                className="text-[10px] mt-1.5 font-medium font-display hidden sm:block"
                style={{ color: showClosing ? '#A855F7' : isDark ? '#475569' : '#94A3B8' }}
              >
                End
              </span>
            </button>
          </div>
        </motion.div>

        {/* Main Card Area */}
        <div className="relative flex-1" style={{ minHeight: '60vh' }}>
          <AnimatePresence mode="wait" custom={direction}>
            {showClosing ? (
              <motion.div
                key="closing"
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04, y: -20 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div
                  className={`w-full max-w-xl mx-auto rounded-3xl p-10 text-center relative overflow-hidden ${
                    isDark
                      ? 'bg-[#1E293B]/80 border border-white/10 shadow-2xl backdrop-blur-xl'
                      : 'bg-white/80 border border-white/60 shadow-glass backdrop-blur-xl'
                  }`}
                  style={{ boxShadow: isDark ? '0 25px 60px rgba(108,60,255,0.15)' : '0 25px 60px rgba(108,60,255,0.1)' }}
                >
                  {/* Gradient background blob */}
                  <div
                    className="absolute inset-0 opacity-10 rounded-3xl"
                    style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)' }}
                  />

                  <div className="relative z-10">
                    <div className="text-6xl mb-6 float-anim inline-block">🍵</div>
                    <p
                      className={`text-xl md:text-2xl font-bold font-display leading-relaxed mb-8 ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {closing}
                    </p>
                    <button
                      onClick={reset}
                      className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl text-sm font-semibold text-white font-display"
                      style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)' }}
                    >
                      <RefreshCw size={16} />
                      Relive Journey
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={current}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <div
                  className={`w-full h-full rounded-3xl p-7 md:p-10 relative overflow-hidden ${
                    isDark
                      ? 'bg-[#1E293B]/80 border border-white/10 backdrop-blur-xl'
                      : 'bg-white/80 border border-white/60 backdrop-blur-xl'
                  }`}
                  style={{
                    boxShadow: isDark
                      ? `0 25px 60px ${milestone.color}18`
                      : `0 25px 60px ${milestone.color}12`,
                  }}
                >
                  {/* Gradient left border */}
                  <div
                    className="absolute top-0 left-0 w-1 h-full rounded-l-3xl"
                    style={{ background: milestone.color }}
                  />

                  {/* Subtle background glow */}
                  <div
                    className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
                    style={{
                      background: `radial-gradient(circle, ${milestone.color}30, transparent 70%)`,
                    }}
                  />

                  {/* Giant faded milestone number */}
                  <div
                    className="absolute bottom-4 right-6 text-8xl font-black select-none pointer-events-none leading-none"
                    style={{ color: milestone.color, opacity: 0.05 }}
                  >
                    {milestone.num}
                  </div>

                  {/* Top row: year tag + team badge */}
                  <div className="flex items-start justify-between mb-8 relative z-10">
                    <div
                      className="px-4 py-1.5 rounded-xl text-xs font-bold font-display tracking-widest text-white"
                      style={{ background: milestone.color }}
                    >
                      {milestone.year}
                    </div>
                    <div
                      className="px-4 py-1.5 rounded-xl text-xs font-semibold font-display border"
                      style={{
                        borderColor: `${milestone.color}50`,
                        background: `${milestone.color}15`,
                        color: milestone.color,
                      }}
                    >
                      Team: {milestone.team}
                    </div>
                  </div>

                  {/* Milestone title */}
                  <div className="relative z-10 mb-4">
                    <h3
                      className={`text-2xl md:text-3xl font-black font-display leading-tight ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {milestone.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p
                    className={`text-base leading-relaxed relative z-10 mb-10 max-w-lg ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {milestone.description}
                  </p>

                  {/* Progress bar + navigation row */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                      <span className={`text-xs font-medium ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                        {current + 1} / {milestones.length}
                      </span>
                      <div className={`flex-1 h-1 rounded-full ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`}>
                        <motion.div
                          className="h-full rounded-full"
                          animate={{ width: `${((current + 1) / milestones.length) * 100}%` }}
                          transition={{ duration: 0.5, ease: 'easeOut' }}
                          style={{ background: milestone.color }}
                        />
                      </div>
                    </div>

                    {/* Navigation buttons inside card */}
                    <div className="flex items-center gap-3">
                      {current > 0 && (
                        <button
                          onClick={() => go(current - 1)}
                          className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold font-display border transition-all ${
                            isDark
                              ? 'border-slate-700 text-slate-300 hover:border-slate-500 bg-slate-800/50'
                              : 'border-slate-200 text-slate-600 hover:border-slate-400 bg-slate-50'
                          }`}
                        >
                          <ChevronLeft size={15} />
                          Prev
                        </button>
                      )}
                      <button
                        onClick={() => go(current + 1)}
                        className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold font-display text-white ml-auto"
                        style={{ background: milestone.color }}
                      >
                        {current === milestones.length - 1 ? 'Finish' : 'Next'}
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* External navigation */}
        <div className="flex items-center justify-between mt-5">
          <button
            onClick={() => showClosing ? (setShowClosing(false)) : go(current - 1)}
            disabled={current === 0 && !showClosing}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-2xl text-sm font-medium font-display border transition-all ${
              current === 0 && !showClosing
                ? 'opacity-30 cursor-not-allowed ' + (isDark ? 'border-slate-800 text-slate-600' : 'border-slate-200 text-slate-400')
                : isDark
                ? 'border-slate-700 text-slate-300 hover:border-violet-500/50 hover:text-violet-400'
                : 'border-slate-200 text-slate-600 hover:border-violet-400/50 hover:text-violet-600'
            }`}
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <div className="flex items-center gap-1.5">
            {milestones.map((_, i) => (
              <button
                key={i}
                onClick={() => navigateDot(i)}
                className="w-1.5 h-1.5 rounded-full transition-all"
                style={{
                  background: (!showClosing && current === i)
                    ? milestone.color
                    : isDark ? '#334155' : '#CBD5E1',
                  transform: (!showClosing && current === i) ? 'scale(1.4)' : 'scale(1)',
                }}
              />
            ))}
          </div>

          <button
            onClick={() => showClosing ? reset() : go(current + 1)}
            className="flex items-center gap-1.5 px-6 py-2.5 rounded-2xl text-sm font-semibold font-display text-white"
            style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)' }}
          >
            {showClosing ? 'Restart' : current === milestones.length - 1 ? 'Finish' : 'Next'}
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
