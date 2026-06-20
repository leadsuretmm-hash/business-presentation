import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Smartphone, Zap, CheckCircle } from 'lucide-react';

interface Props { isDark: boolean; }

type Tab = 'webapp' | 'mobile' | 'pwa';

const tabs = [
  {
    id: 'webapp' as Tab,
    label: 'Web App',
    icon: Globe,
    color: '#6C3CFF',
    gradient: 'linear-gradient(135deg, #6C3CFF, #7C3AED)',
    headline: 'Accessible. Scalable. Universal.',
    desc: 'Works across all devices and browsers without installation. Perfect for SaaS platforms, dashboards, and B2B tools.',
    features: [
      'Universal browser access',
      'No installation needed',
      'Real-time data sync',
      'SEO optimized',
      'Easy sharing via URL',
      'Scalable infrastructure',
    ],
    tag: 'Best for SaaS & Business Tools',
    deviceType: 'browser' as const,
  },
  {
    id: 'mobile' as Tab,
    label: 'Mobile App',
    icon: Smartphone,
    color: '#A855F7',
    gradient: 'linear-gradient(135deg, #A855F7, #EC4899)',
    headline: 'Native Performance. Deep Integration.',
    desc: 'High-performance apps with full device access. Camera, GPS, biometrics, and push notifications for the best native experience.',
    features: [
      'Camera & GPS access',
      'Push notifications',
      'Offline functionality',
      'App Store presence',
      'Native UI components',
      'Device hardware access',
    ],
    tag: 'Best for Consumer Apps',
    deviceType: 'phone' as const,
  },
  {
    id: 'pwa' as Tab,
    label: 'PWA',
    icon: Zap,
    color: '#F59E0B',
    gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    headline: 'App-like. Zero Friction.',
    desc: 'The perfect blend of web and mobile. Install from browser, work offline, get push notifications — no App Store needed.',
    features: [
      'Install from browser',
      'Works offline',
      'Push notifications',
      'Automatic updates',
      'Low data usage',
      'Cross-platform',
    ],
    tag: 'Best for Reach & Accessibility',
    deviceType: 'split' as const,
  },
];

/* --- CSS Device Mockups --- */

function BrowserMockup({ color, isDark }: { color: string; isDark: boolean }) {
  return (
    <div
      className={`rounded-2xl overflow-hidden w-full max-w-xs mx-auto ${
        isDark ? 'border border-white/10' : 'border border-slate-200'
      }`}
      style={{ boxShadow: `0 20px 60px ${color}30` }}
    >
      {/* Browser chrome */}
      <div
        className="px-4 py-3 flex items-center gap-2"
        style={{ background: isDark ? '#1E293B' : '#F1F5F9' }}
      >
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
        </div>
        <div
          className={`flex-1 h-5 rounded-full px-2 flex items-center text-[9px] ${
            isDark ? 'bg-slate-700 text-slate-400' : 'bg-white text-slate-400'
          }`}
        >
          app.example.com
        </div>
      </div>
      {/* Browser content */}
      <div
        className="p-4 space-y-3"
        style={{ background: isDark ? '#0F172A' : '#F8FAFC' }}
      >
        <div className="h-3 rounded-full w-3/4" style={{ background: `${color}60` }} />
        <div className="h-2 rounded-full w-full" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }} />
        <div className="h-2 rounded-full w-5/6" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }} />
        <div className="grid grid-cols-3 gap-2 mt-2">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-12 rounded-xl"
              style={{ background: n === 1 ? `${color}30` : isDark ? '#1E293B' : '#E2E8F0' }}
            />
          ))}
        </div>
        <div className="h-2 rounded-full w-2/3" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }} />
        <div className="h-8 rounded-xl w-1/2" style={{ background: color, opacity: 0.85 }} />
      </div>
    </div>
  );
}

function PhoneMockup({ color, isDark }: { color: string; isDark: boolean }) {
  return (
    <div
      className="w-36 mx-auto rounded-[2rem] overflow-hidden"
      style={{
        border: `6px solid ${isDark ? '#1E293B' : '#CBD5E1'}`,
        boxShadow: `0 20px 60px ${color}30, 0 0 0 1px ${color}20`,
      }}
    >
      {/* Status bar */}
      <div
        className="h-5 flex items-center justify-between px-3"
        style={{ background: isDark ? '#1E293B' : '#F1F5F9' }}
      >
        <div className="w-8 h-1.5 rounded-full" style={{ background: isDark ? '#475569' : '#CBD5E1' }} />
        <div className="w-3 h-3 rounded-full" style={{ background: color, opacity: 0.8 }} />
      </div>
      {/* Phone content */}
      <div
        className="p-3 space-y-2.5"
        style={{ background: isDark ? '#0F172A' : '#F8FAFC', minHeight: 180 }}
      >
        <div className="h-2.5 rounded-full w-2/3" style={{ background: `${color}70` }} />
        <div className="h-1.5 rounded-full w-full" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }} />
        <div className="h-1.5 rounded-full w-4/5" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }} />
        <div
          className="h-20 rounded-2xl mt-1"
          style={{ background: `linear-gradient(135deg, ${color}40, ${color}10)`, border: `1px solid ${color}30` }}
        />
        <div className="h-6 rounded-xl" style={{ background: color, opacity: 0.85 }} />
      </div>
      {/* Home indicator */}
      <div
        className="h-5 flex items-center justify-center"
        style={{ background: isDark ? '#1E293B' : '#F1F5F9' }}
      >
        <div className="w-10 h-1 rounded-full" style={{ background: isDark ? '#475569' : '#CBD5E1' }} />
      </div>
    </div>
  );
}

function SplitMockup({ color, isDark }: { color: string; isDark: boolean }) {
  return (
    <div className="flex items-center justify-center gap-4 w-full max-w-xs mx-auto">
      {/* Mini browser */}
      <div
        className="flex-1 rounded-xl overflow-hidden"
        style={{
          border: `3px solid ${isDark ? '#1E293B' : '#CBD5E1'}`,
          boxShadow: `0 12px 30px ${color}25`,
        }}
      >
        <div className="flex gap-1 px-2 py-1.5" style={{ background: isDark ? '#1E293B' : '#F1F5F9' }}>
          <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
        </div>
        <div className="p-2 space-y-1.5" style={{ background: isDark ? '#0F172A' : '#F8FAFC' }}>
          <div className="h-1.5 rounded-full w-3/4" style={{ background: `${color}60` }} />
          <div className="h-1 rounded-full w-full" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }} />
          <div className="h-6 rounded-lg" style={{ background: `${color}30` }} />
          <div className="h-4 rounded-lg" style={{ background: color, opacity: 0.8 }} />
        </div>
      </div>

      {/* Plus sign */}
      <div
        className="text-xl font-black shrink-0"
        style={{ color: `${color}80` }}
      >
        +
      </div>

      {/* Mini phone */}
      <div
        className="w-16 rounded-[1.25rem] overflow-hidden shrink-0"
        style={{
          border: `3px solid ${isDark ? '#1E293B' : '#CBD5E1'}`,
          boxShadow: `0 12px 30px ${color}25`,
        }}
      >
        <div className="h-3 flex items-center justify-center" style={{ background: isDark ? '#1E293B' : '#F1F5F9' }}>
          <div className="w-4 h-0.5 rounded-full" style={{ background: isDark ? '#475569' : '#CBD5E1' }} />
        </div>
        <div className="p-1.5 space-y-1" style={{ background: isDark ? '#0F172A' : '#F8FAFC', minHeight: 80 }}>
          <div className="h-1.5 rounded-full w-3/4" style={{ background: `${color}70` }} />
          <div className="h-1 rounded-full" style={{ background: isDark ? '#1E293B' : '#E2E8F0' }} />
          <div className="h-8 rounded-xl" style={{ background: `${color}30` }} />
          <div className="h-3 rounded-lg" style={{ background: color, opacity: 0.8 }} />
        </div>
        <div className="h-3 flex items-center justify-center" style={{ background: isDark ? '#1E293B' : '#F1F5F9' }}>
          <div className="w-4 h-0.5 rounded-full" style={{ background: isDark ? '#475569' : '#CBD5E1' }} />
        </div>
      </div>
    </div>
  );
}

export default function ComparisonModule({ isDark }: Props) {
  const [active, setActive] = useState<Tab>('webapp');
  const activeTab = tabs.find((t) => t.id === active)!;
  const activeIndex = tabs.findIndex((t) => t.id === active);

  return (
    <div className={`min-h-screen px-4 py-20 ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase font-display">Technology</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-black font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Platform{' '}
            <span className="gradient-text">Comparison</span>
          </h2>
        </motion.div>

        {/* Toggle Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-center mb-10"
        >
          <div
            className={`relative flex gap-1 p-1.5 rounded-2xl ${
              isDark ? 'bg-[#1E293B]' : 'bg-slate-100'
            }`}
          >
            {/* Sliding active pill */}
            <motion.div
              className="absolute top-1.5 bottom-1.5 rounded-xl"
              animate={{
                left: `calc(${activeIndex} * (100% / 3) + 6px)`,
                width: `calc(100% / 3 - 12px)`,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{
                background: activeTab.gradient,
                boxShadow: `0 4px 20px ${activeTab.color}50`,
              }}
            />

            {tabs.map((tab) => {
              const isActive = active === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActive(tab.id)}
                  className="relative z-10 flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold font-display transition-colors duration-200 min-w-[100px]"
                  style={{
                    color: isActive ? '#fff' : isDark ? '#64748B' : '#94A3B8',
                  }}
                >
                  <tab.icon size={15} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Two-panel layout */}
            <div
              className={`rounded-3xl overflow-hidden mb-6 ${
                isDark
                  ? 'bg-[#1E293B]/80 border border-white/10 backdrop-blur-xl'
                  : 'bg-white/80 border border-white/60 backdrop-blur-xl'
              }`}
              style={{ boxShadow: isDark ? `0 25px 60px ${activeTab.color}18` : `0 25px 60px ${activeTab.color}12` }}
            >
              <div className="grid md:grid-cols-2">

                {/* Left: Content */}
                <div className="p-8 md:p-10 flex flex-col justify-center relative overflow-hidden">
                  {/* Background glow */}
                  <div
                    className="absolute -top-16 -left-16 w-48 h-48 rounded-full opacity-15 pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${activeTab.color}, transparent 70%)` }}
                  />

                  {/* Left border accent */}
                  <div
                    className="absolute top-0 left-0 w-1 h-full"
                    style={{ background: activeTab.gradient }}
                  />

                  {/* Tag pill */}
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold font-display self-start mb-5 relative z-10"
                    style={{ background: `${activeTab.color}20`, color: activeTab.color, border: `1px solid ${activeTab.color}40` }}
                  >
                    <activeTab.icon size={12} />
                    {activeTab.tag}
                  </div>

                  {/* Headline */}
                  <h3
                    className={`text-2xl md:text-3xl font-black font-display leading-tight mb-4 relative z-10 ${
                      isDark ? 'text-white' : 'text-slate-900'
                    }`}
                  >
                    {activeTab.headline}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-sm leading-relaxed mb-7 relative z-10 ${
                      isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}
                  >
                    {activeTab.desc}
                  </p>

                  {/* Feature checkmarks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 relative z-10">
                    {activeTab.features.map((f, i) => (
                      <motion.div
                        key={f}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.055, duration: 0.35 }}
                        className="flex items-center gap-2.5"
                      >
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: `${activeTab.color}20` }}
                        >
                          <CheckCircle size={12} style={{ color: activeTab.color }} />
                        </div>
                        <span
                          className={`text-xs font-medium ${
                            isDark ? 'text-slate-300' : 'text-slate-700'
                          }`}
                        >
                          {f}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Right: Device Mockup */}
                <div
                  className="p-8 md:p-10 flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: isDark
                      ? `radial-gradient(ellipse at center, ${activeTab.color}12, transparent 70%)`
                      : `radial-gradient(ellipse at center, ${activeTab.color}08, transparent 70%)`,
                  }}
                >
                  {/* Decorative grid dots */}
                  <div
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      backgroundImage: `radial-gradient(circle, ${activeTab.color}40 1px, transparent 1px)`,
                      backgroundSize: '24px 24px',
                    }}
                  />

                  <div className="relative z-10 w-full">
                    {activeTab.deviceType === 'browser' && (
                      <BrowserMockup color={activeTab.color} isDark={isDark} />
                    )}
                    {activeTab.deviceType === 'phone' && (
                      <PhoneMockup color={activeTab.color} isDark={isDark} />
                    )}
                    {activeTab.deviceType === 'split' && (
                      <SplitMockup color={activeTab.color} isDark={isDark} />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 3 mini-cards */}
            <div className="grid grid-cols-3 gap-4">
              {tabs.map((tab) => {
                const isActive = active === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActive(tab.id)}
                    whileHover={{ y: -4, scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`p-4 rounded-2xl text-center relative overflow-hidden transition-all duration-300 ${
                      isActive
                        ? isDark
                          ? 'border border-white/20 backdrop-blur-xl'
                          : 'border border-white/60 backdrop-blur-xl shadow-lg'
                        : isDark
                        ? 'border border-white/5 bg-[#1E293B]/60 backdrop-blur-xl'
                        : 'border border-white/60 bg-white/60 backdrop-blur-xl'
                    }`}
                    style={
                      isActive
                        ? {
                            background: isDark ? `${tab.color}15` : `${tab.color}08`,
                            borderColor: `${tab.color}40`,
                            boxShadow: `0 8px 30px ${tab.color}20`,
                          }
                        : {}
                    }
                  >
                    {/* Active indicator gradient line at top */}
                    {isActive && (
                      <div
                        className="absolute top-0 left-0 right-0 h-0.5"
                        style={{ background: tab.gradient }}
                      />
                    )}

                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center mx-auto mb-3"
                      style={{
                        background: isActive ? tab.gradient : isDark ? '#0F172A' : '#F1F5F9',
                      }}
                    >
                      <tab.icon
                        size={16}
                        style={{ color: isActive ? '#fff' : isDark ? '#64748B' : '#94A3B8' }}
                      />
                    </div>

                    <p
                      className={`text-xs font-bold font-display ${
                        isActive
                          ? ''
                          : isDark
                          ? 'text-slate-400'
                          : 'text-slate-500'
                      }`}
                      style={isActive ? { color: tab.color } : {}}
                    >
                      {tab.label}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
