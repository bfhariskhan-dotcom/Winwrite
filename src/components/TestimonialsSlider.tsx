import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/winwriteData';

export function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const active = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="reviews" className="py-12 sm:py-16 lg:py-20 bg-slate-950 text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 w-[520px] h-[320px] rounded-full opacity-15 blur-3xl spectrum-gradient"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="mb-7"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-orange-400 mb-1">
            Client Reviews
          </p>
          <h2
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Trusted by Founders.
          </h2>
        </motion.div>

        {/* Main Sliding Review Card with Controls Anchored in Bottom-Right Corner */}
        <div className="relative rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-sm overflow-hidden">
          <div className={`h-1.5 w-full ${active.accentBar}`} />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8">
                <Quote className="w-7 h-7 text-slate-600 mb-4" />
                <blockquote className="font-display text-lg sm:text-2xl text-white leading-snug">
                  &ldquo;{active.quote}&rdquo;
                </blockquote>
              </div>

              <div className="lg:col-span-4 lg:border-l lg:border-slate-800 lg:pl-8 space-y-3 pb-12 lg:pb-0">
                <div>
                  <div className="font-display font-bold text-lg text-white">
                    {active.author}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400">
                    {active.role} · {active.company}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 space-y-1">
                  <div className="text-xs text-slate-400">{active.service}</div>
                  <div className="font-display font-semibold text-base text-emerald-400 font-mono-tabular">
                    {active.resultBadge}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom-Right Corner Controls */}
          <div className="flex items-center justify-between px-6 sm:px-10 pb-5 pt-2 border-t border-slate-800/60">
            <span className="font-mono-tabular text-xs text-slate-400">
              0{index + 1} / 0{TESTIMONIALS.length}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label={autoPlay ? 'Pause testimonials' : 'Play testimonials'}
                className="w-9 h-9 rounded-xl border border-slate-700 bg-slate-800/80 hover:border-slate-500 flex items-center justify-center text-slate-200 transition-colors"
              >
                {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous client review"
                className="w-9 h-9 rounded-xl border border-slate-700 bg-slate-800/80 hover:border-slate-500 flex items-center justify-center text-slate-200 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next client review"
                className="w-9 h-9 rounded-xl border border-slate-700 bg-slate-800/80 hover:border-slate-500 flex items-center justify-center text-slate-200 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
