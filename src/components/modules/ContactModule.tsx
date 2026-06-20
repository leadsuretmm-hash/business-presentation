import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, Mail, Send, RotateCcw } from 'lucide-react';
import type { Module } from '../../types';

interface Props { isDark: boolean; onChange: (m: Module) => void; }

type Phase = 'form' | 'submitting' | 'cinematic';

const cinematicLines = [
  { text: "You've just experienced how we think.", size: 'text-lg md:text-2xl', weight: 'font-semibold' },
  { text: 'This wasn\'t a presentation…', size: 'text-lg md:text-xl', weight: 'font-normal' },
  { text: 'This was a system.', size: 'text-2xl md:text-4xl', weight: 'font-black' },
  { text: 'Imagine what we can build for your business.', size: 'text-xl md:text-3xl', weight: 'font-bold', gradient: true },
];

const particles = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  left: `${5 + (i * 3.3) % 90}%`,
  top: `${5 + (i * 7.1) % 90}%`,
  duration: 2 + (i % 4),
  delay: (i % 6) * 0.4,
}));

function CinematicEnding({ onChange }: { onChange: (m: Module) => void }) {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showLogo, setShowLogo] = useState(false);
  const [showCTAs, setShowCTAs] = useState(false);
  const [typedTexts, setTypedTexts] = useState<string[]>(['', '', '', '']);

  useEffect(() => {
    const typeText = (index: number, text: string) => {
      let i = 0;
      const interval = setInterval(() => {
        i++;
        setTypedTexts(prev => {
          const next = [...prev];
          next[index] = text.slice(0, i);
          return next;
        });
        if (i >= text.length) clearInterval(interval);
      }, 38);
      return interval;
    };

    const intervals: ReturnType<typeof setInterval>[] = [];
    const timers: ReturnType<typeof setTimeout>[] = [];

    timers.push(setTimeout(() => { setVisibleLines(1); intervals.push(typeText(0, cinematicLines[0].text)); }, 600));
    timers.push(setTimeout(() => { setVisibleLines(2); intervals.push(typeText(1, cinematicLines[1].text)); }, 2000));
    timers.push(setTimeout(() => { setVisibleLines(3); intervals.push(typeText(2, cinematicLines[2].text)); }, 3400));
    timers.push(setTimeout(() => { setVisibleLines(4); intervals.push(typeText(3, cinematicLines[3].text)); }, 4600));
    timers.push(setTimeout(() => setShowLogo(true), 5800));
    timers.push(setTimeout(() => setShowCTAs(true), 6600));

    return () => {
      timers.forEach(clearTimeout);
      intervals.forEach(clearInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-[300] bg-black flex flex-col items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        {particles.map(p => (
          <motion.div
            key={p.id}
            className="absolute w-1 h-1 rounded-full bg-blue-400"
            style={{ left: p.left, top: p.top, opacity: 0.3 }}
            animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.8, 1] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-2xl w-full space-y-5">
        {cinematicLines.map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            animate={visibleLines > i ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <p className={`${line.size} ${line.weight} ${line.gradient ? 'bg-gradient-to-r from-blue-400 via-white to-yellow-400 bg-clip-text text-transparent' : 'text-white'}`}>
              {typedTexts[i] || ''}
              {visibleLines === i + 1 && (typedTexts[i]?.length ?? 0) < line.text.length && (
                <span className="opacity-80 animate-pulse">|</span>
              )}
            </p>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={showLogo ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="pt-2"
        >
          <div
            className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center text-3xl font-black text-white"
            style={{ background: 'linear-gradient(135deg, #3B82F6, #F59E0B)', boxShadow: '0 0 50px #3B82F660' }}
          >
            T
          </div>
          <p className="text-gray-400 text-xs mt-2 font-semibold tracking-[0.2em]">THEMADRASMARKETEER</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={showCTAs ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
          className="space-y-3 pt-2"
        >
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-green-500 text-white font-semibold text-sm hover:bg-green-400 transition-colors"
            >
              <MessageCircle size={16} /> WhatsApp Now
            </a>
            <button
              onClick={() => onChange('home')}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
            >
              <RotateCcw size={16} /> Explore Again
            </button>
          </div>
          <p className="text-gray-500 text-xs">Experience Completed ✔</p>
        </motion.div>
      </div>
    </div>
  );
}

export default function ContactModule({ isDark, onChange }: Props) {
  const [phase, setPhase] = useState<Phase>('form');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [ripple, setRipple] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRipple(true);
    setPhase('submitting');
    await new Promise(r => setTimeout(r, 800));
    setPhase('cinematic');
  };

  if (phase === 'cinematic') {
    return <CinematicEnding onChange={onChange} />;
  }

  return (
    <div className={`min-h-screen px-4 py-20 transition-colors duration-300 ${isDark ? 'bg-[#0F172A]' : 'bg-[#F8FAFC]'}`}>
      <div className="max-w-2xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-200 dark:border-violet-800/60 bg-violet-50 dark:bg-violet-950/40 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-violet-600 dark:text-violet-400 uppercase">Get In Touch</span>
          </div>
          <h2 className={`text-3xl md:text-5xl font-black mt-2 leading-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Let's Build Your{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)' }}
            >
              Business System
            </span>
          </h2>
          <p className={`mt-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            Reach out through any channel — we respond fast.
          </p>
        </motion.div>

        {/* Quick Action Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="grid grid-cols-3 gap-3 mb-8"
        >
          {[
            {
              icon: Phone,
              label: '+91 98765 43210',
              sub: 'Call us',
              href: 'tel:+919876543210',
              gradient: 'linear-gradient(135deg, #6C3CFF, #A855F7)',
              glow: '#6C3CFF40',
            },
            {
              icon: MessageCircle,
              label: 'WhatsApp',
              sub: 'Chat instantly',
              href: 'https://wa.me/919876543210',
              gradient: 'linear-gradient(135deg, #A855F7, #EC4899)',
              glow: '#A855F740',
            },
            {
              icon: Mail,
              label: 'Email Us',
              sub: 'hello@tmm.com',
              href: 'mailto:hello@tmm.com',
              gradient: 'linear-gradient(135deg, #EC4899, #F97316)',
              glow: '#EC489940',
            },
          ].map(({ icon: Icon, label, sub, href, gradient, glow }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className={`group p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all duration-200 ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                  : 'bg-white border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200'
              }`}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                style={{ background: gradient, boxShadow: `0 4px 16px ${glow}` }}
              >
                <Icon size={18} className="text-white" />
              </div>
              <div>
                <p className={`text-xs font-semibold leading-tight ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>{label}</p>
                <p className={`text-[10px] mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{sub}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className={`rounded-3xl border p-6 md:p-8 backdrop-blur-sm ${
            isDark
              ? 'bg-[#1E293B]/80 border-white/10'
              : 'bg-white/80 border-slate-100 shadow-xl shadow-slate-100/60'
          }`}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { key: 'name', label: 'Your Name', type: 'text', placeholder: 'John Doe' },
                { key: 'email', label: 'Email Address', type: 'email', placeholder: 'john@company.com' },
              ].map(({ key, label, type, placeholder }) => (
                <div key={key}>
                  <label className={`block text-xs font-semibold mb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={form[key as keyof typeof form]}
                    onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200
                      focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400
                      ${isDark
                        ? 'bg-[#0F172A] border-slate-700 text-white placeholder-slate-600'
                        : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                      }`}
                  />
                </div>
              ))}
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Phone Number</label>
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={form.phone}
                onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200
                  focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400
                  ${isDark
                    ? 'bg-[#0F172A] border-slate-700 text-white placeholder-slate-600'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
              />
            </div>

            <div>
              <label className={`block text-xs font-semibold mb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Message</label>
              <textarea
                rows={4}
                placeholder="Tell us about your project…"
                value={form.message}
                onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all duration-200 resize-none
                  focus:ring-2 focus:ring-violet-500/20 focus:border-violet-400
                  ${isDark
                    ? 'bg-[#0F172A] border-slate-700 text-white placeholder-slate-600'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'
                  }`}
              />
            </div>

            <motion.button
              type="submit"
              disabled={phase === 'submitting'}
              whileTap={{ scale: 0.98 }}
              animate={ripple ? { boxShadow: ['0 0 0 0 #6C3CFF60', '0 0 0 24px transparent'] } : {}}
              transition={{ duration: 0.6 }}
              className="w-full py-3.5 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2.5 relative overflow-hidden transition-opacity disabled:opacity-80"
              style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7)' }}
            >
              {phase === 'submitting' ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <>
                  <Send size={16} />
                  Submit &amp; Complete Experience
                </>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* QR Placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6"
        >
          <div
            className="rounded-2xl p-px"
            style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)' }}
          >
            <div className={`rounded-2xl px-5 py-4 flex items-center gap-4 ${isDark ? 'bg-[#1E293B]' : 'bg-white'}`}>
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-xs font-black text-white shrink-0 select-none"
                style={{ background: 'linear-gradient(135deg, #6C3CFF, #EC4899)' }}
              >
                QR
              </div>
              <div>
                <p className={`text-sm font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>Scan to connect instantly</p>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>Point your camera at the code to open WhatsApp</p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
