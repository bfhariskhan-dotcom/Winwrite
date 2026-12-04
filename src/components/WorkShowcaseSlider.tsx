import { useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '../data/winwriteData';

type FilterType = 'All' | CaseStudy['category'];

const FILTERS: FilterType[] = ['All', 'Copywriting', 'Business Plans', 'Proposals'];

interface WorkShowcaseSliderProps {
  onRequestSimilar: (serviceCategory: string) => void;
}

export function WorkShowcaseSlider({ onRequestSimilar }: WorkShowcaseSliderProps) {
  const [filter, setFilter] = useState<FilterType>('All');
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const visibleCases = useMemo(() => {
    if (filter === 'All') return CASE_STUDIES;
    return CASE_STUDIES.filter((item) => item.category === filter);
  }, [filter]);

  const handleFilterChange = (nextFilter: FilterType) => {
    setFilter(nextFilter);
    setActiveSlide(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollByCard = (direction: 'prev' | 'next') => {
    const container = trackRef.current;
    if (!container) return;
    const cardWidth = container.firstElementChild
      ? (container.firstElementChild as HTMLElement).offsetWidth + 20
      : 360;

    const nextIdx =
      direction === 'next'
        ? Math.min(activeSlide + 1, visibleCases.length - 1)
        : Math.max(activeSlide - 1, 0);

    setActiveSlide(nextIdx);
    container.scrollTo({
      left: nextIdx * cardWidth,
      behavior: 'smooth',
    });
  };

  return (
    <section id="showcase" className="py-12 sm:py-16 lg:py-20 bg-soft-warm border-y border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-rose-600 mb-1">
              Selected Portfolio
            </p>
            <h2
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Funded Plans &amp; Won Bids.
            </h2>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-white rounded-xl border border-slate-200 self-start">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleFilterChange(item)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  filter === item
                    ? 'bg-orange-600 text-white'
                    : 'text-slate-600 hover:text-orange-600'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Horizontal Sliding Track */}
        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth no-scrollbar"
        >
          {visibleCases.map((cs, index) => (
            <motion.article
              key={cs.id}
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              className="snap-start shrink-0 w-[85vw] sm:w-[370px] lg:w-[390px] rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-200"
            >
              <div>
                <div className={`h-1.5 w-full ${cs.accentBar}`} />

                <div className="relative h-44 overflow-hidden bg-slate-100">
                  <img
                    src={cs.image}
                    alt={`${cs.title} – ${cs.category} Case Study (${cs.location})`}
                    title={`${cs.title} · ${cs.outcomeMetric} ${cs.outcomeContext}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <div className="font-display font-bold text-2xl font-mono-tabular">
                      {cs.outcomeMetric}
                    </div>
                    <div className="text-xs text-white/85">{cs.outcomeContext}</div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
                    <span className="font-semibold text-slate-800">{cs.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{cs.location}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-950 mb-1.5">
                    {cs.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {cs.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">{cs.clientType}</span>
                <a
                  href="#contact"
                  title={`Request a ${cs.category} project similar to ${cs.title}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onRequestSimilar(
                      cs.category === 'Business Plans'
                        ? 'Business Plan Development'
                        : cs.category === 'Proposals'
                          ? 'Business Proposals'
                          : 'Copywriting Services'
                    );
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-950 hover:text-indigo-600 transition-colors"
                >
                  <span>Request Similar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom Bar: Dots Left, Corner Arrows Bottom-Right */}
        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {visibleCases.map((cs, idx) => (
              <button
                key={cs.id}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => {
                  setActiveSlide(idx);
                  if (trackRef.current) {
                    const cardWidth = trackRef.current.firstElementChild
                      ? (trackRef.current.firstElementChild as HTMLElement).offsetWidth + 20
                      : 360;
                    trackRef.current.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
                  }
                }}
                className={`h-2 rounded-full transition-all duration-200 ${
                  activeSlide === idx
                    ? 'w-8 bg-slate-950'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              disabled={activeSlide === 0}
              aria-label="Previous case study"
              className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-800 hover:border-slate-400 disabled:opacity-40 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              disabled={activeSlide >= visibleCases.length - 1}
              aria-label="Next case study"
              className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-800 hover:border-slate-400 disabled:opacity-40 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
