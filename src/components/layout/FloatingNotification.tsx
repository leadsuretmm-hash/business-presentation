import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, RefreshCw, UserCheck, TrendingUp } from 'lucide-react';

const notifications = [
  { id: 1, text: 'New Project Delivered', sub: 'E-commerce Platform', icon: Rocket, color: '#6C3CFF' },
  { id: 2, text: 'System Updated', sub: 'Business OS v2.0', icon: RefreshCw, color: '#A855F7' },
  { id: 3, text: 'New Client Onboarded', sub: 'Retail Chain Partner', icon: UserCheck, color: '#10B981' },
  { id: 4, text: 'Milestone Reached', sub: '100+ Projects Delivered', icon: TrendingUp, color: '#F59E0B' },
];

export default function FloatingNotification({ isDark }: { isDark: boolean }) {
  const [current, setCurrent] = useState<(typeof notifications)[0] | null>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const show = () => {
      const notif = notifications[index % notifications.length];
      setCurrent(notif);
      setIndex(i => i + 1);
      setTimeout(() => setCurrent(null), 3800);
    };
    const t = setTimeout(show, 3000);
    const interval = setInterval(show, 12000);
    return () => { clearTimeout(t); clearInterval(interval); };
  }, []);

  return (
    <div className="fixed top-14 right-4 z-[100] md:top-4">
      <AnimatePresence>
        {current && (
          <motion.div
            key={current.id}
            initial={{ x: 120, opacity: 0, scale: 0.9 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 120, opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className={`flex items-center gap-3 px-4 py-3 rounded-2xl min-w-[220px] max-w-[280px] ${
              isDark ? 'bg-[#1E293B] border border-white/8' : 'bg-white border border-slate-100'
            }`}
            style={{ boxShadow: '0 8px 32px rgba(108,60,255,0.15), 0 2px 8px rgba(0,0,0,0.06)' }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: `${current.color}20` }}
            >
              <current.icon size={16} style={{ color: current.color }} />
            </div>
            <div>
              <p className={`text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                {current.text}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">{current.sub}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
