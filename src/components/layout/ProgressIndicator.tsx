import { motion } from 'framer-motion';
import type { Module } from '../../types';

const modules: Module[] = ['home', 'about', 'vision', 'journey', 'services', 'comparison', 'portfolio', 'usp', 'whatigive', 'whatineed', 'contact'];

interface Props {
  active: Module;
  isDark: boolean;
}

export default function ProgressIndicator({ active, isDark }: Props) {
  const current = modules.indexOf(active) + 1;
  const total = modules.length;
  const pct = Math.round((current / total) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2 }}
      className={`fixed top-3.5 left-1/2 -translate-x-1/2 z-[60] md:left-auto md:translate-x-0 md:right-28 flex items-center gap-2.5 px-3 py-1.5 rounded-full text-xs font-medium border ${
        isDark
          ? 'bg-[#1E293B]/90 border-white/8 text-slate-400'
          : 'bg-white/90 border-slate-200 text-slate-500'
      } backdrop-blur-sm shadow-sm`}
    >
      <div
        className="w-20 h-1.5 rounded-full overflow-hidden"
        style={{ background: isDark ? '#334155' : '#E2E8F0' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #6C3CFF, #EC4899)' }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 80 }}
        />
      </div>
      <span className="font-semibold">{pct}%</span>
    </motion.div>
  );
}
