import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
import { useCollection } from '../../hooks/useFirestore';
import type { PortfolioItem } from '../../types';

interface Props { isDark: boolean; }

const defaultItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'BusinessOS Platform',
    category: 'Web App',
    imageUrl: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?w=600',
    description: 'Comprehensive business management system',
    problem: 'Manual operations causing inefficiency across teams',
    solution: 'Integrated SaaS platform with automated workflows',
    outcome: '60% reduction in operational time',
  },
  {
    id: '2',
    title: 'Retail Chain Manager',
    category: 'Web App',
    imageUrl: 'https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?w=600',
    description: 'Multi-branch retail management system',
    problem: 'Disconnected inventory across 15 branches',
    solution: 'Real-time centralized dashboard',
    outcome: 'Zero stockouts, 40% cost savings',
  },
  {
    id: '3',
    title: 'TNVL Chennai Portal',
    category: 'Website',
    imageUrl: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?w=600',
    description: 'Digital marketing & lead generation portal',
    problem: 'No digital presence or lead pipeline',
    solution: 'SEO-optimized website with CRM integration',
    outcome: '200% increase in qualified leads',
  },
  {
    id: '4',
    title: 'E-Commerce Platform',
    category: 'Web App',
    imageUrl: 'https://images.pexels.com/photos/5632386/pexels-photo-5632386.jpeg?w=600',
    description: 'Full-featured online store with analytics',
    problem: 'Limited reach, manual order processing',
    solution: 'Automated e-commerce with payment gateway',
    outcome: '3x revenue growth in 6 months',
  },
  {
    id: '5',
    title: 'Service Provider App',
    category: 'Mobile App',
    imageUrl: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?w=600',
    description: 'On-demand booking mobile app',
    problem: 'Phone-based bookings causing errors',
    solution: 'Mobile app with real-time booking & tracking',
    outcome: '85% booking efficiency improvement',
  },
  {
    id: '6',
    title: 'Corporate Website',
    category: 'Website',
    imageUrl: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?w=600',
    description: 'Premium corporate identity website',
    problem: 'Outdated website not reflecting brand value',
    solution: 'Modern animated corporate website',
    outcome: 'Brand trust score increased +70%',
  },
];

type Category = 'All' | 'Web App' | 'Website' | 'Mobile App' | 'Digital Product';
const categories: Category[] = ['All', 'Web App', 'Website', 'Mobile App', 'Digital Product'];

const categoryColors: Record<string, string> = {
  'Web App': '#6C3CFF',
  'Website': '#A855F7',
  'Mobile App': '#EC4899',
  'Digital Product': '#10B981',
};

export default function PortfolioModule({ isDark }: Props) {
  const { data: firestoreItems } = useCollection<PortfolioItem>('portfolio', 'createdAt');
  const [filter, setFilter] = useState<Category>('All');
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  const items = firestoreItems.length > 0 ? firestoreItems : defaultItems;
  const filtered = filter === 'All' ? items : items.filter(i => i.category === filter);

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
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: isDark ? 'rgba(108,60,255,0.15)' : 'rgba(108,60,255,0.08)',
              color: '#6C3CFF',
              border: '1px solid rgba(108,60,255,0.25)',
            }}
          >
            Our Work
          </div>
          <h2 className={`font-display text-4xl md:text-6xl font-black leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            <span
              className="gradient-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}
            >
              Portfolio
            </span>
          </h2>
          <p className={`mt-3 text-base ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Real products. Real results. Built for ambitious businesses.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap"
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`relative flex-shrink-0 px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                filter === cat
                  ? 'text-white shadow-lg'
                  : isDark
                    ? 'text-slate-400 hover:text-white border border-slate-700 hover:border-slate-500'
                    : 'text-slate-600 hover:text-slate-900 border border-slate-200 hover:border-slate-400 bg-white'
              }`}
              style={filter === cat ? { background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)', boxShadow: '0 4px 20px rgba(108,60,255,0.4)' } : {}}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92, y: -10 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                whileHover={{ y: -6 }}
                onClick={() => setSelected(item)}
                className={`glass-card rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300 ${
                  isDark
                    ? 'bg-[#1E293B] border border-slate-700/50'
                    : 'bg-white border border-slate-100 shadow-sm'
                }`}
                style={{
                  boxShadow: isDark
                    ? '0 4px 24px rgba(0,0,0,0.3)'
                    : '0 2px 16px rgba(0,0,0,0.06)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = '0 8px 40px rgba(108,60,255,0.25), 0 0 0 1px rgba(108,60,255,0.2)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLDivElement).style.boxShadow = isDark
                    ? '0 4px 24px rgba(0,0,0,0.3)'
                    : '0 2px 16px rgba(0,0,0,0.06)';
                }}
              >
                {/* Image Area */}
                <div className="relative overflow-hidden h-44">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top, rgba(108,60,255,0.7) 0%, rgba(168,85,247,0.3) 50%, transparent 100%)' }}
                  />
                  {/* Category badge */}
                  <div
                    className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-sm"
                    style={{ background: `${categoryColors[item.category] ?? '#6C3CFF'}CC` }}
                  >
                    {item.category}
                  </div>
                  {/* View arrow */}
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white/90">
                      <ArrowRight size={14} className="text-violet-600" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <h3 className={`font-bold text-base mb-1.5 font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-semibold px-3 py-1 rounded-full"
                      style={{
                        background: `${categoryColors[item.category] ?? '#6C3CFF'}18`,
                        color: categoryColors[item.category] ?? '#6C3CFF',
                      }}
                    >
                      {item.category}
                    </span>
                    <span
                      className="text-xs font-semibold flex items-center gap-1 transition-colors"
                      style={{ color: '#6C3CFF' }}
                    >
                      View <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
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
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.88, y: 40, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.88, y: 40, opacity: 0 }}
              transition={{ type: 'spring', damping: 22, stiffness: 280 }}
              onClick={e => e.stopPropagation()}
              className={`w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl ${
                isDark ? 'bg-[#1E293B] border border-slate-700' : 'bg-white border border-slate-100'
              }`}
            >
              {/* Image Header */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={selected.imageUrl}
                  alt={selected.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.85) 0%, transparent 60%)' }} />
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-transform hover:scale-110"
                  style={{ background: 'rgba(15,23,42,0.7)', border: '1px solid rgba(255,255,255,0.15)' }}
                >
                  <X size={15} className="text-white" />
                </button>
                <div className="absolute bottom-4 left-5">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: `${categoryColors[selected.category] ?? '#6C3CFF'}DD` }}
                  >
                    {selected.category}
                  </span>
                </div>
              </div>

              {/* Modal Content */}
              <div className="p-7">
                <h3 className={`text-xl font-black font-display mb-5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  {selected.title}
                </h3>

                <div className="space-y-4">
                  {/* Problem */}
                  {selected.problem && (
                    <div className={`flex gap-3 p-4 rounded-2xl ${isDark ? 'bg-red-500/10' : 'bg-red-50'}`}>
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 bg-red-500/15">
                        <AlertCircle size={15} className="text-red-500" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-red-500 block mb-1">Problem</span>
                        <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{selected.problem}</p>
                      </div>
                    </div>
                  )}
                  {/* Solution */}
                  {selected.solution && (
                    <div className={`flex gap-3 p-4 rounded-2xl ${isDark ? 'bg-green-500/10' : 'bg-green-50'}`}>
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 bg-green-500/15">
                        <CheckCircle size={15} className="text-green-500" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-green-500 block mb-1">Solution</span>
                        <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{selected.solution}</p>
                      </div>
                    </div>
                  )}
                  {/* Outcome */}
                  {selected.outcome && (
                    <div className={`flex gap-3 p-4 rounded-2xl ${isDark ? 'bg-blue-500/10' : 'bg-blue-50'}`}>
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 bg-blue-500/15">
                        <TrendingUp size={15} className="text-blue-500" />
                      </div>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-500 block mb-1">Outcome</span>
                        <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{selected.outcome}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
