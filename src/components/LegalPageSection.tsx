import { motion } from 'motion/react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { WINWRITE_BRAND, type PageRoute } from '../data/winwriteData';

interface LegalPageSectionProps {
  type: 'privacy' | 'terms';
  onNavigate: (page: PageRoute) => void;
}

const PRIVACY_SECTIONS = [
  {
    title: '01. Information We Collect',
    body: 'When you submit a project inquiry, service booking, or order a complete book PDF via WhatsApp or email, we collect only your name, phone number, email address, and project notes needed to respond to your request.',
  },
  {
    title: '02. How We Use Your Data',
    body: `Your contact details and project briefs are used strictly to prepare quotations, deliver ordered PDF books or copywriting services, and communicate updates via WhatsApp (${WINWRITE_BRAND.phoneDisplay}) or email (${WINWRITE_BRAND.email}). We never sell or share client data with third parties.`,
  },
  {
    title: '03. Non-Disclosure & Client Confidentiality',
    body: 'All business plans, financial models, startup ideas, and grant proposals shared with Winwrite at Deans Trade Center, Peshawar Cantt or online are treated as strictly confidential under mutual NDA standards.',
  },
  {
    title: '04. Contact for Privacy Requests',
    body: `To update or remove your inquiry details, contact Saad Hafeez directly at ${WINWRITE_BRAND.email} or call ${WINWRITE_BRAND.phoneDisplay}.`,
  },
];

const TERMS_SECTIONS = [
  {
    title: '01. Books, 2–3 Page Demo PDFs & Complete Editions',
    body: 'PDF preview links open a free 2–3 page sample demo in a new browser tab for personal preview. Complete full-book PDF editions (PKR 300 – PKR 1,500) are delivered directly upon order confirmation via WhatsApp.',
  },
  {
    title: '02. Ordering & Delivery',
    body: `Full book editions and writing service bookings are coordinated directly with Saad Hafeez via WhatsApp (${WINWRITE_BRAND.phoneDisplay}) or email (${WINWRITE_BRAND.email}).`,
  },
  {
    title: '03. Writing Services & Revisions',
    body: 'Copywriting, ad creation, business plans, and proposal packages include two structured revision rounds within the agreed scope and turnaround window.',
  },
  {
    title: '04. Social-Impact Micro & Small Business Scope',
    body: 'Before beginning work, we request brief information on your business scale so pricing stays fair, accessible, and sustainable for micro and small enterprises.',
  },
];

export function LegalPageSection({ type, onNavigate }: LegalPageSectionProps) {
  const isPrivacy = type === 'privacy';
  const items = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS;

  return (
    <section className="py-12 sm:py-16 bg-soft-prism">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center justify-between flex-wrap gap-3 mb-6 text-xs text-slate-500"
        >
          <ol className="flex items-center gap-1.5">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                title="Go to Winwrite Home"
                className="font-semibold text-slate-600 hover:text-orange-600 transition-colors"
              >
                Home
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            </li>
            <li aria-current="page" className="font-semibold text-slate-900">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </li>
          </ol>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            title="Return to Winwrite Home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </a>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          <div className="border-b border-slate-200 pb-6">
            <p className="text-xs font-semibold text-orange-600 mb-2">
              Winwrite · {WINWRITE_BRAND.address}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h1>
            <p className="text-sm text-slate-500 mt-2">
              Effective 2026 · {WINWRITE_BRAND.email} · {WINWRITE_BRAND.phoneDisplay}
            </p>
          </div>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.title}
                className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200/90 space-y-2"
              >
                <h2 className="font-display font-bold text-lg sm:text-xl text-slate-950">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
