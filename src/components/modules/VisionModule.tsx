import { motion } from 'framer-motion';
import { Rocket, Target, CheckCircle2, Cpu, Layers, Zap } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface Props {
  isDark: boolean;
}

const missionItems = [
  {
    icon: Cpu,
    title: 'Build powerful digital products',
    description: 'Engineer high-performance applications that solve real business problems at scale.',
  },
  {
    icon: Zap,
    title: 'Simplify business operations',
    description: 'Design intuitive systems that streamline workflows and reduce operational friction.',
  },
  {
    icon: Layers,
    title: 'Deliver scalable solutions',
    description: 'Architect platforms built to grow seamlessly with your business demands.',
  },
  {
    icon: CheckCircle2,
    title: 'Enable digital transformation',
    description: 'Guide businesses through the shift to modern, efficient digital ecosystems.',
  },
];

export default function VisionModule({ isDark }: Props) {
  const { ref: visionRef, isInView: visionInView } = useScrollAnimation();
  const { ref: missionRef, isInView: missionInView } = useScrollAnimation();
  const { ref: quoteRef, isInView: quoteInView } = useScrollAnimation();

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: isDark ? '#0F172A' : '#F8FAFC' }}
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="blob blob-anim absolute"
          style={{
            width: 550,
            height: 550,
            background: 'linear-gradient(135deg, #6C3CFF, #A855F7)',
            top: '-10%',
            left: '-8%',
            opacity: 0.08,
          }}
        />
        <div
          className="blob blob-anim absolute"
          style={{
            width: 400,
            height: 400,
            background: 'linear-gradient(135deg, #EC4899, #A855F7)',
            bottom: '0%',
            right: '-5%',
            opacity: 0.07,
            animationDelay: '3s',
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
            Direction
          </div>
          <h2 className={`font-display font-black text-4xl md:text-5xl ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Vision &amp;{' '}
            <span className="gradient-text">Mission</span>
          </h2>
        </motion.div>

        {/* Vision + Mission two-column */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">

          {/* VISION CARD — deep gradient background */}
          <motion.div
            ref={visionRef}
            initial={{ opacity: 0, x: -60 }}
            animate={visionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="rounded-3xl p-8 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #5B21B6 0%, #6C3CFF 40%, #7C3AED 100%)',
              boxShadow: '0 20px 60px rgba(108,60,255,0.35)',
            }}
          >
            {/* Grid pattern overlay */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
                `,
                backgroundSize: '32px 32px',
              }}
            />

            {/* Subtle inner glow */}
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(255,255,255,0.1), transparent)',
                transform: 'translate(30%, -30%)',
              }}
            />

            <div className="relative">
              {/* Rocket icon — large white */}
              <motion.div
                initial={{ scale: 0, rotate: -20 }}
                animate={visionInView ? { scale: 1, rotate: 0 } : {}}
                transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{
                  background: 'rgba(255,255,255,0.15)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Rocket size={30} className="text-white" />
              </motion.div>

              <h3 className="text-2xl font-black font-display text-white mb-4">
                Our Vision
              </h3>

              <p className="text-purple-100 leading-relaxed text-base">
                To empower businesses with scalable digital systems that drive growth, efficiency, and long-term success.
              </p>

              {/* Decorative bottom accent */}
              <div
                className="mt-8 h-1 w-16 rounded-full"
                style={{ background: 'rgba(255,255,255,0.4)' }}
              />
            </div>
          </motion.div>

          {/* MISSION CARD — white/dark glass */}
          <motion.div
            ref={missionRef}
            initial={{ opacity: 0, x: 60 }}
            animate={missionInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="glass-card rounded-3xl p-8 relative overflow-hidden"
          >
            {/* Background accent blob */}
            <div
              className="absolute top-0 right-0 w-40 h-40 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(236,72,153,0.1), transparent)',
                transform: 'translate(25%, -25%)',
              }}
            />

            <div className="relative">
              {/* Target icon with gradient */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
                  style={{ background: 'linear-gradient(135deg, #A855F7, #EC4899)' }}
                >
                  <Target size={26} className="text-white" />
                </div>
                <h3 className={`text-2xl font-black font-display ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  Our Mission
                </h3>
              </div>

              {/* Mission items */}
              <div className="space-y-4">
                {missionItems.map(({ icon: Icon, title, description }, i) => (
                  <motion.div
                    key={title}
                    initial={{ opacity: 0, x: 24 }}
                    animate={missionInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.12, duration: 0.5, ease: 'easeOut' }}
                    className="flex items-start gap-3"
                  >
                    {/* Gradient bullet icon */}
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: 'linear-gradient(135deg, rgba(108,60,255,0.15), rgba(236,72,153,0.15))',
                        border: '1px solid rgba(108,60,255,0.2)',
                      }}
                    >
                      <Icon
                        size={14}
                        style={{
                          color: i % 2 === 0 ? '#A855F7' : '#EC4899',
                        }}
                      />
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                        {title}
                      </div>
                      <div className={`text-xs mt-0.5 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {description}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* QUOTE CARD — full width */}
        <motion.div
          ref={quoteRef}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={quoteInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="rounded-3xl p-8 text-center relative overflow-hidden"
          style={{
            background: isDark
              ? 'linear-gradient(135deg, rgba(108,60,255,0.08), rgba(236,72,153,0.05))'
              : 'linear-gradient(135deg, rgba(108,60,255,0.05), rgba(236,72,153,0.03))',
            border: '1px solid',
            borderImage: 'linear-gradient(135deg, rgba(108,60,255,0.3), rgba(168,85,247,0.3), rgba(236,72,153,0.3)) 1',
            borderRadius: '24px',
          }}
        >
          {/* Gradient border using outline approach */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none"
            style={{
              padding: '1px',
              background: 'linear-gradient(135deg, rgba(108,60,255,0.35), rgba(168,85,247,0.35), rgba(236,72,153,0.35))',
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
            }}
          />

          {/* Quote mark decoration */}
          <div
            className="text-6xl font-black leading-none mb-2 font-display"
            style={{ color: 'rgba(108,60,255,0.2)' }}
          >
            "
          </div>

          <p
            className={`text-lg md:text-xl font-semibold italic leading-relaxed max-w-2xl mx-auto ${
              isDark ? 'text-slate-200' : 'text-slate-700'
            }`}
          >
            From strategy to execution — we build systems, not just software.
          </p>

          {/* Author accent */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div
              className="h-0.5 w-8 rounded-full"
              style={{ background: 'linear-gradient(90deg, #6C3CFF, #A855F7)' }}
            />
            <span
              className="text-xs font-semibold tracking-wider uppercase"
              style={{ color: '#A855F7' }}
            >
              TheMadrasMarketeer
            </span>
            <div
              className="h-0.5 w-8 rounded-full"
              style={{ background: 'linear-gradient(90deg, #A855F7, #EC4899)' }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
