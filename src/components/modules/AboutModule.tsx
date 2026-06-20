import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Linkedin, Twitter, MapPin, Calendar, Building2 } from 'lucide-react';

interface Props {
  isDark: boolean;
}

const timeline = [
  { year: '2022', label: 'Founded', description: 'TheMadrasMarketeer was born with a vision to build scalable digital systems.' },
  { year: '2023', label: 'First Client', description: 'Landed our first major client and delivered impactful digital solutions.' },
  { year: '2024', label: 'Own Office', description: 'Expanded operations and established our own office in Chennai.' },
  { year: '2025', label: 'Software Co.', description: 'Officially transitioned into a full-fledged software company.' },
];

function TimelineNode({ item, index, isDark }: { item: (typeof timeline)[0]; index: number; isDark: boolean }) {
  const { ref, isInView } = useScrollAnimation(0.3);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="flex flex-col items-center min-w-[140px] flex-1"
    >
      {/* Circle node */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: index * 0.15 + 0.2, type: 'spring', stiffness: 250 }}
        className="relative w-14 h-14 rounded-full flex items-center justify-center text-white font-black text-sm font-display shadow-lg mb-3"
        style={{
          background: 'linear-gradient(135deg, #6C3CFF, #A855F7)',
          boxShadow: '0 4px 20px rgba(108,60,255,0.35)',
        }}
      >
        {item.year.slice(2)}
        <div
          className="absolute inset-0 rounded-full opacity-20"
          style={{ background: 'linear-gradient(135deg, #fff, transparent)' }}
        />
      </motion.div>

      {/* Year label */}
      <div className={`text-base font-black font-display ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        {item.year}
      </div>

      {/* Milestone label */}
      <div
        className="text-xs font-semibold mt-0.5 px-3 py-1 rounded-full text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(108,60,255,0.12), rgba(168,85,247,0.12))',
          color: '#A855F7',
          border: '1px solid rgba(108,60,255,0.2)',
        }}
      >
        {item.label}
      </div>

      {/* Description */}
      <p className={`text-[11px] text-center mt-2 leading-relaxed max-w-[120px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        {item.description}
      </p>
    </motion.div>
  );
}

export default function AboutModule({ isDark }: Props) {
  const { ref: founderRef, isInView: founderInView } = useScrollAnimation();
  const { ref: companyRef, isInView: companyInView } = useScrollAnimation();
  const { ref: aboutRef, isInView: aboutInView } = useScrollAnimation();
  const { ref: timelineRef, isInView: timelineInView } = useScrollAnimation(0.1);

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: isDark ? '#0F172A' : '#F8FAFC' }}
    >
      {/* Subtle mesh gradient background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="blob blob-anim absolute"
          style={{
            width: 500,
            height: 500,
            background: 'linear-gradient(135deg, #6C3CFF, #A855F7)',
            top: '-8%',
            right: '-5%',
            opacity: 0.07,
          }}
        />
        <div
          className="blob blob-anim absolute"
          style={{
            width: 400,
            height: 400,
            background: 'linear-gradient(135deg, #A855F7, #EC4899)',
            bottom: '5%',
            left: '-5%',
            opacity: 0.06,
            animationDelay: '4s',
          }}
        />
      </div>

      <div className="relative z-10 px-4 sm:px-8 lg:px-16 py-20 max-w-7xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{
              background: 'linear-gradient(135deg, rgba(108,60,255,0.12), rgba(168,85,247,0.12))',
              border: '1px solid rgba(108,60,255,0.25)',
              color: '#A855F7',
            }}
          >
            Our Story
          </div>
          <h2 className={`font-display font-black text-4xl md:text-5xl ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            About{' '}
            <span className="gradient-text">Us</span>
          </h2>
        </motion.div>

        {/* Two-column: Founder card + Company card */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">

          {/* FOUNDER CARD */}
          <motion.div
            ref={founderRef}
            initial={{ opacity: 0, x: -50 }}
            animate={founderInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-3xl p-8 relative overflow-hidden"
          >
            {/* Subtle background blob */}
            <div
              className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(108,60,255,0.15), transparent)',
                transform: 'translate(30%, -30%)',
              }}
            />

            {/* Avatar */}
            <div className="flex items-start gap-5 mb-6">
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl font-black text-white font-display flex-shrink-0 shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
                  boxShadow: '0 8px 24px rgba(108,60,255,0.35)',
                }}
              >
                S
              </div>

              <div>
                <h3 className={`text-xl font-black font-display ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  Saravanakumar
                </h3>
                <p
                  className="text-sm font-semibold mt-0.5 mb-2"
                  style={{ color: '#A855F7' }}
                >
                  Founder &amp; Digital Entrepreneur
                </p>

                {/* Social icons */}
                <div className="flex gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                    style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7)' }}
                  >
                    <Linkedin size={13} className="text-white" />
                  </div>
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                    style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)' }}
                  >
                    <Twitter size={13} className="text-white" />
                  </div>
                </div>
              </div>
            </div>

            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              A passionate digital entrepreneur focused on building impactful tech solutions for businesses.
              With a strong vision for scalable systems, he leads TheMadrasMarketeer towards innovation and growth,
              combining strategy, design, and technology into seamless digital experiences.
            </p>
          </motion.div>

          {/* COMPANY CARD */}
          <motion.div
            ref={companyRef}
            initial={{ opacity: 0, x: 50 }}
            animate={companyInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="glass-card rounded-3xl p-8 relative overflow-hidden"
          >
            {/* Background blob */}
            <div
              className="absolute bottom-0 left-0 w-40 h-40 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(236,72,153,0.12), transparent)',
                transform: 'translate(-30%, 30%)',
              }}
            />

            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)' }}
              >
                <Building2 size={20} className="text-white" />
              </div>
              <h3 className={`text-xl font-black font-display ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                TheMadrasMarketeer
              </h3>
            </div>

            <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              A software-driven company specializing in custom software, web applications, mobile apps,
              and digital platforms tailored for business growth. Our approach blends strategy, design,
              and technology into one seamless, scalable solution — built to grow with your business.
            </p>

            {/* Pill badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'Software Company', icon: Building2 },
                { label: 'Est. 2022', icon: Calendar },
                { label: 'Chennai, India', icon: MapPin },
              ].map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                  style={{
                    background: isDark ? 'rgba(108,60,255,0.15)' : 'rgba(108,60,255,0.08)',
                    border: '1px solid rgba(108,60,255,0.25)',
                    color: isDark ? '#C084FC' : '#7C3AED',
                  }}
                >
                  <Icon size={11} />
                  {label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ABOUT US card — full width */}
        <motion.div
          ref={aboutRef}
          initial={{ opacity: 0, y: 30 }}
          animate={aboutInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-3xl p-8 mb-12 relative overflow-hidden"
        >
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl"
            style={{
              background: isDark
                ? 'linear-gradient(135deg, rgba(108,60,255,0.05), rgba(236,72,153,0.03))'
                : 'linear-gradient(135deg, rgba(108,60,255,0.04), rgba(236,72,153,0.02))',
            }}
          />
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="h-1 w-8 rounded-full"
                style={{ background: 'linear-gradient(90deg, #6C3CFF, #EC4899)' }}
              />
              <span
                className="text-xs font-bold tracking-widest uppercase"
                style={{ color: '#A855F7' }}
              >
                About Us
              </span>
            </div>
            <p className={`text-base leading-relaxed max-w-3xl ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              We are a software-driven company focused on building scalable digital systems for modern businesses.
              From websites to advanced web applications, we transform ideas into powerful platforms.
              Every product we build is engineered with growth in mind — combining clean code, intuitive design,
              and strategic thinking to deliver digital systems that work as hard as you do.
            </p>
          </div>
        </motion.div>

        {/* TIMELINE */}
        <div ref={timelineRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={timelineInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center mb-8"
          >
            <span className={`text-xs font-bold tracking-widest uppercase ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Our Timeline
            </span>
          </motion.div>

          <div className="overflow-x-auto scrollbar-hide pb-4">
            <div className="flex items-start min-w-[480px] px-4">
              {timeline.map((item, i) => (
                <div key={item.year} className="flex items-center flex-1">
                  <TimelineNode item={item} index={i} isDark={isDark} />

                  {/* Connector line between nodes */}
                  {i < timeline.length - 1 && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={timelineInView ? { scaleX: 1 } : {}}
                      transition={{ delay: i * 0.15 + 0.3, duration: 0.5, ease: 'easeOut' }}
                      className="flex-1 h-0.5 origin-left mx-2"
                      style={{
                        background: 'linear-gradient(90deg, #6C3CFF, #A855F7, #EC4899)',
                        marginTop: '-60px',
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
