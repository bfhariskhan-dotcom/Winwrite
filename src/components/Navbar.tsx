import { useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { WINWRITE_BRAND, type PageRoute } from '../data/winwriteData';
import { ROUTE_TO_PATH, type ActiveRoute } from '../utils/seo';

interface NavbarProps {
  currentPage: ActiveRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { label: string; route: PageRoute; title: string }[] = [
  { label: 'Home', route: 'home', title: 'Winwrite Home – Business Books & Copywriting' },
  { label: 'Books', route: 'books', title: 'Startup Business Books & Demo PDFs' },
  { label: 'Services', route: 'services', title: 'Copywriting, Ads, Business Plans & Proposals' },
  { label: 'About Us', route: 'about', title: 'About Saad Hafeez & Hafizullah Khan' },
  { label: 'Contact', route: 'contact', title: 'Contact Winwrite in Peshawar Cantt' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(route);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Prominent Logo ONLY (no text name beside logo) */}
        <a
          href="/"
          onClick={(e) => handleNav(e, 'home')}
          aria-label="Winwrite Home"
          title="Winwrite – Business Books & Copywriting Studio"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg"
        >
          {!logoError ? (
            <img
              src={WINWRITE_BRAND.logoUrl}
              alt="Winwrite Business Books and Copywriting Studio Logo"
              title="Winwrite"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-12 sm:h-16 w-auto max-w-[220px] object-contain rounded-lg transition-transform duration-200 hover:scale-[1.03]"
            />
          ) : (
            <div className="h-11 w-11 rounded-xl bg-orange-600 flex items-center justify-center text-white font-display font-bold text-xl">
              W
            </div>
          )}
        </a>

        {/* Zone 2: Semantic Internal Crawl Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPage === link.route;
            return (
              <a
                key={link.route}
                href={ROUTE_TO_PATH[link.route]}
                title={link.title}
                onClick={(e) => handleNav(e, link.route)}
                className={`group relative py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded ${
                  isActive ? 'text-orange-600' : 'text-slate-700 hover:text-orange-600'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-orange-500 transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA Link + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={ROUTE_TO_PATH.contact}
            title="Send an Inquiry or Book a Service"
            onClick={(e) => handleNav(e, 'contact')}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-500 rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          >
            <span>Inquire</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-orange-200 text-slate-800 hover:bg-orange-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-orange-100 bg-white px-4 py-3 space-y-1 shadow-xl"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.route;
              return (
                <a
                  key={link.route}
                  href={ROUTE_TO_PATH[link.route]}
                  title={link.title}
                  onClick={(e) => handleNav(e, link.route)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-orange-600 text-white'
                      : 'text-slate-800 hover:bg-orange-50'
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
