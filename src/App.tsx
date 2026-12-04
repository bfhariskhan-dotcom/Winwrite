/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CursorSpotlight } from './components/CursorSpotlight';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { Navbar } from './components/Navbar';
import { PageBanner } from './components/PageBanner';
import { HeroSection } from './components/HeroSection';
import { SpectrumMarquee } from './components/SpectrumMarquee';
import { BooksStoreSection } from './components/BooksStoreSection';
import { ServicesSection } from './components/ServicesSection';
import { PricingSection } from './components/PricingSection';
import { TransformCompareSlider } from './components/TransformCompareSlider';
import { AboutSection } from './components/AboutSection';
import { WorkShowcaseSlider } from './components/WorkShowcaseSlider';
import { ProcessSlider } from './components/ProcessSlider';
import { TestimonialsSlider } from './components/TestimonialsSlider';
import { FaqSection } from './components/FaqSection';
import { ProjectBriefSection } from './components/ProjectBriefSection';
import { LegalPageSection } from './components/LegalPageSection';
import { NotFoundSection } from './components/NotFoundSection';
import { Footer } from './components/Footer';
import {
  MARQUEE_BOTTOM_ITEMS,
  MARQUEE_TOP_ITEMS,
  type PageRoute,
} from './data/winwriteData';
import {
  ROUTE_SEO,
  ROUTE_TO_PATH,
  applyRouteSeo,
  resolveRouteFromLocation,
  type ActiveRoute,
} from './utils/seo';
import { initAnalyticsAndSearchConsole, trackPageView } from './utils/analytics';

export default function App() {
  const [currentPage, setCurrentPage] = useState<ActiveRoute>(() => resolveRouteFromLocation());
  const [selectedService, setSelectedService] = useState<string>('Copywriting Services');

  useEffect(() => {
    initAnalyticsAndSearchConsole();
  }, []);

  useEffect(() => {
    applyRouteSeo(currentPage);
    const meta = ROUTE_SEO[currentPage];
    trackPageView(meta.title, meta.path);
  }, [currentPage]);

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPage(resolveRouteFromLocation());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const navigateTo = (page: PageRoute, sectionId?: string) => {
    const targetPath = ROUTE_TO_PATH[page];
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setCurrentPage(page);

    if (sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        target?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectServiceForBrief = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    if (
      currentPage !== 'home' &&
      currentPage !== 'contact' &&
      currentPage !== 'services' &&
      currentPage !== 'books'
    ) {
      navigateTo('contact');
    } else {
      const contactEl = document.getElementById('contact');
      contactEl?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-soft-prism text-slate-900 flex flex-col relative overflow-x-hidden">
      <CursorSpotlight />
      <ScrollProgressBar />
      <WhatsAppFloat />

      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <HeroSection />
              <SpectrumMarquee items={MARQUEE_TOP_ITEMS} direction="left" surface="light" />
              <BooksStoreSection />
              <ServicesSection onSelectService={handleSelectServiceForBrief} />
              <PricingSection onInquireService={handleSelectServiceForBrief} />
              <TransformCompareSlider onSelectForBrief={handleSelectServiceForBrief} />
              <WorkShowcaseSlider onRequestSimilar={handleSelectServiceForBrief} />
              <AboutSection onNavigateContact={() => navigateTo('contact')} />
              <ProcessSlider />
              <TestimonialsSlider />
              <FaqSection />
              <ProjectBriefSection preselectedService={selectedService} />
              <SpectrumMarquee items={MARQUEE_BOTTOM_ITEMS} direction="right" surface="light" />
            </motion.div>
          )}

          {currentPage === 'books' && (
            <motion.div
              key="page-books"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <PageBanner
                kicker="Winwrite Bookstore · PKR 300 – PKR 1,500"
                title="4 Startup Books. Free 2–3 Page Demo PDFs."
                subtitle="Open any 2–3 page demo PDF in a new tab, and order complete books via WhatsApp (03700800052)."
                image="/src/assets/images/hero_winwrite_studio_1795373936173.jpg"
                accentBar="bg-orange-500"
                breadcrumbLabel="Books & PDFs"
                onNavigateHome={navigateTo}
              />
              <BooksStoreSection />
              <PricingSection onInquireService={handleSelectServiceForBrief} />
              <ProjectBriefSection preselectedService="Book Purchase (PKR 300 – PKR 1,500)" />
            </motion.div>
          )}

          {currentPage === 'services' && (
            <motion.div
              key="page-services"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <PageBanner
                kicker="Winwrite Writing Services"
                title="Copywriting, Ads, Plans & Proposals."
                subtitle="Social-impact PKR rates starting from PKR 2,000 for small businesses."
                image="/src/assets/images/service_copywriting_1795373936326.jpg"
                accentBar="bg-emerald-500"
                breadcrumbLabel="Services"
                onNavigateHome={navigateTo}
              />
              <ServicesSection onSelectService={handleSelectServiceForBrief} />
              <PricingSection onInquireService={handleSelectServiceForBrief} />
              <TransformCompareSlider onSelectForBrief={handleSelectServiceForBrief} />
              <ProjectBriefSection preselectedService={selectedService} />
            </motion.div>
          )}

          {currentPage === 'about' && (
            <motion.div
              key="page-about"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <PageBanner
                kicker="About Winwrite · Saad Hafeez, Hafizullah Khan & Salman Khan"
                title="Let’s Grow Your Business."
                subtitle="Copywriting with a purpose & specialized copyrights and trademarks registry services—built for small businesses."
                image="/src/assets/images/service_business_plan_1795373937380.jpg"
                accentBar="bg-orange-500"
                breadcrumbLabel="About Us"
                onNavigateHome={navigateTo}
              />
              <AboutSection onNavigateContact={() => navigateTo('contact')} />
              <ProcessSlider />
              <TestimonialsSlider />
              <SpectrumMarquee items={MARQUEE_BOTTOM_ITEMS} direction="right" surface="light" />
            </motion.div>
          )}

          {currentPage === 'contact' && (
            <motion.div
              key="page-contact"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <PageBanner
                kicker="Deans Trade Center, Peshawar Cantt"
                title="Let’s Put Your Business on the Map."
                subtitle="Call or WhatsApp 03700800052, email paksaadhafiz@gmail.com, or submit your inquiry below."
                image="/src/assets/images/service_proposals_1795373937345.jpg"
                accentBar="bg-amber-500"
                breadcrumbLabel="Contact"
                onNavigateHome={navigateTo}
              />
              <ProjectBriefSection preselectedService={selectedService} />
              <FaqSection />
            </motion.div>
          )}

          {currentPage === 'privacy' && (
            <motion.div
              key="page-privacy"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <LegalPageSection type="privacy" onNavigate={navigateTo} />
            </motion.div>
          )}

          {currentPage === 'terms' && (
            <motion.div
              key="page-terms"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <LegalPageSection type="terms" onNavigate={navigateTo} />
            </motion.div>
          )}

          {currentPage === 'not-found' && (
            <motion.div
              key="page-not-found"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <NotFoundSection onNavigate={navigateTo} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
