import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, BarChart2, Smartphone, Zap, Sparkles, Globe, Monitor, Package } from 'lucide-react';
import type { Module } from '../../types';

interface Props {
  isDark: boolean;
  onChange: (m: Module) => void;
}

const stats = [
  { label: 'Projects', value: 100, suffix: '+', icon: Sparkles },
  { label: 'Web Apps', value: 10, suffix: '+', icon: Globe },
  { label: 'Websites', value: 50, suffix: '+', icon: Monitor },
  { label: 'Mobile Apps', value: 2, suffix: '', icon: Smartphone },
  { label: 'Digital Products', value: 57, suffix: '', icon: Package },
];

const floatingChips = [
  { icon: Code, label: 'Code', top: '8%', left: '6%', delay: 0 },
  { icon: BarChart2, label: 'Analytics', top: '20%', right: '4%', delay: 0.3 },
  { icon: Smartphone, label: 'Mobile', bottom: '28%', left: '2%', delay: 0.6 },
  { icon: Zap, label: 'Fast', bottom: '16%', right: '6%', delay: 0.9 },
];

const sparklineHeights = [
  [40, 65, 45, 80, 60],
  [55, 70, 50, 90, 75],
  [30, 50, 80, 60, 95],
  [65, 45, 70, 55, 85],
  [50, 75, 40, 65, 90],
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

function LaptopMockup({ isDark }: { isDark: boolean }) {
  return (
    <div className="relative w-full max-w-[480px] mx-auto">
      {/* Glow behind laptop */}
      <div
        className="absolute inset-0 rounded-3xl blur-3xl opacity-30 pointer-events-none"
        style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)' }}
      />

      {/* Laptop outer shell */}
      <div
        className="relative rounded-2xl p-2 shadow-2xl"
        style={{
          background: isDark
            ? 'linear-gradient(145deg, #1E293B, #0F172A)'
            : 'linear-gradient(145deg, #e2e8f0, #cbd5e1)',
          boxShadow: '0 25px 60px rgba(108,60,255,0.25), 0 8px 24px rgba(0,0,0,0.2)',
        }}
      >
        {/* Screen bezel */}
        <div
          className="rounded-xl overflow-hidden"
          style={{
            background: '#0F172A',
            boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.5)',
          }}
        >
          {/* Fake browser bar */}
          <div className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 border-b border-slate-700/50">
            <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
            <div className="flex-1 mx-3 h-4 rounded bg-slate-700/60 flex items-center px-2">
              <span className="text-[9px] text-slate-400">themadrasmarketeer.com</span>
            </div>
          </div>

          {/* Dashboard content */}
          <div className="p-3 bg-slate-900 min-h-[220px]">
            {/* Top row: KPI cards */}
            <div className="grid grid-cols-3 gap-2 mb-3">
              {[
                { label: 'Revenue', val: '₹2.4L', color: '#6C3CFF' },
                { label: 'Clients', val: '38', color: '#A855F7' },
                { label: 'Projects', val: '12', color: '#EC4899' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg p-2"
                  style={{ background: `${kpi.color}18`, border: `1px solid ${kpi.color}30` }}
                >
                  <div className="text-[8px] text-slate-400 mb-0.5">{kpi.label}</div>
                  <div className="text-sm font-bold text-white">{kpi.val}</div>
                </div>
              ))}
            </div>

            {/* Chart area */}
            <div
              className="rounded-lg p-2.5 mb-3"
              style={{ background: 'rgba(108,60,255,0.08)', border: '1px solid rgba(108,60,255,0.2)' }}
            >
              <div className="text-[8px] text-slate-400 mb-2">Growth Overview</div>
              <div className="flex items-end gap-1 h-12">
                {[35, 55, 40, 70, 60, 85, 75, 90, 65, 95, 80, 100].map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `linear-gradient(180deg, #A855F7, #6C3CFF)`, opacity: 0.7 + i * 0.025 }} />
                ))}
              </div>
            </div>

            {/* Bottom row */}
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg p-2" style={{ background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)' }}>
                <div className="text-[8px] text-slate-400 mb-1">Active Projects</div>
                <div className="flex gap-1">
                  {[60, 80, 45, 90, 70].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm" style={{ height: `${h * 0.3}px`, background: 'linear-gradient(180deg, #EC4899, #A855F7)' }} />
                  ))}
                </div>
              </div>
              <div className="rounded-lg p-2" style={{ background: 'rgba(236,72,153,0.08)', border: '1px solid rgba(236,72,153,0.2)' }}>
                <div className="text-[8px] text-slate-400 mb-1">Completion</div>
                <div className="flex items-center gap-1.5">
                  <div className="flex-1 h-1.5 rounded-full bg-slate-700">
                    <div className="h-full w-4/5 rounded-full" style={{ background: 'linear-gradient(90deg, #6C3CFF, #EC4899)' }} />
                  </div>
                  <span className="text-[9px] text-white font-bold">80%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Laptop base */}
        <div className="mt-1.5 mx-4 h-2 rounded-b-xl" style={{ background: isDark ? '#1E293B' : '#cbd5e1' }} />
      </div>

      {/* Floating icon chips */}
      {floatingChips.map(({ icon: Icon, label, top, left, right, bottom, delay }, i) => (
        <motion.div
          key={i}
          className="absolute glass-card-sm rounded-xl px-2.5 py-1.5 flex items-center gap-1.5 shadow-lg"
          style={{ top, left, right, bottom }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 + delay, type: 'spring', stiffness: 200 }}
        >
          <div
            className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7)' }}
          >
            <Icon size={11} className="text-white" />
          </div>
          <span className={`text-[10px] font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}

export default function HomeModule({ isDark, onChange }: Props) {
  return (
    <div
      className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ background: isDark ? '#0F172A' : '#F8FAFC' }}
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="blob blob-anim absolute"
          style={{
            width: 600,
            height: 600,
            background: 'linear-gradient(135deg, #6C3CFF, #A855F7)',
            top: '-15%',
            left: '-10%',
            opacity: 0.12,
          }}
        />
        <div
          className="blob blob-anim absolute"
          style={{
            width: 500,
            height: 500,
            background: 'linear-gradient(135deg, #A855F7, #EC4899)',
            bottom: '-10%',
            right: '-8%',
            opacity: 0.1,
            animationDelay: '3s',
          }}
        />
        <div
          className="blob blob-anim absolute"
          style={{
            width: 300,
            height: 300,
            background: 'linear-gradient(135deg, #EC4899, #6C3CFF)',
            top: '40%',
            left: '50%',
            opacity: 0.08,
            animationDelay: '6s',
          }}
        />
      </div>

      {/* Hero section */}
      <div className="flex-1 flex items-center px-4 sm:px-8 lg:px-16 py-16 relative z-10">
        <div className="w-full max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">

            {/* LEFT: Hero content (55%) */}
            <div className="flex-1 lg:max-w-[55%] w-full">

              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium"
                style={{
                  background: 'linear-gradient(135deg, rgba(108,60,255,0.12), rgba(168,85,247,0.12))',
                  border: '1px solid rgba(108,60,255,0.3)',
                  color: '#A855F7',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: '#6C3CFF', boxShadow: '0 0 8px #6C3CFF' }}
                />
                Business Systems Engine
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                  style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7)', color: 'white' }}
                >
                  Active
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display font-black text-5xl md:text-7xl leading-[1.05] mb-6"
              >
                <span className={isDark ? 'text-slate-100' : 'text-slate-900'}>Welcome to</span>
                <br />
                <span className={isDark ? 'text-slate-100' : 'text-slate-900'}>
                  The<span className="gradient-text">Madras</span>
                </span>
                <br />
                <span className="gradient-text">Marketeer</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="text-slate-500 dark:text-slate-400 text-lg md:text-xl mb-10 max-w-lg leading-relaxed"
              >
                We Don't Just Build Software. We Build Systems That Grow Businesses.
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(108,60,255,0.5)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onChange('services')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl text-white font-semibold text-base transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #6C3CFF, #A855F7)',
                    boxShadow: '0 8px 24px rgba(108,60,255,0.35)',
                  }}
                >
                  Explore Modules
                  <ArrowRight size={18} />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.04, background: isDark ? 'rgba(108,60,255,0.08)' : 'rgba(108,60,255,0.05)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onChange('portfolio')}
                  className={`inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-base transition-all ${
                    isDark ? 'text-violet-300 border-violet-800' : 'text-violet-700 border-violet-200'
                  } border-2`}
                >
                  View Portfolio
                </motion.button>
              </motion.div>
            </div>

            {/* RIGHT: Laptop mockup (45%) */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="float-anim lg:max-w-[45%] w-full relative"
            >
              <LaptopMockup isDark={isDark} />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="px-4 sm:px-8 lg:px-16 pb-16 relative z-10"
      >
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
            {stats.map(({ label, value, suffix, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + i * 0.1, duration: 0.5 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="glass-card rounded-2xl p-4 flex flex-col items-center text-center cursor-default group transition-all"
              >
                {/* Gradient icon container */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform"
                  style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7)' }}
                >
                  <Icon size={18} className="text-white" />
                </div>

                {/* Animated counter */}
                <div className={`text-2xl font-black font-display mb-0.5 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  <AnimatedCounter target={value} suffix={suffix} />
                </div>

                {/* Label */}
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-3 font-medium">{label}</div>

                {/* Sparkline */}
                <div className="flex items-end gap-0.5 h-6 w-full justify-center">
                  {sparklineHeights[i].map((h, j) => (
                    <div
                      key={j}
                      className="flex-1 max-w-[8px] rounded-sm"
                      style={{
                        height: `${h}%`,
                        background: `linear-gradient(180deg, #A855F7, #6C3CFF)`,
                        opacity: 0.5 + j * 0.1,
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
