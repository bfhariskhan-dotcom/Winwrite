import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import type { PageRoute } from '../data/winwriteData';

interface PageBannerProps {
  kicker: string;
  title: string;
  subtitle: string;
  image: string;
  accentBar?: string;
  breadcrumbLabel?: string;
  onNavigateHome?: (page: PageRoute) => void;
}

export function PageBanner({
  kicker,
  title,
  subtitle,
  image,
  accentBar = 'bg-indigo-600',
  breadcrumbLabel,
  onNavigateHome,
}: PageBannerProps) {
  return (
    <section className="relative w-full min-h-[300px] sm:min-h-[350px] flex items-end overflow-hidden bg-slate-900">
      <img
        src={image}
        alt={`${title} – Winwrite`}
        title={title}
        fetchPriority="high"
        decoding="async"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/35"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {breadcrumbLabel && (
            <nav aria-label="Breadcrumb" className="mb-3">
              <ol className="flex items-center gap-1.5 text-xs font-medium text-white/75">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      if (onNavigateHome) {
                        e.preventDefault();
                        onNavigateHome('home');
                      }
                    }}
                    className="hover:text-orange-300 transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="w-3.5 h-3.5 text-white/50" />
                </li>
                <li aria-current="page" className="text-orange-300 font-semibold">
                  {breadcrumbLabel}
                </li>
              </ol>
            </nav>
          )}

          <div className={`w-10 h-1 rounded-full ${accentBar} mb-4`} />
          <p className="text-xs sm:text-sm font-semibold text-white/80 mb-2">{kicker}</p>
          <h1
            className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight mb-3"
            style={{ textWrap: 'balance' }}
          >
            {title}
          </h1>
          <p className="text-sm sm:text-base text-white/80 max-w-xl">{subtitle}</p>
        </motion.div>
      </div>
    </section>
  );
}
