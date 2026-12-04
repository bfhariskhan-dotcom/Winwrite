import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Check, Clock } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/winwriteData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState<ServiceItem['id']>('copywriting');
  const activeService = SERVICES.find((s) => s.id === selectedId) ?? SERVICES[0];

  return (
    <section id="services" className="py-12 sm:py-16 lg:py-20 bg-soft-prism overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1.5">
              Copywriting · Ads · Business Plans · Proposals
            </p>
            <h2
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Affordable <span className="spectrum-text">Writing Services.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Your copywriter for startups, affordable website copywriter, pitch deck copywriter,
            and startup intellectual property &amp; copyright support—built for small businesses.
          </p>
        </motion.div>

        {/* 4 Paid Service Selector Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mb-7">
          {SERVICES.map((service, idx) => {
            const isActive = service.id === selectedId;
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => setSelectedId(service.id)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                whileHover={{ y: -2 }}
                className={`group text-left rounded-2xl p-4 sm:p-5 border transition-all duration-200 flex flex-col justify-between ${
                  isActive
                    ? 'bg-white border-orange-400 shadow-md shadow-orange-500/10'
                    : 'bg-white/85 border-slate-200/80 hover:bg-white hover:border-orange-300'
                }`}
              >
                <div>
                  <div className={`h-1.5 w-12 rounded-full ${service.accentColor} mb-3`} />
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="font-mono-tabular text-xs font-semibold text-slate-500">
                      {service.number}
                    </span>
                    <span className="font-mono-tabular text-xs sm:text-sm font-bold text-orange-600">
                      {service.priceLabel}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-950 mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 mb-2.5">{service.tagline}</p>
                </div>

                <div className="flex items-center justify-between text-xs font-semibold text-slate-900 pt-2.5 border-t border-slate-100">
                  <span className="text-slate-500 font-normal">{service.turnaround}</span>
                  <span className={isActive ? 'text-orange-600' : 'group-hover:text-orange-600'}>
                    {isActive ? 'Selected' : 'View Details'}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Service Breakdown */}
        <AnimatePresence mode="wait">
          <motion.article
            key={activeService.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm"
          >
            <div className={`h-1.5 w-full ${activeService.accentColor}`} />

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-600 mb-2.5">
                    <span className="inline-flex items-center gap-1.5 text-slate-900 font-semibold">
                      <Clock className="w-3.5 h-3.5 text-orange-600" />
                      {activeService.turnaround}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeService.startingFormat}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular font-bold text-orange-600">
                      {activeService.priceLabel}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 mb-2">
                    {activeService.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base mb-5 max-w-xl">
                    {activeService.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70 text-xs sm:text-sm font-medium text-slate-800"
                      >
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                  <div className="font-display font-extrabold text-xl sm:text-2xl font-mono-tabular text-slate-950">
                    {activeService.priceLabel}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(activeService.title)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book / Inquire</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[210px] lg:min-h-full bg-slate-200">
                <img
                  src={activeService.image}
                  alt={`${activeService.title} – ${activeService.tagline} by Winwrite`}
                  title={`${activeService.title} (${activeService.priceLabel})`}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="font-mono-tabular text-xs font-bold text-orange-300 mb-0.5">
                    Starting at {activeService.priceLabel}
                  </div>
                  <p className="font-display font-semibold text-sm sm:text-base">
                    {activeService.tagline}
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
