import { BOOKS, SERVICES, WINWRITE_BRAND, type PageRoute } from '../data/winwriteData';

export type ActiveRoute = PageRoute | 'not-found';

export interface RouteSeoConfig {
  path: string;
  breadcrumbLabel: string;
  title: string;
  description: string;
  keywords: string;
  schemaType: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
  noIndex?: boolean;
}

export const ROUTE_TO_PATH: Record<PageRoute, string> = {
  home: '/',
  books: '/books',
  services: '/services',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
};

const PATH_TO_ROUTE: Record<string, PageRoute> = {
  '/': 'home',
  '/index.html': 'home',
  '/books': 'books',
  '/services': 'services',
  '/about': 'about',
  '/contact': 'contact',
  '/privacy-policy': 'privacy',
  '/privacy': 'privacy',
  '/terms-and-conditions': 'terms',
  '/terms': 'terms',
};

export const ROUTE_SEO: Record<ActiveRoute, RouteSeoConfig> = {
  home: {
    path: '/',
    breadcrumbLabel: 'Home',
    title: 'Winwrite – Copywriter for Startups, Commercial Rights & Business Ebooks',
    description:
      'Copy that hooks and Ads that convert. Hire an affordable website copywriter, startup landing page copywriter & pitch deck copywriter with full commercial rights, plus startup ebooks from PKR 300.',
    keywords:
      'Winwrite, copywriter for startups, small business copywriting services, affordable website copywriter, startup landing page copywriter, pitch deck copywriter, small business copyright protection, startup intellectual property services, affordable copyright registration, copyright filing for digital products, startup trademark and copyright help, startup growth playbook, small business marketing guide ebook, bootstrapping a business PDF, best ebooks for new entrepreneurs, lead magnet ebook writer for startups, From Waste to Gems, waste, gems, Saad Hafeez, Hafizullah Khan',
    schemaType: 'WebPage',
  },
  books: {
    path: '/books',
    breadcrumbLabel: 'Books & PDFs',
    title: '4 Startup Growth Ebooks (PKR 300–1,500) & Demo PDFs – Winwrite',
    description:
      'Preview 2-3 page demo PDFs of From Business Idea to Winning Proposal (18 pages, PKR 800), From Waste to Gems (233 pages, PKR 1,500), The Right Business Idea (26 pages, PKR 300), and Your Ecommerce Journey (PKR 500).',
    keywords:
      'startup growth playbook, small business marketing guide ebook, bootstrapping a business PDF, best ebooks for new entrepreneurs, lead magnet ebook writer for startups, From Business Idea to Winning Proposal PDF, From Waste to Gems PDF, waste, gems, The Right Business Idea PDF, Your Ecommerce Journey PDF',
    schemaType: 'CollectionPage',
  },
  services: {
    path: '/services',
    breadcrumbLabel: 'Writing Services',
    title: 'Small Business Copywriting, Pitch Decks & Copyright Services – Winwrite',
    description:
      'Hire a copywriter for startups, affordable website copywriter, startup landing page copywriter, and pitch deck copywriter from PKR 2,000, with full commercial rights and copyright protection guidance.',
    keywords:
      'copywriter for startups, small business copywriting services, affordable website copywriter, startup landing page copywriter, pitch deck copywriter, small business copyright protection, startup intellectual property services, affordable copyright registration, copyright filing for digital products, startup trademark and copyright help, PKR 2000 copywriting',
    schemaType: 'CollectionPage',
  },
  about: {
    path: '/about',
    breadcrumbLabel: 'About Us',
    title: 'About Winwrite – Student-Powered Startup Copywriting & Mentorship',
    description:
      'Discover Winwrite’s purpose-driven, student-powered copywriting mission led by Saad Hafeez under MBA mentor Hafizullah Khan—delivering startup copywriting, IP support, and best ebooks for new entrepreneurs.',
    keywords:
      'Saad Hafeez copywriter, Hafizullah Khan author, Winwrite Peshawar Cantt, student-powered copywriting Pakistan, copywriter for startups, small business copyright protection, startup growth playbook',
    schemaType: 'AboutPage',
  },
  contact: {
    path: '/contact',
    breadcrumbLabel: 'Contact & Inquiry',
    title: 'Contact Winwrite – WhatsApp 03700800052 | Peshawar Cantt',
    description:
      'Book small business copywriting services, pitch deck copy, startup intellectual property help, or order startup ebooks directly via WhatsApp 03700800052.',
    keywords:
      'contact Winwrite, Deans Trade Center Peshawar Cantt, 03700800052, paksaadhafiz@gmail.com, affordable website copywriter, startup landing page copywriter, startup trademark and copyright help',
    schemaType: 'ContactPage',
  },
  privacy: {
    path: '/privacy-policy',
    breadcrumbLabel: 'Privacy Policy',
    title: 'Privacy Policy & Client Confidentiality – Winwrite',
    description:
      'Learn how Winwrite protects client inquiries, startup concepts, and intellectual property under strict non-disclosure standards.',
    keywords: 'Winwrite privacy policy, NDA business plan confidentiality, small business copyright protection',
    schemaType: 'WebPage',
  },
  terms: {
    path: '/terms-and-conditions',
    breadcrumbLabel: 'Terms & Conditions',
    title: 'Terms & Conditions for Books & Writing Services – Winwrite',
    description:
      'Review Winwrite terms covering 2-3 page demo PDFs, PKR 300–1,500 complete ebook editions, full commercial rights, and revision rounds.',
    keywords: 'Winwrite terms and conditions, full commercial rights copywriting, bootstrapping a business PDF',
    schemaType: 'WebPage',
  },
  'not-found': {
    path: '/404',
    breadcrumbLabel: 'Page Not Found',
    title: 'Page Not Found (404) – Winwrite',
    description:
      'The requested page could not be found. Browse Winwrite startup books, copywriting services, or contact us directly.',
    keywords: 'Winwrite, 404',
    schemaType: 'WebPage',
    noIndex: true,
  },
};

function normalizePathname(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  return rawPath.replace(/\/+$/, '') || '/';
}

export function resolveRouteFromLocation(): ActiveRoute {
  // Handle legacy #/route links smoothly as canonical clean path redirects
  const hash = window.location.hash;
  if (hash && hash.startsWith('#/')) {
    const legacySlug = normalizePathname(hash.slice(1));
    const matchedLegacy = PATH_TO_ROUTE[legacySlug];
    if (matchedLegacy) {
      const targetPath = ROUTE_TO_PATH[matchedLegacy];
      window.history.replaceState(null, '', targetPath);
      return matchedLegacy;
    }
  }

  const normalized = normalizePathname(window.location.pathname.toLowerCase());
  return PATH_TO_ROUTE[normalized] ?? 'not-found';
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertRouteStructuredData(route: ActiveRoute, canonicalUrl: string, config: RouteSeoConfig) {
  const scriptId = 'winwrite-route-schema';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const origin = window.location.origin;

  const breadcrumbItems =
    route === 'home'
      ? [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: config.breadcrumbLabel,
            item: canonicalUrl,
          },
        ];

  const graph: Record<string, unknown>[] = [
    {
      '@type': config.schemaType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: config.title,
      description: config.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${origin}/#website` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (route === 'books') {
    graph.push({
      '@type': 'ItemList',
      name: 'Winwrite Business Books Catalog',
      itemListElement: BOOKS.map((book, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': ['Book', 'Product'],
          name: book.title,
          description: book.description,
          image: book.coverUrl,
          sku: book.id,
          brand: { '@type': 'Brand', name: WINWRITE_BRAND.name },
          author: { '@type': 'Person', name: 'Hafizullah Khan' },
          bookFormat: 'https://schema.org/EBook',
          ...(book.pages ? { numberOfPages: book.pages } : {}),
          offers: {
            '@type': 'Offer',
            price: String(book.priceDigitalPkr),
            priceCurrency: 'PKR',
            availability: 'https://schema.org/InStock',
            url: book.pdfUrl,
          },
        },
      })),
    });
  }

  if (route === 'services') {
    graph.push({
      '@type': 'ItemList',
      name: 'Winwrite Writing & Proposal Services',
      itemListElement: SERVICES.map((srv, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'Service',
          name: srv.title,
          description: srv.description,
          provider: { '@type': 'LocalBusiness', name: WINWRITE_BRAND.name },
          areaServed: 'PK',
          offers: {
            '@type': 'Offer',
            price: String(srv.pricePkr),
            priceCurrency: 'PKR',
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    });
  }

  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

export function applyRouteSeo(route: ActiveRoute) {
  const config = ROUTE_SEO[route];
  const origin = window.location.origin;
  const canonicalUrl = `${origin}${config.path === '/' ? '/' : config.path}`;

  document.title = config.title;
  upsertMetaTag('name', 'description', config.description);
  upsertMetaTag('name', 'keywords', config.keywords);
  upsertMetaTag(
    'name',
    'robots',
    config.noIndex
      ? 'noindex, follow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );

  upsertMetaTag('property', 'og:title', config.title);
  upsertMetaTag('property', 'og:description', config.description);
  upsertMetaTag('property', 'og:url', canonicalUrl);

  upsertMetaTag('name', 'twitter:title', config.title);
  upsertMetaTag('name', 'twitter:description', config.description);

  upsertCanonicalLink(canonicalUrl);
  upsertRouteStructuredData(route, canonicalUrl, config);
}
