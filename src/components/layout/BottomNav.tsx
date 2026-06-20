import { motion } from 'framer-motion';
import { Home, Briefcase, Grid2x2 as Grid, Phone, Info } from 'lucide-react';
import type { Module } from '../../types';

interface BottomNavProps {
  active: Module;
  onChange: (m: Module) => void;
  isDark: boolean;
}

const navItems = [
  { id: 'home' as Module, label: 'Home', icon: Home },
  { id: 'services' as Module, label: 'Services', icon: Briefcase },
  { id: 'portfolio' as Module, label: 'Portfolio', icon: Grid },
  { id: 'about' as Module, label: 'About', icon: Info },
  { id: 'contact' as Module, label: 'Contact', icon: Phone },
];

export default function BottomNav({ active, onChange, isDark }: BottomNavProps) {
  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 200 }}
      className={`fixed bottom-0 left-0 right-0 z-50 md:hidden backdrop-blur-xl ${
        isDark ? 'bg-[#1E293B]/95 border-t border-white/5' : 'bg-white/95 border-t border-slate-100'
      }`}
      style={{ boxShadow: '0 -4px 24px rgba(108,60,255,0.06)' }}
    >
      <div className="flex items-center justify-around px-2 py-2 safe-area-bottom">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 relative rounded-xl"
            >
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-bg"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'linear-gradient(135deg, rgba(108,60,255,0.12), rgba(168,85,247,0.12))' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <motion.div
                animate={{ scale: isActive ? 1.1 : 1, y: isActive ? -1 : 0 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <Icon
                  size={18}
                  className="relative z-10"
                  style={{ color: isActive ? '#6C3CFF' : isDark ? '#64748B' : '#94A3B8' }}
                />
              </motion.div>
              <span
                className="text-[10px] font-semibold relative z-10"
                style={{ color: isActive ? '#6C3CFF' : isDark ? '#64748B' : '#94A3B8' }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
