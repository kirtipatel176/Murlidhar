export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "directions_click"
  | "product_enquiry"
  | "generate_lead";

type SafeEventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrName: string | Date,
      params?: SafeEventParams
    ) => void;
  }
}

/**
 * Sends a privacy-safe conversion event to Google Analytics 4 if configured.
 * Never pass PII (names, phone numbers, addresses, or message text).
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params?: SafeEventParams
): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", eventName, params);
}
