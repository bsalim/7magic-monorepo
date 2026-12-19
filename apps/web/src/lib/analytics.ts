import { browser } from '$app/environment';

export type AnalyticsProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Send a Google Analytics (gtag.js) custom event.
 *
 * A no-op wherever the script is absent — every environment that leaves
 * PUBLIC_GA_MEASUREMENT_ID unset, plus any visitor running a content
 * blocker. Analytics must never be able to break the page.
 */
export function trackEvent(event: string, props?: AnalyticsProps): void {
  if (!browser) return;

  window.gtag?.('event', event, props);
}

/**
 * Count a click that landed on a WhatsApp link, whichever one it was.
 *
 * Called from one listener in the root layout rather than on each link: the
 * floating button, the header and every landing page have their own, and a link
 * that forgot its handler would be a lead nobody could see.
 */
export function trackWhatsappClick(event: MouseEvent, sourcePath: string): void {
  const target = event.target;
  if (!(target instanceof Element) || !target.closest('a[href^="https://wa.me/"]')) return;

  trackEvent('whatsapp_click', { source_path: sourcePath });
}
