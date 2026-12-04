import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, Briefcase, Mail } from 'lucide-react';
import type { PageRoute } from '../data/winwriteData';
import { ROUTE_TO_PATH } from '../utils/seo';

interface NotFoundSectionProps {
  onNavigate: (page: PageRoute) => void;
}

export function NotFoundSection({ onNavigate }: NotFoundSectionProps) {
  return (
    <section className="py-16 sm:py-24 bg-soft-prism">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="rounded-2xl bg-white border border-orange-100 shadow-sm p-8 sm:p-12 space-y-5"
        >
          <p className="font-mono-tabular text-xs font-bold uppercase tracking-wider text-orange-600">
            Error 404 · Page Not Found
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-950 tracking-tight">
            We couldn&apos;t find that page.
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto">
            The URL may have moved or been mistyped. Explore our startup books, writing services,
            or return directly to the Winwrite homepage.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href={ROUTE_TO_PATH.home}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </a>

            <a
              href={ROUTE_TO_PATH.books}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('books');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 hover:border-orange-300 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-orange-600" />
              <span>Browse 4 Books</span>
            </a>

            <a
              href={ROUTE_TO_PATH.services}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 hover:border-orange-300 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
            >
              <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
              <span>Services</span>
            </a>

            <a
              href={ROUTE_TO_PATH.contact}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-200 hover:border-orange-300 text-slate-800 text-xs sm:text-sm font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-600" />
              <span>Contact</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
