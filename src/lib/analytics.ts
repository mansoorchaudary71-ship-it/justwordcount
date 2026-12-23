/**
 * Google Analytics 4, consent-gated: this module only defines the loader.
 * Nothing is requested from Google until loadGoogleAnalytics() is called,
 * which the cookie banner does only after the visitor has accepted
 * (stored choice "accepted" under jwc:cookie-consent-v1). Declining, or
 * not choosing yet, means the gtag script is never loaded.
 */
export const GA_MEASUREMENT_ID = 'G-96LK7E0Z3C';

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

let loaded = false;

export function loadGoogleAnalytics(): void {
  if (loaded || typeof window === 'undefined') return;
  loaded = true;

  const w = window as GtagWindow;
  w.dataLayer = w.dataLayer ?? [];
  w.gtag =
    w.gtag ??
    function gtag() {
      // Canonical gtag snippet pushes the arguments object itself.
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer?.push(arguments);
    };
  w.gtag('js', new Date());
  w.gtag('config', GA_MEASUREMENT_ID);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}
