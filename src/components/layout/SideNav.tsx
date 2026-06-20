import { motion } from 'framer-motion';
import { Home, Briefcase, Grid2x2 as Grid, Phone, Info, Target, MapPin, Layers, Award, Gift, Users } from 'lucide-react';
import type { Module } from '../../types';

interface SideNavProps {
  active: Module;
  onChange: (m: Module) => void;
  isDark: boolean;
}

const navItems = [
  { id: 'home' as Module, label: 'Home', icon: Home },
  { id: 'about' as Module, label: 'About', icon: Info },
  { id: 'vision' as Module, label: 'Vision', icon: Target },
  { id: 'journey' as Module, label: 'Journey', icon: MapPin },
  { id: 'services' as Module, label: 'Services', icon: Briefcase },
  { id: 'comparison' as Module, label: 'Compare', icon: Layers },
  { id: 'portfolio' as Module, label: 'Portfolio', icon: Grid },
  { id: 'usp' as Module, label: 'Our Edge', icon: Award },
  { id: 'whatigive' as Module, label: 'What We Give', icon: Gift },
  { id: 'whatineed' as Module, label: 'Collaborate', icon: Users },
  { id: 'contact' as Module, label: 'Contact', icon: Phone },
];

export default function SideNav({ active, onChange, isDark }: SideNavProps) {
  return (
    <motion.nav
      initial={{ x: -240, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
      className={`hidden md:flex fixed left-0 top-0 bottom-0 z-50 flex-col py-5 px-3 w-[220px] ${
        isDark
          ? 'bg-[#1E293B]/95 border-r border-white/5'
          : 'bg-white/95 border-r border-slate-100/80'
      } backdrop-blur-xl`}
      style={{ boxShadow: isDark ? '4px 0 24px rgba(0,0,0,0.2)' : '4px 0 24px rgba(108,60,255,0.04)' }}
    >
      <div className="flex items-center gap-3 px-2 mb-8">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-black text-sm flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #6C3CFF, #EC4899)' }}
        >
          T
        </div>
        <div>
          <p className={`text-sm font-black font-display leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>TheMadras</p>
          <p className="text-xs font-semibold" style={{ color: '#A855F7' }}>Marketeer</p>
        </div>
      </div>

      <div className="flex-1 space-y-0.5 overflow-y-auto scrollbar-hide">
        {navItems.map(({ id, label, icon: Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              onClick={() => onChange(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative ${
                isActive
                  ? 'text-white shadow-lg'
                  : isDark
                    ? 'text-slate-400 hover:text-white hover:bg-white/5'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-violet-50'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <Icon size={16} className="relative z-10 flex-shrink-0" />
              <span className="relative z-10">{label}</span>
            </button>
          );
        })}
      </div>

      <div className={`pt-3 border-t ${isDark ? 'border-white/5' : 'border-slate-100'}`}>
        <div className="px-3 py-2.5 rounded-xl" style={{ background: 'linear-gradient(135deg, rgba(108,60,255,0.08), rgba(236,72,153,0.08))' }}>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <p className={`text-xs font-semibold ${isDark ? 'text-white' : 'text-slate-700'}`}>Business OS v2.0</p>
          </div>
          <p className="text-xs text-slate-400 mt-0.5 ml-4">All systems active</p>
        </div>
      </div>
    </motion.nav>
  );
}
