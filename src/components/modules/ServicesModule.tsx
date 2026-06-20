import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Smartphone, Settings, ShoppingCart, Cpu, Package, Bot, X, ArrowRight } from 'lucide-react';

interface Props { isDark: boolean; }

const services = [
  {
    icon: Globe,
    title: 'Custom Web Applications',
    gradient: 'linear-gradient(135deg, #6C3CFF, #7C3AED)',
    gradientFrom: '#6C3CFF',
    gradientTo: '#7C3AED',
    short: 'Scalable, powerful web apps tailored for your business logic.',
    detail: 'We build enterprise-grade web applications with modern frameworks, real-time capabilities, and seamless UX. From CRMs to SaaS platforms, we engineer solutions that scale with your business.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    gradient: 'linear-gradient(135deg, #7C3AED, #A855F7)',
    gradientFrom: '#7C3AED',
    gradientTo: '#A855F7',
    short: 'Native & cross-platform apps with exceptional performance.',
    detail: 'iOS and Android applications built with React Native. Device integrations, push notifications, offline-first architecture, and App Store deployment handled end-to-end.',
  },
  {
    icon: Settings,
    title: 'Business Software Solutions',
    gradient: 'linear-gradient(135deg, #10B981, #3B82F6)',
    gradientFrom: '#10B981',
    gradientTo: '#3B82F6',
    short: 'Custom ERP, CRM & automation tools for your operations.',
    detail: 'Streamline operations with custom-built ERP systems, CRM platforms, and workflow automation tools designed around your specific business processes.',
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce Platforms',
    gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    gradientFrom: '#F59E0B',
    gradientTo: '#EF4444',
    short: 'Full-featured online stores built to convert and scale.',
    detail: 'Complete e-commerce ecosystems with inventory management, payment gateways, analytics dashboards, and mobile-optimized storefronts.',
  },
  {
    icon: Cpu,
    title: 'Automation Systems',
    gradient: 'linear-gradient(135deg, #EF4444, #EC4899)',
    gradientFrom: '#EF4444',
    gradientTo: '#EC4899',
    short: 'Intelligent automation that saves time and reduces errors.',
    detail: 'Automate repetitive processes, connect systems via APIs, and build intelligent workflows that free your team to focus on high-value tasks.',
  },
  {
    icon: Package,
    title: 'Digital Products',
    gradient: 'linear-gradient(135deg, #EC4899, #A855F7)',
    gradientFrom: '#EC4899',
    gradientTo: '#A855F7',
    short: 'SaaS tools, digital platforms and subscription products.',
    detail: 'From concept to launch — we build, brand, and deploy digital products that serve thousands of users. Subscription models, licensing, and growth systems included.',
  },
  {
    icon: Bot,
    title: 'AI Agents',
    gradient: 'linear-gradient(135deg, #6C3CFF, #3B82F6)',
    gradientFrom: '#6C3CFF',
    gradientTo: '#3B82F6',
    short: 'Intelligent AI-powered agents for business automation.',
    detail: 'Custom AI agents and chatbots integrated into your workflow. From customer support automation to intelligent data analysis and decision support.',
  },
];

type Service = typeof services[0];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export default function ServicesModule({ isDark }: Props) {
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <div className={`min-h-screen px-4 py-20 ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-violet-400 uppercase font-display">What We Build</span>
          </div>
          <h2 className={`text-4xl md:text-5xl font-black font-display mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Our{' '}
            <span className="gradient-text">Services</span>
          </h2>
          <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Click any service to explore
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {services.map((svc) => (
            <motion.div
              key={svc.title}
              variants={cardVariants}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setSelected(svc)}
              className={`group relative p-6 rounded-2xl cursor-pointer overflow-hidden transition-shadow duration-300 ${
                isDark
                  ? 'bg-[#1E293B]/80 border border-white/10 backdrop-blur-xl hover:shadow-[0_20px_60px_rgba(108,60,255,0.18)]'
                  : 'bg-white/80 border border-white/60 backdrop-blur-xl shadow-[0_2px_12px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_60px_rgba(108,60,255,0.12)]'
              }`}
            >
              {/* Subtle bg gradient on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top right, ${svc.gradientFrom}15, transparent 60%)` }}
              />

              {/* Gradient bottom border on hover */}
              <div
                className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-b-2xl"
                style={{ background: svc.gradient }}
              />

              {/* Icon container */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 relative z-10"
                style={{ background: svc.gradient }}
              >
                <svc.icon size={22} className="text-white" />
              </div>

              {/* Title */}
              <h3
                className={`font-bold text-sm leading-snug mb-2 relative z-10 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {svc.title}
              </h3>

              {/* Short description */}
              <p
                className={`text-xs leading-relaxed mb-4 relative z-10 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {svc.short}
              </p>

              {/* Explore link */}
              <div
                className="inline-flex items-center gap-1 text-xs font-semibold font-display relative z-10 group-hover:gap-2 transition-all duration-200"
                style={{ background: svc.gradient, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
              >
                Explore
                <ArrowRight size={12} style={{ color: svc.gradientTo }} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(8px)' }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.88, y: 24, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full max-w-md rounded-3xl p-8 relative overflow-hidden ${
                isDark
                  ? 'bg-[#1E293B] border border-white/10'
                  : 'bg-white border border-white/60'
              }`}
              style={{
                boxShadow: isDark
                  ? `0 40px 80px ${selected.gradientFrom}25`
                  : `0 40px 80px ${selected.gradientFrom}18`,
              }}
            >
              {/* Background glow */}
              <div
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-20 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${selected.gradientFrom}, transparent 70%)` }}
              />

              {/* Close button */}
              <button
                onClick={() => setSelected(null)}
                className={`absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center transition-colors z-10 ${
                  isDark ? 'bg-slate-700 hover:bg-slate-600 text-slate-300' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                }`}
              >
                <X size={14} />
              </button>

              {/* Large gradient icon */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10"
                style={{ background: selected.gradient }}
              >
                <selected.icon size={30} className="text-white" />
              </div>

              {/* Title */}
              <h3
                className={`text-xl font-black font-display mb-4 relative z-10 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
              >
                {selected.title}
              </h3>

              {/* Detailed description */}
              <p
                className={`text-sm leading-relaxed mb-8 relative z-10 ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                {selected.detail}
              </p>

              {/* Get Started button */}
              <button
                className="w-full py-3 rounded-2xl text-sm font-semibold font-display text-white relative z-10 transition-opacity hover:opacity-90"
                style={{ background: selected.gradient }}
              >
                Get Started
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
