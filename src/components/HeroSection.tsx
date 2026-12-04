import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { BOOKS } from '../data/winwriteData';
import { trackSeoEvent } from '../utils/analytics';

interface BookSpineTopic {
  id: string;
  label: string;
  spineBg: string;
  accentHex: string;
  bookIndex: number;
  headline: string;
  summary: string;
  rateLabel: string;
}

const BOOK_SPINES: BookSpineTopic[] = [
  {
    id: 'marketing',
    label: 'MARKETING',
    spineBg: 'from-[#BFD8E8] to-[#AFCBE0]',
    accentHex: '#1B6B63',
    bookIndex: 3, // Your Ecommerce Journey
    headline: 'High-Converting Ads & E-Commerce Messaging',
    summary: 'Hook-driven scripts, store product copy, and ROAS-focused campaign angles.',
    rateLabel: 'Copywriting PKR 2,000 · Ads PKR 3,000',
  },
  {
    id: 'strategy',
    label: 'BUSINESS STRATEGY',
    spineBg: 'from-[#EAE0D7] to-[#DDD0C4]',
    accentHex: '#D49724',
    bookIndex: 0, // From Business Idea to Winning Proposal
    headline: 'Winning Tenders, Funding & Grant Proposals',
    summary: 'Persuasive, structured proposals built to win corporate and grant approvals.',
    rateLabel: 'Proposals PKR 5,000 · Book Demo Below',
  },
  {
    id: 'entrepreneurship',
    label: 'ENTREPRENEURSHIP',
    spineBg: 'from-[#B9CEB9] to-[#A6C0A7]',
    accentHex: '#059669',
    bookIndex: 1, // From Waste to Gems
    headline: 'Turning Overlooked Value Into Profitable Ventures',
    summary: 'An unforgettable journey of resilience, trust, and entrepreneurship from waste to gems.',
    rateLabel: '4 Startup Ebooks · PKR 300 – 1,500',
  },
  {
    id: 'sme',
    label: 'SME DEVELOPMENT',
    spineBg: 'from-[#D7C7B5] to-[#C9B6A1]',
    accentHex: '#EA580C',
    bookIndex: 2, // The Right Business Idea
    headline: 'Micro & Small Enterprise Growth Plans',
    summary: 'Practical feasibility plans and 7-point idea validation before you invest.',
    rateLabel: 'Business Plans PKR 8,000',
  },
];

export function HeroSection() {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const activeTopic = BOOK_SPINES.find((t) => t.id === selectedTopicId) ?? null;

  const handleToggleTopic = (id: string) => {
    setSelectedTopicId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="top" className="w-full bg-white border-b border-slate-200/80 overflow-hidden">
      {/* Top Interactive Desk Studio Banner */}
      <div className="relative w-full bg-gradient-to-b from-[#FBF9F5] via-[#F7F2E8] to-[#EFE6D5] border-b border-amber-200/60 overflow-hidden">
        {/* Animated Ambient World Map, Rising Chart Bars & Gliding Paper Plane */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
        >
          <svg
            viewBox="0 0 960 340"
            className="w-full max-w-5xl h-full object-contain"
            fill="none"
          >
            {/* Subtle Dotted World Globe */}
            <motion.circle
              cx="480"
              cy="155"
              r="122"
              stroke="#94A3B8"
              strokeWidth="1"
              strokeDasharray="4 4"
              animate={{ rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '480px 155px' }}
            />
            <ellipse cx="480" cy="155" rx="64" ry="122" stroke="#94A3B8" strokeWidth="0.9" />
            <line x1="358" y1="155" x2="602" y2="155" stroke="#94A3B8" strokeWidth="0.9" />

            {/* Animated Rising Chart Bars */}
            {[
              { x: 540, y: 196, h: 74, delay: 0.1 },
              { x: 568, y: 170, h: 100, delay: 0.2 },
              { x: 596, y: 142, h: 128, delay: 0.3 },
              { x: 624, y: 112, h: 158, delay: 0.4 },
            ].map((bar) => (
              <motion.rect
                key={`${bar.x}-${selectedTopicId ?? 'idle'}`}
                x={bar.x}
                y={bar.y}
                width="20"
                height={bar.h}
                rx="3"
                fill={activeTopic ? activeTopic.accentHex : '#64748B'}
                fillOpacity={activeTopic ? 0.45 : 0.35}
                initial={{ scaleY: 0.2, opacity: 0.2 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ duration: 0.55, delay: bar.delay, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: `${bar.x + 10}px 270px` }}
              />
            ))}

            {/* Animated Dashed Trajectory */}
            <motion.path
              key={`path-${selectedTopicId ?? 'idle'}`}
              d="M360 232 Q 485 190 618 96"
              stroke={activeTopic ? activeTopic.accentHex : '#475569'}
              strokeWidth="2.5"
              strokeDasharray="6 5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />

            {/* Floating Paper Plane */}
            <motion.g
              animate={{
                x: activeTopic ? [0, 12, 0] : [0, 6, 0],
                y: activeTopic ? [0, -10, 0] : [0, -5, 0],
              }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <polygon
                points="604,54 646,42 618,74"
                fill={activeTopic ? activeTopic.accentHex : '#1B6B63'}
                fillOpacity="0.7"
              />
            </motion.g>
          </svg>
        </div>

        {/* Desktop Left Interactive Clickable Book Spines */}
        <div className="hidden lg:flex absolute bottom-6 left-8 z-20 flex-col items-start gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 pl-1">
            Click a Topic
          </span>
          {BOOK_SPINES.map((item, idx) => {
            const isSelected = selectedTopicId === item.id;
            const widths = ['w-44', 'w-48', 'w-46', 'w-50'];
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => handleToggleTopic(item.id)}
                initial={{ opacity: 0, x: -24 }}
                animate={{
                  opacity: 1,
                  x: isSelected ? 18 : 0,
                  scale: isSelected ? 1.04 : 1,
                }}
                whileHover={{ x: isSelected ? 18 : 10 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24, delay: idx * 0.05 }}
                className={`${widths[idx]} text-left px-3.5 py-2 rounded-r-md rounded-l-sm bg-gradient-to-r ${item.spineBg} border shadow-xs transition-shadow flex items-center justify-between gap-2 cursor-pointer ${
                  isSelected
                    ? 'border-orange-500 shadow-md ring-2 ring-orange-400/40'
                    : 'border-slate-400/40 hover:border-orange-400'
                }`}
              >
                <span className="text-[10.5px] font-extrabold tracking-wider text-slate-800">
                  {item.label}
                </span>
                <span
                  className="w-2 h-2 rounded-full shrink-0 transition-transform"
                  style={{
                    backgroundColor: isSelected ? item.accentHex : 'rgba(51,65,85,0.25)',
                    transform: isSelected ? 'scale(1.3)' : 'scale(1)',
                  }}
                />
              </motion.button>
            );
          })}
        </div>

        {/* Desktop Right Studio Props: Laptop + Steaming Ceramic Mug */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex absolute bottom-6 right-8 z-10 items-end gap-4 select-none"
        >
          {/* Minimal Sleek Laptop Corner Accent */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-32 h-22 rounded-t-lg bg-gradient-to-br from-slate-200 to-slate-300 border border-slate-400/50 shadow-sm p-2 flex flex-col justify-between"
          >
            <div className="w-full h-14 rounded bg-white/85 border border-slate-300/60 p-1.5 space-y-1">
              <div className="w-2/3 h-1.5 rounded bg-orange-400/70" />
              <div className="w-full h-1 rounded bg-slate-300" />
              <div className="w-4/5 h-1 rounded bg-slate-300" />
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-400/60" />
          </motion.div>

          {/* Animated Steaming Mug: Learn Plan Grow */}
          <div className="relative flex flex-col items-center">
            <div className="flex gap-1.5 mb-1">
              {[0, 0.4, 0.8].map((delay) => (
                <motion.span
                  key={delay}
                  className="w-1 h-3 rounded-full bg-amber-600/30"
                  animate={{ y: [0, -8, -14], opacity: [0, 0.7, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay, ease: 'easeOut' }}
                />
              ))}
            </div>
            <div className="relative">
              <div className="w-20 h-22 rounded-b-2xl rounded-t-md bg-white border border-slate-300/80 shadow-md flex flex-col items-center justify-center p-2 text-center">
                <span className="font-display italic font-semibold text-[11px] leading-tight text-slate-700">
                  Learn
                  <br />
                  Plan
                  <br />
                  Grow
                </span>
              </div>
              <div className="absolute top-4 -right-2.5 w-3.5 h-8 rounded-r-full border-2 border-slate-300/90" />
            </div>
          </div>
        </div>

        {/* Center Hero Typography (Preserves Exact Reference Copy) */}
        <div className="relative z-20 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-7 sm:pt-11 sm:pb-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <p className="text-sm sm:text-lg font-bold text-[#1B6B63] tracking-tight mb-2">
              Copywriting &bull; Ads &bull; Product Content
            </p>

            <h1
              className="font-display font-extrabold leading-[1.06] tracking-tight text-[#132B45]"
              style={{ fontSize: 'clamp(2.05rem, 4.8vw, 3.8rem)' }}
            >
              Copy that hooks
              <br />
              <span className="font-serif italic font-semibold text-[#132B45] mr-2">and</span>
              <span className="text-[#D49724]">Ads that convert</span>
            </h1>

            <p className="mt-3 text-sm sm:text-lg text-slate-800 max-w-xl mx-auto leading-snug">
              <strong className="font-bold">High-impact scripts,</strong> persuasive product
              descriptions, and <strong className="font-bold">full commercial rights</strong> built
              to scale your brand.
            </p>
          </motion.div>

          {/* Mobile / Tablet Clickable Book Spines Row */}
          <div className="lg:hidden grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">
            {BOOK_SPINES.map((item) => {
              const isSelected = selectedTopicId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleToggleTopic(item.id)}
                  className={`px-2.5 py-2 rounded-lg bg-gradient-to-r ${item.spineBg} border text-[10px] font-extrabold tracking-wider text-slate-900 transition-all ${
                    isSelected
                      ? 'border-orange-600 ring-2 ring-orange-400/40 -translate-y-0.5 shadow-sm'
                      : 'border-slate-300/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Animated Topic Spotlight Card Appearing Smoothly on Click */}
          <AnimatePresence mode="wait">
            {activeTopic && (
              <motion.div
                key={activeTopic.id}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="mt-5 mx-auto max-w-xl rounded-xl bg-white/95 backdrop-blur-sm border border-orange-200 shadow-lg p-4 text-left"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-orange-600">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{activeTopic.label}</span>
                      <span className="text-slate-400">&middot;</span>
                      <span className="font-mono-tabular text-slate-700">
                        {activeTopic.rateLabel}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-950">
                      {activeTopic.headline}
                    </h3>
                    <p className="text-xs text-slate-600">{activeTopic.summary}</p>
                  </div>

                  <a
                    href={BOOKS[activeTopic.bookIndex].pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Open ${BOOKS[activeTopic.bookIndex].title} 2-3 Page Demo PDF`}
                    onClick={() =>
                      trackSeoEvent('view_book_demo_pdf', {
                        book_title: BOOKS[activeTopic.bookIndex].title,
                        source: 'hero_topic_spotlight',
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open Demo PDF</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Center Spiral Notebook & Pen Accent Resting on Desk */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:flex justify-center pb-0.5 opacity-80"
        >
          <div className="w-40 h-2.5 rounded-t-md bg-white border-x border-t border-slate-300 shadow-2xs relative">
            <div className="absolute -top-0.5 right-4 w-16 h-1 rounded-full bg-slate-800" />
          </div>
        </div>

        {/* Warm Light Oak Desk Surface Strip */}
        <div
          aria-hidden="true"
          className="h-3 sm:h-4 w-full bg-gradient-to-r from-[#DFC5A2] via-[#EBD6B7] to-[#DFC5A2] border-t border-[#CCA97C]/50"
        />
      </div>

      {/* 4 Book Cards Shelf Directly Underneath Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <h2 className="sr-only">Featured Startup Business Books by Hafizullah Khan</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {BOOKS.map((book, idx) => {
            const isMatched = activeTopic?.bookIndex === idx;
            return (
              <motion.a
                key={book.id}
                href={book.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`${book.title} – Open Free 2–3 Page Demo PDF (PKR ${book.priceDigitalPkr.toLocaleString()})`}
                onClick={() =>
                  trackSeoEvent('view_book_demo_pdf', {
                    book_title: book.title,
                    source: 'hero_book_card',
                  })
                }
                initial={{ opacity: 0, y: 14 }}
                animate={{
                  opacity: 1,
                  y: isMatched ? -6 : 0,
                  scale: isMatched ? 1.02 : 1,
                }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                whileHover={{ y: -4 }}
                className={`group rounded-2xl bg-white p-2.5 sm:p-3.5 transition-all flex flex-col justify-between ${
                  isMatched
                    ? 'border-2 border-orange-500 shadow-lg shadow-orange-500/15'
                    : 'border border-slate-200/90 shadow-xs hover:shadow-md hover:border-orange-300'
                }`}
              >
                <div className="aspect-[3/4] w-full rounded-xl overflow-hidden bg-slate-50 border border-slate-100 mb-3">
                  <img
                    src={book.coverUrl}
                    alt={`${book.title} by Hafizullah Khan – Business Book Cover`}
                    title={`${book.title} – Free 2–3 Page Demo PDF`}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="px-0.5 space-y-0.5">
                  <h3 className="font-display font-bold text-xs sm:text-sm text-slate-950 truncate group-hover:text-orange-600 transition-colors">
                    {book.title}
                  </h3>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-xs sm:text-sm font-extrabold text-orange-600">
                      PKR {book.priceDigitalPkr.toLocaleString()}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500">
                      2–3 Page Demo
                    </span>
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
