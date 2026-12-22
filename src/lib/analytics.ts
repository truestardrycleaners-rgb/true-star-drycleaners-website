type AnalyticsEventName =
  | "phone_click"
  | "whatsapp_click"
  | "email_click"
  | "directions_click"
  | "quote_form_prepare"
  | "quote_form_submit"
  | "complaint_prepare";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(
  event: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag === "function") {
    window.gtag("event", event, params ?? {});
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...(params ?? {}) });
  }
}
