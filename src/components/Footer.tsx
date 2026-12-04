import { useState, type MouseEvent } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { WINWRITE_BRAND, type PageRoute } from '../data/winwriteData';
import { ROUTE_TO_PATH } from '../utils/seo';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [logoError, setLogoError] = useState(false);

  const handleLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageRoute,
    sectionId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate(page, sectionId);
  };

  return (
    <footer className="bg-gradient-to-b from-orange-50/40 via-white to-slate-50 text-slate-700 border-t border-orange-100 relative">
      <div className="h-1.5 w-full spectrum-gradient" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-200/80">
          {/* Brand Column with Prominent Logo + Colorful Icon-Only Social Media Links */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-label="Winwrite Home"
              title="Winwrite – Startup Books & Copywriting Studio"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg"
            >
              {!logoError ? (
                <img
                  src={WINWRITE_BRAND.logoUrl}
                  alt="Winwrite Copywriting and Books Logo"
                  title="Winwrite"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-16 sm:h-20 w-auto max-w-[240px] object-contain rounded-xl"
                />
              ) : (
                <span className="font-display font-extrabold text-2xl text-slate-950">Winwrite</span>
              )}
            </a>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xs">
              Startup books, purpose-driven copywriting, ad scripts, and business proposals.
            </p>

            {/* Colorful Icon-Only Social Links */}
            <div className="flex items-center gap-2.5">
              <a
                href={WINWRITE_BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Winwrite on Facebook"
                title="Winwrite Facebook Page"
                className="w-9 h-9 rounded-lg bg-[#1877F2] hover:bg-[#1465d1] text-white flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-xs"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32z" />
                </svg>
              </a>

              <a
                href={WINWRITE_BRAND.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Winwrite on LinkedIn"
                title="Winwrite LinkedIn Profile"
                className="w-9 h-9 rounded-lg bg-[#0A66C2] hover:bg-[#0854a0] text-white flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-xs"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>

              <a
                href={WINWRITE_BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Winwrite on WhatsApp"
                title="Chat with Winwrite on WhatsApp"
                className="w-9 h-9 rounded-lg bg-[#25D366] hover:bg-[#1fb858] text-white flex items-center justify-center transition-transform hover:-translate-y-0.5 shadow-xs"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.453 3.484 1.328 5l-1.391 5.063 5.188-1.359a9.93 9.93 0 0 0 4.844 1.266c5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.313-4.984-4.359-5.141-4.563-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.531-.156.188-.328.422-.469.563-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.5.125.688-.078.188-.203.797-.922 1.016-1.25.219-.313.438-.266.734-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Pages Navigation */}
          <div className="lg:col-span-2 space-y-2.5">
            <h3 className="font-display font-bold text-sm text-slate-950">Pages</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href={ROUTE_TO_PATH.home}
                  onClick={(e) => handleLinkClick(e, 'home')}
                  className="hover:text-orange-600 transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_TO_PATH.books}
                  onClick={(e) => handleLinkClick(e, 'books')}
                  className="hover:text-orange-600 transition-colors"
                >
                  Books &amp; PDFs
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_TO_PATH.services}
                  onClick={(e) => handleLinkClick(e, 'services')}
                  className="hover:text-orange-600 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_TO_PATH.about}
                  onClick={(e) => handleLinkClick(e, 'about')}
                  className="hover:text-orange-600 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_TO_PATH.contact}
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="hover:text-orange-600 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Explore & Legal Links */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="font-display font-bold text-sm text-slate-950">Explore &amp; Legal</h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href="/#pricing"
                  onClick={(e) => handleLinkClick(e, 'home', 'pricing')}
                  className="hover:text-orange-600 transition-colors"
                >
                  PKR Pricing
                </a>
              </li>
              <li>
                <a
                  href="/#showcase"
                  onClick={(e) => handleLinkClick(e, 'home', 'showcase')}
                  className="hover:text-orange-600 transition-colors"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => handleLinkClick(e, 'home', 'faq')}
                  className="hover:text-orange-600 transition-colors"
                >
                  Testimonials &amp; FAQs
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_TO_PATH.privacy}
                  onClick={(e) => handleLinkClick(e, 'privacy')}
                  className="hover:text-orange-600 transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href={ROUTE_TO_PATH.terms}
                  onClick={(e) => handleLinkClick(e, 'terms')}
                  className="hover:text-orange-600 transition-colors"
                >
                  Terms &amp; Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Consistent Local SEO NAP Block */}
          <div className="lg:col-span-3 space-y-2.5">
            <h3 className="font-display font-bold text-sm text-slate-950">Office &amp; Contact</h3>
            <address className="not-italic">
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span>{WINWRITE_BRAND.address}, KP, Pakistan</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                  <a
                    href={WINWRITE_BRAND.phoneHref}
                    className="font-mono-tabular hover:text-orange-600 transition-colors"
                  >
                    {WINWRITE_BRAND.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-indigo-600 shrink-0" />
                  <a
                    href={WINWRITE_BRAND.emailHref}
                    className="hover:text-orange-600 transition-colors break-all"
                  >
                    {WINWRITE_BRAND.email}
                  </a>
                </li>
              </ul>
            </address>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Winwrite · Books, PDFs &amp; Copywriting Studio.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={ROUTE_TO_PATH.privacy}
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className="hover:text-orange-600 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href={ROUTE_TO_PATH.terms}
              onClick={(e) => handleLinkClick(e, 'terms')}
              className="hover:text-orange-600 transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
