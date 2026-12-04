/// <reference types="vite/client" />

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

export function initAnalyticsAndSearchConsole() {
  if (initialized) return;
  initialized = true;

  // Optional Google Search Console verification tag via env var
  const gscToken = import.meta.env.VITE_GSC_VERIFICATION as string | undefined;
  if (gscToken && gscToken.trim()) {
    let meta = document.head.querySelector(
      'meta[name="google-site-verification"]'
    ) as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'google-site-verification';
      document.head.appendChild(meta);
    }
    meta.content = gscToken.trim();
  }

  // Optional Google Analytics 4 (GA4) initialization via env var
  const gaId = import.meta.env.VITE_GA4_MEASUREMENT_ID as string | undefined;
  if (gaId && gaId.trim()) {
    const cleanId = gaId.trim();
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', cleanId, { send_page_view: false });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(cleanId)}`;
    document.head.appendChild(script);
  }
}

export function trackPageView(pageTitle: string, pagePath: string) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_title: pageTitle,
      page_path: pagePath,
      page_location: window.location.href,
    });
  }
}

export function trackSeoEvent(
  eventName:
    | 'view_book_demo_pdf'
    | 'whatsapp_order_click'
    | 'service_package_select'
    | 'inquiry_submitted',
  params: Record<string, string | number>
) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
