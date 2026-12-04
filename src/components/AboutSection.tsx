import { motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { WINWRITE_BRAND } from '../data/winwriteData';

interface AboutSectionProps {
  onNavigateContact: () => void;
}

function FourPointStar({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
    </svg>
  );
}

export function AboutSection({ onNavigateContact }: AboutSectionProps) {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-soft-prism overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Main Framed About Design Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-gradient-to-br from-[#FAF6EB] via-[#F7F1E1] to-[#F3EAD3] border border-[#B99A63]/70 shadow-sm p-5 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-center">
            {/* Left Portrait: Saad Hafeez */}
            <div className="lg:col-span-3 flex flex-col items-center">
              <div className="w-full max-w-[260px] lg:max-w-none aspect-[3/4] rounded-sm overflow-hidden border border-[#C9B38A]/60 bg-slate-900 shadow-sm">
                <img
                  src={WINWRITE_BRAND.aboutPortraitUrl}
                  alt="Saad Hafeez — Business Student and Professional Copywriter at Winwrite"
                  title="Saad Hafeez – Copywriter at Winwrite"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3 font-display font-bold text-lg sm:text-xl text-slate-950 text-center">
                Saad Hafeez
              </p>
            </div>

            {/* Center Narrative & Dual Purpose Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-2.5">
                <p className="sr-only">About Winwrite</p>
                <h2
                  className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.65rem] text-[#9C6B30] tracking-tight leading-[1.08]"
                  style={{ textWrap: 'balance' }}
                >
                  Let&rsquo;s Grow Your Business
                </h2>

                <div className="text-sm sm:text-[15.5px] text-slate-900 leading-relaxed space-y-1.5 font-medium">
                  <p>
                    Despite having incredible products, small businesses keep wasting money on ads
                    while selling little&mdash;simply because of their weak content/copy.
                  </p>
                  <p className="font-semibold text-slate-950">
                    That&rsquo;s why we treat copywriting as a lifeline.
                  </p>
                </div>
              </div>

              {/* Dual Feature Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1 items-stretch">
                {/* Left Card: Copywriting with a Purpose */}
                <div className="rounded-2xl bg-[#F2E2BA] border border-[#D4B77C] p-4 sm:p-5 shadow-2xs flex flex-col">
                  <div className="flex items-start gap-2 mb-2">
                    <FourPointStar className="w-4 h-4 text-[#B68B4C] shrink-0 mt-1" />
                    <h3 className="font-display font-bold text-base sm:text-[17px] text-slate-950 leading-snug">
                      Copywriting with a Purpose
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-900 leading-relaxed">
                    I&rsquo;m <span className="font-semibold">Saad</span>&mdash;a business student
                    and professional copywriter working under the mentorship of{' '}
                    <span className="font-semibold">Hafizullah Khan</span>, a seasoned enterprise
                    development specialist dedicated to help you win customers.
                  </p>
                </div>

                {/* Right Card: Copyrights & Trademarks Registry Services */}
                <div className="rounded-2xl bg-[#F2E2BA] border border-[#D4B77C] p-4 sm:p-5 shadow-2xs flex flex-col">
                  <div className="flex items-start gap-2 mb-2">
                    <FourPointStar className="w-4 h-4 text-[#B68B4C] shrink-0 mt-1" />
                    <h3 className="font-display font-bold text-base sm:text-[17px] text-slate-950 leading-snug">
                      Copyrights &amp; Trademarks Registry Services
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13.5px] text-slate-900 leading-relaxed">
                    And me <span className="font-semibold">Salman</span>, a young advocate, offer
                    you specialized copyrights and trademarks registry services. I help protect your
                    brand identity, creative works, and intellectual property with legal precision.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Portrait: Salman Khan */}
            <div className="lg:col-span-3 flex flex-col items-center">
              <div className="w-full max-w-[260px] lg:max-w-none aspect-[3/4] rounded-sm overflow-hidden border border-[#C9B38A]/60 bg-slate-100 shadow-sm">
                <img
                  src={WINWRITE_BRAND.salmanPortraitUrl}
                  alt="Salman Khan — Young Advocate for Copyrights and Trademarks Registry Services"
                  title="Salman Khan – Copyrights & Trademarks Advocate at Winwrite"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3 font-display font-bold text-lg sm:text-xl text-slate-950 text-center">
                Salman Khan
              </p>
            </div>
          </div>
        </motion.div>

        {/* Clean Action Strip Below Frame */}
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3 px-1">
          <p className="text-xs sm:text-sm text-slate-600 text-center sm:text-left">
            Small-business copywriting &amp; legal IP protection under one roof at student-powered
            rates.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg shadow-sm shadow-orange-500/20 transition-colors whitespace-nowrap"
            >
              <span>Let&rsquo;s Tell Your Story</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <a
              href={WINWRITE_BRAND.gumroadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-900 bg-white border border-slate-200 hover:border-orange-300 rounded-lg transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-3.5 h-3.5 text-orange-600" />
              <span>Read My Startup Guides</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
