import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

interface Props {
  isDark: boolean;
  toggle: () => void;
}

export default function DarkModeToggle({ isDark, toggle }: Props) {
  return (
    <motion.button
      whileTap={{ scale: 0.92 }}
      whileHover={{ scale: 1.03 }}
      onClick={toggle}
      className={`fixed top-3.5 right-4 z-[60] md:right-6 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
        isDark
          ? 'bg-[#1E293B] border-white/10 text-slate-300 shadow-lg'
          : 'bg-white border-slate-200 text-slate-600 shadow-md'
      }`}
    >
      <motion.div
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.4, type: 'spring' }}
      >
        {isDark ? <Moon size={12} /> : <Sun size={12} />}
      </motion.div>
      {isDark ? 'Dark' : 'Light'}
    </motion.button>
  );
}
