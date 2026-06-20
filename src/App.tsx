import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, Sun, Moon } from 'lucide-react';
import BootScreen from './components/boot/BootScreen';
import BottomNav from './components/layout/BottomNav';
import SideNav from './components/layout/SideNav';
import FloatingActionButton from './components/layout/FloatingActionButton';
import FloatingNotification from './components/layout/FloatingNotification';
import DarkModeToggle from './components/layout/DarkModeToggle';
import ProgressIndicator from './components/layout/ProgressIndicator';
import HomeModule from './components/modules/HomeModule';
import AboutModule from './components/modules/AboutModule';
import VisionModule from './components/modules/VisionModule';
import JourneyModule from './components/modules/JourneyModule';
import ServicesModule from './components/modules/ServicesModule';
import ComparisonModule from './components/modules/ComparisonModule';
import PortfolioModule from './components/modules/PortfolioModule';
import USPModule from './components/modules/USPModule';
import WhatIGiveModule from './components/modules/WhatIGiveModule';
import WhatINeedModule from './components/modules/WhatINeedModule';
import ContactModule from './components/modules/ContactModule';
import AdminPanel from './components/admin/AdminPanel';
import { useDarkMode } from './hooks/useDarkMode';
import type { Module } from './types';

const moduleLabels: Record<Module, string> = {
  home: 'Home', about: 'About Us', vision: 'Vision & Mission',
  journey: 'Our Journey', services: 'Services', comparison: 'Platform Compare',
  portfolio: 'Portfolio', usp: 'Our Edge', whatigive: 'What We Give',
  whatineed: 'Collaborate', contact: 'Contact',
};

const allModules: Module[] = ['home','about','vision','journey','services','comparison','portfolio','usp','whatigive','whatineed','contact'];

function MainApp() {
  const { isDark, toggle } = useDarkMode();
  const [booted, setBooted] = useState(false);
  const [active, setActive] = useState<Module>('home');

  const handleModuleChange = (m: Module) => {
    setActive(m);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!booted) return <BootScreen onComplete={() => setBooted(true)} />;

  const pct = Math.round(((allModules.indexOf(active) + 1) / allModules.length) * 100);

  const moduleComponents: Record<Module, React.ReactNode> = {
    home: <HomeModule isDark={isDark} onChange={handleModuleChange} />,
    about: <AboutModule isDark={isDark} />,
    vision: <VisionModule isDark={isDark} />,
    journey: <JourneyModule isDark={isDark} />,
    services: <ServicesModule isDark={isDark} />,
    comparison: <ComparisonModule isDark={isDark} />,
    portfolio: <PortfolioModule isDark={isDark} />,
    usp: <USPModule isDark={isDark} />,
    whatigive: <WhatIGiveModule isDark={isDark} />,
    whatineed: <WhatINeedModule isDark={isDark} onChange={handleModuleChange} />,
    contact: <ContactModule isDark={isDark} onChange={handleModuleChange} />,
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      <SideNav active={active} onChange={handleModuleChange} isDark={isDark} />

      {/* Desktop Top Bar */}
      <div className={`hidden md:flex fixed top-0 left-[220px] right-0 z-40 h-14 items-center justify-between px-6 border-b ${isDark ? 'bg-[#0F172A]/95 border-white/5' : 'bg-[#F8FAFC]/95 border-slate-100'} backdrop-blur-xl`}>
        <h2 className={`font-display font-bold text-base ${isDark ? 'text-white' : 'text-slate-900'}`}>
          {moduleLabels[active]}
        </h2>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs ${isDark ? 'bg-white/5 text-slate-500' : 'bg-slate-100 text-slate-400'}`}>
            <Search size={13} />
            <span>Search modules...</span>
          </div>
          <button
            onClick={toggle}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${isDark ? 'bg-[#1E293B] border-white/10 text-slate-300' : 'bg-white border-slate-200 text-slate-600 shadow-sm'}`}
          >
            {isDark ? <Moon size={12} /> : <Sun size={12} />}
            {isDark ? 'Dark' : 'Light'}
          </button>
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium border ${isDark ? 'bg-[#1E293B]/90 border-white/8 text-slate-400' : 'bg-white/90 border-slate-200 text-slate-500 shadow-sm'}`}>
            <div className="w-16 h-1.5 rounded-full overflow-hidden" style={{ background: isDark ? '#334155' : '#E2E8F0' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'linear-gradient(90deg, #6C3CFF, #EC4899)' }}
                animate={{ width: `${pct}%` }}
                transition={{ type: 'spring', stiffness: 80 }}
              />
            </div>
            <span className="font-semibold">{pct}%</span>
          </div>
        </div>
      </div>

      {/* Mobile fixed controls */}
      <DarkModeToggle isDark={isDark} toggle={toggle} />
      <ProgressIndicator active={active} isDark={isDark} />

      <FloatingNotification isDark={isDark} />
      <FloatingActionButton onChange={handleModuleChange} />

      <div className="md:pl-[220px] md:pt-14 pb-20 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
          >
            {moduleComponents[active]}
          </motion.div>
        </AnimatePresence>
      </div>

      <BottomNav active={active} onChange={handleModuleChange} isDark={isDark} />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/*" element={<MainApp />} />
      </Routes>
    </BrowserRouter>
  );
}
