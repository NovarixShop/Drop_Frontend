'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * Full-screen diagonal-slash counting intro preloader shown when a visitor
 * lands on the site, wiping open to reveal the main page once count reaches 100.
 */
export default function LandingPreloader() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<'counting' | 'wiping' | 'done'>('counting');

  useEffect(() => {
    const duration = 1500;
    const start = performance.now();
    let frameId: number;
    let wipeTimer: ReturnType<typeof setTimeout> | undefined;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // easeOutQuart for crisp acceleration into 100
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * 100));

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        wipeTimer = setTimeout(() => {
          setPhase('wiping');
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      if (wipeTimer) clearTimeout(wipeTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <AnimatePresence onExitComplete={() => setPhase('done')}>
      {phase === 'counting' && (
        <motion.div
          key="landing-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] overflow-hidden bg-[#070b14] text-[#eaf1ff] select-none"
        >
          {/* Ambient radial luxury glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 72% 38%, rgba(192, 193, 255, 0.14) 0%, rgba(70, 72, 212, 0.06) 35%, transparent 70%)',
            }}
          />

          {/* Subtle fine grain texture */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(234,241,255,0.7) 1px, transparent 0)',
              backgroundSize: '3px 3px',
            }}
          />

          {/* Bold top-left brand wordmark */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -80, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 p-6 sm:p-10 md:p-14"
          >
            <div className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter uppercase text-[#eaf1ff] leading-none">
              NOVARIX
            </div>
            <p className="mt-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.42em] text-[#c0c1ff]/80">
              Everyday, Elevated
            </p>
          </motion.div>

          {/* Diagonal stepped slash panels in deep obsidian & frosted midnight slate */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {/* Razor-thin luminous periwinkle hairline slash */}
            <motion.div
              initial={{ x: '-120%', skewX: -18 }}
              animate={{ x: '24vw', skewX: -18 }}
              exit={{ x: '130vw', skewX: -18 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-10 bottom-1/3 w-[2px] bg-gradient-to-b from-transparent via-[#c0c1ff]/80 to-transparent"
            />

            {/* Medium slate-indigo slash */}
            <motion.div
              initial={{ x: '-120%', skewX: -18 }}
              animate={{ x: '30vw', skewX: -18 }}
              exit={{ x: '135vw', skewX: -18 }}
              transition={{ duration: 0.9, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-10 -bottom-10 w-[16px] sm:w-[24px] bg-[#162038] border-x border-[#c0c1ff]/20"
            />

            {/* Primary sweeping diagonal obsidian-glass panel */}
            <motion.div
              initial={{ x: '100vw', skewX: -18 }}
              animate={{ x: '40vw', skewX: -18 }}
              exit={{ x: '140vw', skewX: -18 }}
              transition={{ duration: 0.95, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-12 -bottom-12 w-[85vw] bg-gradient-to-br from-[#11192c] via-[#0b1120] to-[#070b14] border-l border-[#c0c1ff]/25 shadow-[-30px_0_80px_rgba(7,11,20,0.85)]"
            />
          </div>

          {/* Giant counting display in bottom-left */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 md:bottom-14 md:left-14 z-20 flex items-baseline gap-2"
          >
            <span className="text-6xl sm:text-8xl md:text-[9rem] font-black tabular-nums tracking-tighter leading-none text-[#eaf1ff]">
              {String(count).padStart(2, '0')}
            </span>
            <span className="text-xl sm:text-3xl font-bold text-[#c0c1ff]">%</span>
          </motion.div>

          {/* Progress bar along bottom edge */}
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-20">
            <div
              className="h-full bg-gradient-to-r from-[#4648d4] via-[#c0c1ff] to-[#eaf1ff] transition-[width] duration-75"
              style={{ width: `${count}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

