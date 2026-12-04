import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  const [showTopButton, setShowTopButton] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      setShowTopButton(latest > 0.12);
      setScrollPercent(Math.round(latest * 100));
    });
  }, [scrollYProgress]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Rainbow Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3.5px] origin-left z-50 spectrum-gradient pointer-events-none"
        aria-hidden="true"
      />

      {/* Floating Scroll Progress & Back-to-Top Ring */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        aria-label={`Scroll back to top (${scrollPercent}% read)`}
        initial={false}
        animate={{
          opacity: showTopButton ? 1 : 0,
          y: showTopButton ? 0 : 16,
          pointerEvents: showTopButton ? 'auto' : 'none',
        }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-5 right-5 z-40 group w-12 h-12 rounded-full bg-white shadow-lg shadow-slate-900/10 border border-slate-200 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
      >
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2.5"
          />
          <defs>
            <linearGradient id="winwrite-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="35%" stopColor="#f59e0b" />
              <stop offset="70%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
          <motion.circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="url(#winwrite-ring-grad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: scrollYProgress }}
          />
        </svg>
        <ArrowUp className="w-4 h-4 text-slate-800 group-hover:-translate-y-0.5 transition-transform" />
      </motion.button>
    </>
  );
}
