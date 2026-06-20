import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BootScreenProps {
  onComplete: () => void;
}

const lines = [
  'Initializing TheMadrasMarketeer…',
  'Loading Business Systems Engine…',
  'Preparing Experience…',
];

export default function BootScreen({ onComplete }: BootScreenProps) {
  const [currentLine, setCurrentLine] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'loading' | 'vortex' | 'done'>('typing');

  useEffect(() => {
    if (phase !== 'typing') return;
    const line = lines[currentLine];
    let i = 0;
    setTypedText('');
    const timer = setInterval(() => {
      if (i < line.length) {
        setTypedText(line.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        setTimeout(() => {
          if (currentLine < lines.length - 1) {
            setCurrentLine(prev => prev + 1);
          } else {
            setPhase('loading');
          }
        }, 400);
      }
    }, 40);
    return () => clearInterval(timer);
  }, [currentLine, phase]);

  useEffect(() => {
    if (phase !== 'loading') return;
    let p = 0;
    const timer = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(timer);
        setTimeout(() => setPhase('vortex'), 300);
        setTimeout(() => {
          setPhase('done');
          onComplete();
        }, 1800);
      }
    }, 20);
    return () => clearInterval(timer);
  }, [phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-[#0B0B0B] flex flex-col items-center justify-center overflow-hidden"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Subtle background radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 60% 40% at 50% 50%, #6C3CFF18 0%, transparent 70%)',
          }}
        />

        {phase === 'vortex' ? (
          <VortexAnimation />
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 text-center"
            >
              {/* Logo */}
              <div className="relative w-20 h-20 mx-auto mb-6">
                {/* Spinning ring */}
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)',
                    padding: '2px',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  <div className="w-full h-full rounded-2xl bg-[#0B0B0B]" />
                </motion.div>
                {/* Static inner card */}
                <div
                  className="absolute inset-[2px] rounded-2xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)' }}
                >
                  <span className="text-white font-black text-lg tracking-tight select-none">TMM</span>
                </div>
              </div>

              {/* Typing lines */}
              <div className="space-y-1.5 mb-3">
                {lines.slice(0, currentLine).map((l, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-mono text-xs text-slate-600"
                  >
                    <span className="text-violet-500 mr-1.5">›</span>{l}
                  </motion.p>
                ))}
              </div>

              {phase === 'typing' && (
                <div className="font-mono text-sm h-6">
                  <span
                    className="bg-clip-text text-transparent"
                    style={{ backgroundImage: 'linear-gradient(90deg, #A855F7, #EC4899)' }}
                  >
                    {typedText}
                  </span>
                  <span
                    className="animate-pulse ml-0.5"
                    style={{ color: '#A855F7' }}
                  >|</span>
                </div>
              )}
            </motion.div>

            {phase === 'loading' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-64 md:w-96"
              >
                <div className="flex justify-between text-xs text-slate-500 mb-2 font-mono">
                  <span>Loading Systems</span>
                  <span
                    className="bg-clip-text text-transparent font-semibold"
                    style={{ backgroundImage: 'linear-gradient(90deg, #6C3CFF, #EC4899)' }}
                  >
                    {progress}%
                  </span>
                </div>
                <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, #6C3CFF, #A855F7, #EC4899)',
                      width: `${progress}%`,
                    }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
              </motion.div>
            )}
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function VortexAnimation() {
  const elements = Array.from({ length: 12 }, (_, i) => i);
  const gradientColors = [
    '#6C3CFF', '#7B4DFF', '#8B5EFF', '#9B6FFF',
    '#A855F7', '#B46EF8', '#C487F9', '#D4A0FA',
    '#EC4899', '#F06EA8', '#F494B8', '#F8BAD0',
  ];
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {elements.map((i) => (
        <motion.div
          key={i}
          className="absolute w-8 h-8 rounded-xl"
          style={{
            background: gradientColors[i % gradientColors.length],
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            boxShadow: `0 0 12px ${gradientColors[i % gradientColors.length]}80`,
          }}
          animate={{
            x: 0,
            y: 0,
            scale: 0,
            rotate: 720,
            opacity: 0,
          }}
          initial={{ x: 0, y: 0, scale: 1, opacity: 0.8 }}
          transition={{ duration: 1.2, ease: 'easeInOut', delay: i * 0.05 }}
        />
      ))}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.5, 1], opacity: [0, 1, 1] }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-center"
      >
        <div
          className="text-4xl font-black tracking-wider bg-clip-text text-transparent"
          style={{ backgroundImage: 'linear-gradient(135deg, #6C3CFF, #A855F7, #EC4899)' }}
        >
          TMM
        </div>
        <p className="text-slate-600 text-xs mt-1 font-semibold tracking-[0.2em] uppercase">
          TheMadrasMarketeer
        </p>
      </motion.div>
    </div>
  );
}
