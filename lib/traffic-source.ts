/**
 * First-touch traffic source attribution (privacy-friendly).
 *
 * Stored only in sessionStorage of the current tab – no cookies, no localStorage,
 * cleared when the tab is closed. Sent to the server only when the customer starts
 * checkout, and saved as Stripe order metadata so the owner can see where the
 * order came from. Never shown to the customer.
 */

export const TRAFFIC_STORAGE_KEY = "jankesowa_traffic_source";

export type TrafficAttribution = {
  source: string;
  referrer?: string; // external referrer hostname
  landing?: string; // pathname of the entry page
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  gclid?: boolean;
  fbclid?: boolean;
};

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term"] as const;
const SELF_HOSTS = ["jankesowapasieka.pl"];
const PAID_MEDIA = ["cpc", "ppc", "paid", "paid_search", "paidsearch"];
const MAX_LEN = 150;

function clean(value: unknown, max = MAX_LEN): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f<>]/g, "")
    .trim()
    .slice(0, max);
}

function hostFromReferrer(referrer: string): string {
  const value = clean(referrer, 500);
  if (!value) return "";
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    // already a hostname?
    return /^[a-z0-9.-]+$/i.test(value) ? value.toLowerCase() : "";
  }
}

function isSelfHost(host: string): boolean {
  return SELF_HOSTS.some((self) => host === self || host.endsWith("." + self));
}

function hostMatches(host: string, domain: string): boolean {
  return host === domain || host.endsWith("." + domain);
}

function isGoogleHost(host: string): boolean {
  // google.pl, www.google.com, google.co.uk, news.google.com ...
  return /(^|\.)google\.[a-z.]+$/.test(host);
}

function isTruthyFlag(value: unknown): boolean {
  return value === true || value === "true" || value === "1" || value === 1;
}

/** Human-readable Polish label for the traffic source. */
export function deriveTrafficSourceLabel(a: Omit<TrafficAttribution, "source">): string {
  const utmSource = (a.utm_source || "").toLowerCase();
  const utmMedium = (a.utm_medium || "").toLowerCase();
  const ref = (a.referrer || "").toLowerCase();

  if (a.gclid || (utmSource === "google" && PAID_MEDIA.includes(utmMedium))) return "Google Ads";
  if (a.fbclid || hostMatches(ref, "facebook.com") || utmSource === "facebook" || utmSource === "fb") {
    // Instagram ads sometimes arrive via Facebook click id; prefer explicit Instagram signals.
    if (utmSource !== "instagram" && !hostMatches(ref, "instagram.com")) return "Facebook";
  }
  if (hostMatches(ref, "instagram.com") || utmSource === "instagram" || utmSource === "ig") return "Instagram";
  if (
    ref === "t.co" ||
    hostMatches(ref, "x.com") ||
    hostMatches(ref, "twitter.com") ||
    utmSource === "x" ||
    utmSource === "twitter"
  ) {
    return "X (Twitter)";
  }
  if (ref && isGoogleHost(ref) && !a.gclid) return "Google (organiczne)";
  if (ref && /(^|\.)bing\.com$/.test(ref)) return "Bing (organiczne)";
  if (!ref && !utmSource && !a.gclid && !a.fbclid) return "Bezpośrednie";
  if (utmSource) return a.utm_source as string;
  return ref || "Bezpośrednie";
}

/** Sanitize an attribution object (client or untrusted server input). Returns null if unusable. */
export function sanitizeTrafficAttribution(input: unknown): TrafficAttribution | null {
  if (!input || typeof input !== "object") return null;
  const raw = input as Record<string, unknown>;
  const out: Omit<TrafficAttribution, "source"> = {};

  const refHost = hostFromReferrer(typeof raw.referrer === "string" ? raw.referrer : "");
  if (refHost && !isSelfHost(refHost)) out.referrer = refHost.slice(0, 100);

  const landing = clean(raw.landing, 200).split(/[?#]/)[0];
  if (landing.startsWith("/") && !landing.startsWith("//")) out.landing = landing.slice(0, 200);

  for (const key of UTM_KEYS) {
    const value = clean(raw[key], 120);
    if (value) out[key] = value;
  }
  if (isTruthyFlag(raw.gclid)) out.gclid = true;
  if (isTruthyFlag(raw.fbclid)) out.fbclid = true;

  return { source: deriveTrafficSourceLabel(out), ...out };
}

/** Stripe metadata keys (max 7), attached to Checkout Session and PaymentIntent. */
export function trafficAttributionToStripeMetadata(input: unknown): Record<string, string> {
  const a = sanitizeTrafficAttribution(input);
  if (!a) return {};
  const meta: Record<string, string> = { traffic_source: a.source.slice(0, 150) };
  if (a.referrer) meta.traffic_referrer = a.referrer;
  if (a.landing) meta.traffic_landing = a.landing;
  const utm = UTM_KEYS.filter((k) => a[k])
    .map((k) => k.replace("utm_", "") + "=" + a[k])
    .join(" | ");
  if (utm) meta.traffic_utm = utm.slice(0, 480);
  const clicks = [a.gclid ? "gclid" : "", a.fbclid ? "fbclid" : ""].filter(Boolean).join(",");
  if (clicks) meta.traffic_click_ids = clicks;
  return meta;
}

// ---------- client-side ----------

function readStored(): TrafficAttribution | null {
  try {
    const raw = sessionStorage.getItem(TRAFFIC_STORAGE_KEY);
    return raw ? sanitizeTrafficAttribution(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function snapshotFromLocation(): { snap: Omit<TrafficAttribution, "source">; hasCampaignParams: boolean } {
  const params = new URLSearchParams(window.location.search);
  const snap: Omit<TrafficAttribution, "source"> = {};
  let hasCampaignParams = false;

  for (const key of UTM_KEYS) {
    const value = clean(params.get(key) || "", 120);
    if (value) {
      snap[key] = value;
      hasCampaignParams = true;
    }
  }
  if (params.get("gclid") || params.get("wbraid") || params.get("gbraid")) {
    snap.gclid = true;
    hasCampaignParams = true;
  }
  if (params.get("fbclid")) {
    snap.fbclid = true;
    hasCampaignParams = true;
  }
  const refHost = hostFromReferrer(document.referrer || "");
  if (refHost && !isSelfHost(refHost)) snap.referrer = refHost;
  snap.landing = window.location.pathname || "/";
  return { snap, hasCampaignParams };
}

function campaignSignature(a: Omit<TrafficAttribution, "source">): string {
  return JSON.stringify([
    a.utm_source || "",
    a.utm_medium || "",
    a.utm_campaign || "",
    a.utm_term || "",
    !!a.gclid,
    !!a.fbclid,
  ]);
}

/**
 * First touch: remember the entry page, referrer and campaign params for this tab.
 * Updated only when a new/different utm_* or click id (gclid/fbclid) appears in the URL.
 */
export function captureTrafficSource(): void {
  if (typeof window === "undefined") return;
  try {
    const stored = readStored();
    const { snap, hasCampaignParams } = snapshotFromLocation();
    if (stored) {
      if (!hasCampaignParams) return;
      if (campaignSignature(stored) === campaignSignature(snap)) return;
      // New campaign click: keep the original external referrer only if the new URL has none.
      if (!snap.referrer && stored.referrer) snap.referrer = stored.referrer;
    }
    const attribution = sanitizeTrafficAttribution(snap);
    if (attribution) sessionStorage.setItem(TRAFFIC_STORAGE_KEY, JSON.stringify(attribution));
  } catch {
    // sessionStorage blocked – attribution is optional
  }
}

export function getTrafficAttribution(): TrafficAttribution | null {
  if (typeof window === "undefined") return null;
  const stored = readStored();
  if (stored) return stored;
  try {
    const { snap } = snapshotFromLocation();
    return sanitizeTrafficAttribution(snap);
  } catch {
    return null;
  }
}
