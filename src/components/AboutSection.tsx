import { motion } from 'motion/react';
import { ArrowRight, BookOpen, CheckCircle2, HeartHandshake, Sparkles } from 'lucide-react';
import { WINWRITE_BRAND } from '../data/winwriteData';

interface AboutSectionProps {
  onNavigateContact: () => void;
}

const GROWTH_PILLARS = [
  {
    title: 'Startup Website & Landing Page Copy',
    text: 'Affordable website copywriter and startup landing page copywriter crafting small business copywriting services that turn visitors into paying clients.',
    accent: 'bg-orange-500',
  },
  {
    title: 'Pitch Decks, Funding & Copyright Protection',
    text: 'Pitch deck copywriter and grant proposals alongside small business copyright protection, startup intellectual property services, and affordable copyright registration guidance.',
    accent: 'bg-emerald-500',
  },
  {
    title: 'Brand Storytelling & Digital Product IP',
    text: 'Authentic product descriptions, full commercial rights, copyright filing for digital products, and startup trademark and copyright help for growing founders.',
    accent: 'bg-rose-500',
  },
  {
    title: 'Lead Magnet & Startup Ebooks',
    text: 'Best ebooks for new entrepreneurs, startup growth playbook guides, bootstrapping a business PDF editions, and lead magnet ebook writer for startups.',
    accent: 'bg-indigo-600',
  },
];

const TRUST_REASONS = [
  {
    title: 'Grounded in Real-World Business',
    text: 'Guided by an MBA in Marketing with decades of field experience developing enterprise projects across agribusiness, crafts, and e-commerce—we write copy rooted in how real businesses actually make money.',
  },
  {
    title: 'Accessible, Impact-Driven Support',
    text: 'Partnering with early-stage founders and small businesses to deliver agency-grade messaging without corporate gatekeeping.',
  },
];

const SOCIAL_MISSION_POINTS = [
  'Pay at least 3 times less than the market rate while getting a dedicated copywriter for startups.',
  'Your project helps students meet their educational expenses while working and growing with us.',
  'Before starting any task, we ask about your business scale—because we care about the sustainability of micro and small enterprises rather than getting handsome amounts.',
];

export function AboutSection({ onNavigateContact }: AboutSectionProps) {
  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 bg-soft-prism overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Top Hero Story + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Portrait Image (Clean, Uncluttered) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 rounded-2xl overflow-hidden border border-orange-100 bg-white shadow-sm aspect-[4/5] max-h-[460px] w-full mx-auto"
          >
            <img
              src={WINWRITE_BRAND.aboutPortraitUrl}
              alt="Saad Hafeez — Copywriter mentored by Hafizullah Khan at Winwrite"
              title="Saad Hafeez – Copywriter & Startup Storyteller at Winwrite"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          </motion.div>

          {/* Main Introduction & Copywriting With a Purpose */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
              About Us · Copywriting With a Purpose
            </p>

            <h2
              className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight leading-[1.08]"
              style={{ textWrap: 'balance' }}
            >
              Great Small Businesses Deserve to Be Heard.
            </h2>

            <p className="font-display font-bold text-lg sm:text-xl text-orange-600">
              Let’s Tell Your Story—and Grow Your Venture.
            </p>

            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              I’m <span className="font-semibold text-slate-950">Saad</span>—a business student and
              professional copywriter working under the mentorship of{' '}
              <span className="font-semibold text-slate-950">Hafizullah Khan</span>, published
              business author and enterprise development advocate dedicated to helping startups and
              small businesses find their voice, win customers, and thrive.
            </p>

            <div className="p-4 sm:p-5 rounded-xl bg-orange-50/70 border border-orange-100 space-y-2">
              <h3 className="font-display font-bold text-base text-slate-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-600 shrink-0" />
                <span>Copywriting With a Purpose</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Every day, passionate entrepreneurs build incredible products and services—but the
                majority soon get disappointed because they don&apos;t know how to communicate their
                value. Without big marketing budgets or expensive agencies, great ideas too often go
                unnoticed. That is why I treat copywriting as a social mission.
              </p>
            </div>
          </motion.div>
        </div>

        {/* How Our Words Help Your Business Grow */}
        <div className="space-y-5">
          <div className="max-w-2xl">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
              How Our Words Help Your Business Grow
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GROWTH_PILLARS.map((item) => (
              <div
                key={item.title}
                className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className={`w-10 h-1.5 rounded-full ${item.accent} mb-3`} />
                  <h4 className="font-display font-bold text-base text-slate-950 mb-1.5">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Trust Us + How Is It A Social Work */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950">
              Why Trust Us With Your Message?
            </h3>
            <div className="space-y-4">
              {TRUST_REASONS.map((reason) => (
                <div key={reason.title} className="space-y-1">
                  <h4 className="font-display font-bold text-sm sm:text-base text-orange-600">
                    {reason.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{reason.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-4">
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 flex items-center gap-2">
              <HeartHandshake className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>How Is It A Social Work?</span>
            </h3>
            <ul className="space-y-2.5">
              {SOCIAL_MISSION_POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Closing Map Banner CTA */}
        <div className="rounded-2xl bg-gradient-to-r from-orange-50 via-white to-amber-50 border border-orange-200 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-2xl space-y-1.5">
            <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950">
              Let’s Put Your Business on the Map
            </h3>
            <p className="text-xs sm:text-base text-slate-600">
              You’ve put your heart into building your business. Now let’s craft the words that
              bring customers and opportunities to your door.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onNavigateContact}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg shadow-sm shadow-orange-500/20 transition-colors whitespace-nowrap"
            >
              <span>Let’s Tell Your Story</span>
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
