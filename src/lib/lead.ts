"use client";

import { SITE } from "@/content/site";

// Ad click IDs and UTM tags, captured from the landing URL so the CRM knows which ad a lead came from.
const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid"] as const;
const STORE = "nrr_attribution";

export type Attribution = Partial<Record<(typeof KEYS)[number] | "landing" | "referrer", string>>;

/** Call once on page load. Keeps the first ad click of the visit, even if the visitor clicks around before submitting. */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const fresh: Attribution = {};
  for (const k of KEYS) {
    const v = params.get(k);
    if (v) fresh[k] = v.slice(0, 200);
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "null") as Attribution | null;
    if (saved && !Object.keys(fresh).length) return saved;
    const next: Attribution = { ...fresh, landing: window.location.pathname, referrer: document.referrer.slice(0, 200) };
    sessionStorage.setItem(STORE, JSON.stringify(next));
    return next;
  } catch {
    return { ...fresh, landing: window.location.pathname };
  }
}

/**
 * Sends a lead to the Google Sheet backup and GoHighLevel (/api/lead) side by side.
 * Resolves if either one lands; throws only when both fail.
 */
export async function sendLead(payload: Record<string, unknown>, honeypot = "") {
  const [sheet, crm] = await Promise.allSettled([
    fetch(SITE.leadEndpoint, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=UTF-8" },
      body: JSON.stringify(payload),
    }),
    fetch(SITE.crmEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, company: honeypot }),
      keepalive: true,
    }).then((r) => {
      if (!r.ok) throw new Error(`CRM ${r.status}`);
    }),
  ]);
  if (sheet.status === "rejected" && crm.status === "rejected") throw new Error("Lead not delivered");
}
