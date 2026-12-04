import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { MoveHorizontal, ArrowRight } from 'lucide-react';
import { TRANSFORM_SAMPLES } from '../data/winwriteData';

interface TransformCompareSliderProps {
  onSelectForBrief: (serviceTitle: string) => void;
}

export function TransformCompareSlider({ onSelectForBrief }: TransformCompareSliderProps) {
  const [sampleIndex, setSampleIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(52);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const sample = TRANSFORM_SAMPLES[sampleIndex];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(8, Math.min(92, Math.round(raw))));
  };

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-soft-warm border-y border-orange-100/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
              Interactive Rewrite Studio
            </p>
            <h2
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Drafts vs. Winwrite.
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white border border-slate-200 self-start">
            {TRANSFORM_SAMPLES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSampleIndex(idx);
                  setSplitPercent(52);
                }}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  idx === sampleIndex
                    ? 'bg-orange-600 text-white'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Interactive Before / After Comparison Surface (No Custom Cursor Text Label) */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          ref={containerRef}
          onPointerDown={(e) => {
            draggingRef.current = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            updateFromClientX(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!draggingRef.current) return;
            updateFromClientX(e.clientX);
          }}
          onPointerUp={() => {
            draggingRef.current = false;
          }}
          className="relative rounded-2xl border border-orange-200/80 bg-white shadow-sm overflow-hidden select-none touch-none min-h-[260px] sm:min-h-[250px] cursor-ew-resize"
        >
          {/* Base Layer: AFTER */}
          <div className="p-6 sm:p-10 bg-gradient-to-br from-orange-50/50 via-white to-emerald-50/40 min-h-[260px] sm:min-h-[250px] flex flex-col justify-between">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className={`text-xs font-bold uppercase tracking-wider ${sample.accentColor}`}>
                {sample.afterTitle}
              </span>
              <span className="text-xs font-medium text-emerald-700">
                {sample.afterNote}
              </span>
            </div>
            <p className="font-display font-semibold text-lg sm:text-2xl lg:text-3xl text-slate-950 leading-snug max-w-4xl">
              &ldquo;{sample.afterText}&rdquo;
            </p>
            <div className="pt-4 text-xs text-slate-500">
              Winwrite Executive Standard
            </div>
          </div>

          {/* Overlay Layer: BEFORE */}
          <div
            style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            className="absolute inset-0 p-6 sm:p-10 bg-slate-100 flex flex-col justify-between pointer-events-none"
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {sample.beforeTitle}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {sample.beforeNote}
              </span>
            </div>
            <p className="font-display font-medium text-lg sm:text-2xl lg:text-3xl text-slate-500 leading-snug max-w-4xl">
              &ldquo;{sample.beforeText}&rdquo;
            </p>
            <div className="pt-4 text-xs text-slate-400">
              Standard Unedited Copy
            </div>
          </div>

          {/* Vertical Divider Line + Orange Handle */}
          <div
            style={{ left: `${splitPercent}%` }}
            className="absolute inset-y-0 -translate-x-1/2 w-[3px] bg-orange-500 pointer-events-none"
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-10 h-10 rounded-full bg-orange-600 text-white shadow-lg flex items-center justify-center border-2 border-white">
              <MoveHorizontal className="w-4 h-4" />
            </div>
          </div>
        </motion.div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <span className="text-xs font-medium text-slate-500 whitespace-nowrap">Before</span>
            <input
              type="range"
              min={8}
              max={92}
              value={splitPercent}
              aria-label="Compare before and after copy"
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              className="w-full sm:w-56 accent-orange-600 cursor-pointer"
            />
            <span className="text-xs font-semibold text-slate-900 whitespace-nowrap">After</span>
          </div>

          <button
            type="button"
            onClick={() =>
              onSelectForBrief(
                sample.id === 'copy'
                  ? 'Copywriting'
                  : sample.id === 'plan'
                    ? 'Business Plan Development'
                    : 'Business Proposals Writing'
              )
            }
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors"
          >
            <span>Upgrade Your {sample.label}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
