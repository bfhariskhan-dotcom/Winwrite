import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROCESS_STAGES } from '../data/winwriteData';

export function ProcessSlider() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STAGES[activeStep];

  const handlePrev = () => {
    setActiveStep((prev) => (prev - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length);
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev + 1) % PROCESS_STAGES.length);
  };

  return (
    <section id="process" className="py-12 sm:py-16 lg:py-20 bg-soft-prism overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="mb-7"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
            Our Workflow
          </p>
          <h2
            className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            4 Steps to Delivery.
          </h2>
        </motion.div>

        {/* Stage Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {PROCESS_STAGES.map((stage, idx) => {
            const isSelected = idx === activeStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? 'bg-white border-orange-300 shadow-md shadow-orange-500/5'
                    : 'bg-white/60 border-slate-200/80 hover:bg-white'
                }`}
              >
                <div
                  className={`h-1 rounded-full mb-2.5 transition-all duration-300 ${
                    isSelected ? `${stage.accentBar} w-full` : 'bg-slate-200 w-8'
                  }`}
                />
                <div className="font-mono-tabular text-xs font-semibold text-slate-500">
                  Stage {stage.step}
                </div>
                <div className="font-display font-semibold text-sm sm:text-base text-slate-950 truncate">
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Sliding Stage Card with Bottom-Right Arrows */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-slate-500">
                  <span className="font-mono-tabular font-semibold text-slate-950">
                    Step {current.step} / 04
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{current.duration}</span>
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-950">
                  {current.title}
                </h3>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                  {current.description}
                </p>
              </div>

              <div className="lg:col-span-5 bg-slate-50/80 rounded-xl border border-slate-200/80 p-5 sm:p-6">
                <div className={`h-1 w-12 rounded-full ${current.accentBar} mb-3.5`} />
                <ul className="space-y-2.5">
                  {current.checklist.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom-Right Arrows Bar */}
          <div className="px-6 sm:px-10 py-4 bg-slate-50/60 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-mono-tabular">
              {current.title}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous workflow stage"
                className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:border-slate-400 flex items-center justify-center text-slate-800 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next workflow stage"
                className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:border-slate-400 flex items-center justify-center text-slate-800 transition-colors"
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
