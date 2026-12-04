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
    title: 'Winwrite – Business Books, Copywriting & Proposals Studio',
    description:
      'Open free 2-3 page startup book PDF demos (PKR 1,200 full edition) and hire Winwrite in Peshawar Cantt for copywriting, ad scripts, business plans, and proposals.',
    keywords:
      'Winwrite, business books Pakistan, copywriting services Peshawar Cantt, ad scripts Pakistan, business plan development PKR, grant proposals, Saad Hafeez, Hafizullah Khan',
    schemaType: 'WebPage',
  },
  books: {
    path: '/books',
    breadcrumbLabel: 'Books & PDFs',
    title: '4 Startup Business Books (PKR 1,200) & Demo PDFs – Winwrite',
    description:
      'Preview 2-3 page demo PDFs of From Business Idea to Winning Proposal, From Waste to Gems, The Right Business Idea, and Your Ecommerce Journey.',
    keywords:
      'From Business Idea to Winning Proposal PDF, From Waste to Gems PDF, The Right Business Idea PDF, Your Ecommerce Journey PDF, entrepreneurship books Pakistan',
    schemaType: 'CollectionPage',
  },
  services: {
    path: '/services',
    breadcrumbLabel: 'Writing Services',
    title: 'Copywriting, Ads, Business Plans & Proposals (PKR) – Winwrite',
    description:
      'Small-business copywriting from PKR 2,000, ad creation scripts PKR 3,000, funding proposals PKR 5,000, and business plans PKR 8,000 by Winwrite.',
    keywords:
      'copywriting Pakistan PKR 2000, ad scripts writer, small business plan Pakistan, funding and grant proposal writing, Deans Trade Center Peshawar',
    schemaType: 'CollectionPage',
  },
  about: {
    path: '/about',
    breadcrumbLabel: 'About Us',
    title: 'About Winwrite – Saad Hafeez & Hafizullah Khan Mentorship',
    description:
      'Discover Winwrite’s purpose-driven copywriting mission led by Saad Hafeez under MBA mentor and author Hafizullah Khan at 3x lower small-business rates.',
    keywords:
      'Saad Hafeez copywriter, Hafizullah Khan author, Winwrite Peshawar Cantt, social impact copywriting Pakistan, startup storytelling',
    schemaType: 'AboutPage',
  },
  contact: {
    path: '/contact',
    breadcrumbLabel: 'Contact & Inquiry',
    title: 'Contact Winwrite – WhatsApp 03700800052 | Peshawar Cantt',
    description:
      'Book copywriting, ad scripts, business plans, or order startup PDF books directly via WhatsApp 03700800052 or paksaadhafiz@gmail.com.',
    keywords:
      'contact Winwrite, Deans Trade Center Peshawar Cantt, 03700800052, paksaadhafiz@gmail.com, hire copywriter Pakistan',
    schemaType: 'ContactPage',
  },
  privacy: {
    path: '/privacy-policy',
    breadcrumbLabel: 'Privacy Policy',
    title: 'Privacy Policy & Client Confidentiality – Winwrite',
    description:
      'Learn how Winwrite protects client inquiries, startup concepts, and confidential business documents under strict non-disclosure standards.',
    keywords: 'Winwrite privacy policy, NDA business plan confidentiality Pakistan',
    schemaType: 'WebPage',
  },
  terms: {
    path: '/terms-and-conditions',
    breadcrumbLabel: 'Terms & Conditions',
    title: 'Terms & Conditions for Books & Writing Services – Winwrite',
    description:
      'Review Winwrite terms covering 2-3 page demo PDFs, PKR 1,200 complete book editions, revision rounds, and micro-enterprise service scope.',
    keywords: 'Winwrite terms and conditions, book demo terms, copywriting revisions',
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
          numberOfPages: book.pages,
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
