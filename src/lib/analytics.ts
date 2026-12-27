// Google Analytics: public-site measurement only, after opt-in.
// Do not send contact-link URLs, message content, clinical topics or user identifiers.
export const GA4_ID = "G-V5KFB893QZ";
const PREFERENCE_KEY = "mario_analytics_consent_v1";
type Preference = "granted" | "denied";
type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  "ga-disable-G-V5KFB893QZ"?: boolean;
};
const consentDenied = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};
const consentGranted = {
  analytics_storage: "granted",
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "denied",
};
let started = false;

export function readAnalyticsPreference(): Preference | null {
  try {
    const value = window.localStorage.getItem(PREFERENCE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function storeAnalyticsPreference(preference: Preference): void {
  try {
    window.localStorage.setItem(PREFERENCE_KEY, preference);
  } catch {
    // Storage can be disabled in private or restrictive browsing environments.
  }
}

export function sanitizedPageLocation(href: string): string {
  const source = new URL(href);
  const result = new URL("/", source.origin);
  // Preserve only opaque Google Ads click identifiers for attribution.
  // Never send arbitrary query strings, URL fragments or clinical keywords.
  for (const key of ["gclid", "gbraid", "wbraid"]) {
    const value = source.searchParams.get(key);
    if (value && /^[A-Za-z0-9_-]{10,250}$/.test(value)) {
      result.searchParams.set(key, value);
    }
  }
  return result.href;
}

function sanitizedReferrer(referrer: string): string {
  try {
    const url = new URL(referrer);
    return url.protocol === "https:" || url.protocol === "http:" ? url.origin + "/" : "";
  } catch {
    return "";
  }
}

function isProduction(): boolean {
  return (
    typeof window !== "undefined" &&
    ["urologodrmariodelapena.com", "www.urologodrmariodelapena.com"].includes(
      window.location.hostname,
    )
  );
}

export function enableAnalytics(): void {
  if (!isProduction() || started) return;
  const w = window as GtagWindow;
  w["ga-disable-G-V5KFB893QZ"] = false;
  const layer = (w.dataLayer ??= []);
  // Google expects the arguments object, not a nested array.
  const gtag: (...args: unknown[]) => void = (w.gtag ??= function () {
    layer.push(arguments);
  });
  gtag("consent", "default", consentDenied);
  gtag("consent", "update", consentGranted);
  gtag("set", {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: sanitizedPageLocation(window.location.href),
    page_referrer: sanitizedReferrer(document.referrer),
    page_title: "Página de inicio",
  });
  gtag("js", new Date());
  // A single page_view per actual visit; anchor navigation does not change the page.
  gtag("config", GA4_ID, { send_page_view: false });
  gtag("event", "page_view", { send_to: GA4_ID });
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
  script.referrerPolicy = "no-referrer";
  script.id = "mario-ga4";
  document.head.appendChild(script);
  started = true;
}

export function disableAnalytics(): void {
  if (typeof window === "undefined" || !started) return;
  const w = window as GtagWindow;
  w["ga-disable-G-V5KFB893QZ"] = true;
  started = false;
  // Revoke locally stored measurement cookies and reload without the tag.
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!name || !/^(_ga(?:_|$)|_gcl_)/.test(name)) continue;
    for (const domain of ["", window.location.hostname, ".urologodrmariodelapena.com"]) {
      document.cookie =
        name + "=; Max-Age=0; Path=/; SameSite=Lax; Secure" +
        (domain ? "; Domain=" + domain : "");
    }
  }
  window.location.reload();
}

export function classifyContactLink(href: string): "whatsapp_click" | "phone_click" | null {
  try {
    const url = new URL(href, "https://urologodrmariodelapena.com/");
    if (url.protocol === "tel:") return "phone_click";
    if (
      url.protocol === "https:" &&
      ["wa.me", "api.whatsapp.com", "web.whatsapp.com"].includes(url.hostname)
    ) return "whatsapp_click";
  } catch {
    // Ignore malformed URLs.
  }
  return null;
}

export function trackContactClick(event: MouseEvent): void {
  if (!started || !isProduction()) return;
  const target = event.target;
  if (!(target instanceof Element)) return;
  const link = target.closest("a[href]");
  const href = link?.getAttribute("href");
  if (!href) return;
  const name = classifyContactLink(href);
  if (!name) return;
  // No link URL, phone, message, specialty or patient data is included.
  (window as GtagWindow).gtag?.("event", name, { send_to: GA4_ID });
}
