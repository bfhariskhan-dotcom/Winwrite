import { motion } from 'motion/react';
import { Check, MessageCircle, ShieldCheck } from 'lucide-react';
import { WINWRITE_BRAND, SERVICES } from '../data/winwriteData';
import { trackSeoEvent } from '../utils/analytics';

interface PricingSectionProps {
  onInquireService: (serviceTitle: string) => void;
}

export function PricingSection({ onInquireService }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="py-12 sm:py-16 lg:py-20 bg-soft-prism border-t border-orange-100/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600 mb-1">
              Social-Impact PKR Rates
            </p>
            <h2
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Small Business Pricing in PKR.
            </h2>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>3x Lower Than Agency Rates · NDA Included</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {SERVICES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="rounded-2xl bg-white border border-slate-200 overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-shadow"
            >
              <div>
                <div className={`h-1.5 w-full ${pkg.accentColor}`} />
                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 mb-2 text-xs text-slate-500">
                    <span className="font-semibold">
                      {pkg.number} · {pkg.turnaround}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-slate-950 mb-1">
                    {pkg.title}
                  </h3>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl font-mono-tabular text-orange-600 mb-4">
                    {pkg.priceLabel}
                  </div>

                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {pkg.deliverables.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`${WINWRITE_BRAND.whatsappHref}?text=${encodeURIComponent(
                    `Hello Saad, I want to book ${pkg.title} (${pkg.priceLabel}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackSeoEvent('whatsapp_order_click', {
                      item_name: pkg.title,
                      price_pkr: pkg.pricePkr,
                      source: 'pricing_section',
                    })
                  }
                  title={`Book ${pkg.title} (${pkg.priceLabel}) on WhatsApp`}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    trackSeoEvent('service_package_select', {
                      item_name: pkg.title,
                      price_pkr: pkg.pricePkr,
                    });
                    onInquireService(pkg.title);
                  }}
                  title={`Send inquiry for ${pkg.title}`}
                  className="text-xs font-semibold text-orange-600 hover:text-orange-700 transition-colors"
                >
                  Inquire &rarr;
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
