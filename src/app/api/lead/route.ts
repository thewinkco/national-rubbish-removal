// Website quote form → GoHighLevel. Runs on the Node server, so the GHL token never reaches the browser.
// 1. Upsert the contact (matched by phone/email), 2. tag it, 3. add a note with the job details,
// 4. copy the Cloudinary photos/videos into the contact's "Job Photos" file field,
// 5. open an opportunity in the marketing pipeline (unless the contact already has an open one there).
//
// Configured with these settings, read from environment variables or, because Hostinger clears those on every
// deployment, from ~/nrr-secrets.env on the server (see src/lib/ghl.ts). Locally: .env.local.
//   GHL_TOKEN              Private Integration token. Scopes: contacts.write, contacts.readonly, forms.write,
//                          opportunities.readonly, opportunities.write
//   GHL_LOCATION_ID        Settings → Business Profile → Location ID
//   GHL_FILE_FIELD_ID      ID of the contact File Upload field "Job Photos" (optional; photo links still go in the note)
//   GHL_PIPELINE_ID        Pipeline for new website leads (optional)
//   GHL_PIPELINE_STAGE_ID  Stage within that pipeline (optional; defaults to the first stage)

import { attachMedia, ghl, ghlEnv, parseMedia } from "@/lib/ghl";
import { auE164, cleanEmail, cleanName, validateEmail, validateName, validatePhone } from "@/lib/validate";

export const maxDuration = 120;

const TAGS = ["website-lead"];
const OPPORTUNITY_SOURCE = "Website";

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

// Which paid channel a lead came from: click IDs first (set by the ad platforms), then the utm_source tag.
function adChannel(a: Record<string, string>) {
  const src = (a.utm_source ?? "").toLowerCase();
  if (a.gclid || a.gbraid || a.wbraid || /google|adwords/.test(src)) return "Google Ads";
  // fbclid alone is added to any Facebook link click, paid or not.
  if (a.fbclid && !src) return "Facebook";
  if (/facebook|^fb$|instagram|^ig$|meta/.test(src)) return "Facebook Ads";
  if (src && /cpc|paid|ppc|ads?$/.test((a.utm_medium ?? "").toLowerCase())) return `${a.utm_source} Ads`;
  return "";
}

export async function POST(request: Request) {
  const cfg = ghlEnv();
  if (!cfg.token || !cfg.locationId) return json(500, { ok: false, error: "Server not configured" });

  const raw = await request.text();
  if (raw.length > 64 * 1024) return json(413, { ok: false, error: "Too large" });
  let input: Record<string, unknown>;
  try {
    input = JSON.parse(raw);
    if (!input || typeof input !== "object") throw new Error();
  } catch {
    return json(400, { ok: false, error: "Bad request" });
  }

  const str = (k: string, max = 500) => String(input[k] ?? "").trim().slice(0, max);

  // Honeypot: bots fill every field.
  if (str("company")) return json(200, { ok: true });

  // Same checks as the browser forms (src/lib/validate.ts), so a scripted post can't put junk in the CRM.
  const name = cleanName(str("name", 120));
  const phoneRaw = str("phone", 40);
  const email = cleanEmail(str("email", 254));
  const location = str("location", 120);
  const invalid = {
    ...(validateName(name) && { name: validateName(name) }),
    ...(validatePhone(phoneRaw) && { phone: validatePhone(phoneRaw) }),
    ...(validateEmail(email, str("formName", 40) === "ads_landing") && { email: validateEmail(email, true) }),
    ...(location.length < 2 && { location: "Missing suburb" }),
  };
  if (Object.keys(invalid).length) return json(422, { ok: false, error: "Invalid contact details", fields: invalid });
  const phone = auE164(phoneRaw);
  const [firstName, ...rest] = name.split(/\s+/);

  const services = (Array.isArray(input.services) ? input.services : [])
    .map((s) => (s && typeof s === "object" ? String((s as { label?: unknown }).label ?? "").slice(0, 60) : ""))
    .filter(Boolean);

  const photos = parseMedia(input.photos);

  // Ad attribution captured in the browser (UTM tags and click IDs from the landing URL).
  const attrIn = (input.attribution && typeof input.attribution === "object" ? input.attribution : {}) as Record<string, unknown>;
  const attr = Object.fromEntries(
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "fbclid", "landing", "referrer"]
      .map((k) => [k, String(attrIn[k] ?? "").trim().slice(0, 200)])
      .filter(([, v]) => v),
  ) as Record<string, string>;
  const isLanding = str("formName", 40) === "ads_landing";
  const channel = adChannel(attr);

  // 1. Upsert contact. Tags are added separately because upsert would overwrite existing tags.
  const contact = Object.fromEntries(
    Object.entries({
      locationId: cfg.locationId,
      firstName: firstName || name,
      lastName: rest.join(" "),
      name,
      phone,
      email,
      city: location,
      source: isLanding ? `Ads landing page${channel ? ` (${channel})` : ""}` : "Website quote form",
    }).filter(([, v]) => v !== ""),
  );
  const up = await ghl(cfg.token, "POST", "/contacts/upsert", contact);
  const contactId: string | undefined = up.data?.contact?.id;
  if (!up.ok || !contactId) {
    console.error("GHL upsert failed", up.status, JSON.stringify(up.data));
    return json(502, { ok: false, error: "CRM unavailable" });
  }

  // 2. Tags.
  await ghl(cfg.token, "POST", `/contacts/${contactId}/tags`, {
    tags: [
      ...TAGS,
      ...services.map((s) => `service: ${s.toLowerCase()}`),
      ...(isLanding ? ["ads-landing-lead"] : []),
      ...(channel ? [`channel: ${channel.toLowerCase()}`] : []),
      ...(attr.utm_campaign ? [`campaign: ${attr.utm_campaign.toLowerCase().slice(0, 60)}`] : []),
    ],
  });

  // 3. Note with everything the crew needs to quote.
  const preferred = `${str("preferredDate", 20)} ${str("preferredTime", 40)}`.trim();
  const lines = [
    isLanding ? "Ads landing page quote request" : "Website quote request",
    `Service: ${services.length ? services.join(", ") : "—"}`,
    `Load size: ${str("size", 60) || "—"}`,
    `Online estimate: ${str("estimate", 60) || "—"}`,
    `Suburb: ${location}`,
    `Preferred: ${preferred || "—"}`,
    `Message: ${str("message", 2000) || "—"}`,
    `Page: ${str("page", 200)}`,
  ];
  if (channel || Object.keys(attr).some((k) => k !== "landing" && k !== "referrer")) {
    lines.push("", `Ad source: ${channel || "—"}`, ...Object.entries(attr).map(([k, v]) => `${k}: ${v}`));
  }
  if (photos.length) lines.push("", "Photos/videos:", ...photos.map((p) => p.url));
  await ghl(cfg.token, "POST", `/contacts/${contactId}/notes`, { body: lines.join("\n") });

  // 4. Copy the photos/videos into the "Job Photos" file field.
  const attached = await attachMedia(cfg, contactId, photos);

  // 5. Opportunity, skipped if the contact already has an open one in this pipeline.
  let opportunity: "created" | "existing" | null = null;
  if (cfg.pipelineId) {
    const q = new URLSearchParams({ location_id: cfg.locationId, contact_id: contactId, pipeline_id: cfg.pipelineId, status: "open", limit: "1" });
    const found = await ghl(cfg.token, "GET", `/opportunities/search?${q}`);
    if (found.data?.opportunities?.[0]?.id) {
      opportunity = "existing";
    } else {
      const low = str("estimate", 60).match(/\d[\d,]*/)?.[0];
      const value = low ? Number(low.replace(/,/g, "")) : 0;
      const opp = await ghl(cfg.token, "POST", "/opportunities/", {
        locationId: cfg.locationId,
        pipelineId: cfg.pipelineId,
        ...(cfg.stageId && { pipelineStageId: cfg.stageId }),
        contactId,
        name: `${name} – ${services.length ? services.join(", ") : "Rubbish removal"} (${location})`,
        status: "open",
        // "Website" for organic form leads (as agreed), the ad platform for paid clicks, so ad leads can be filtered.
        source: channel || OPPORTUNITY_SOURCE,
        ...(value > 0 && { monetaryValue: value }),
      });
      if (opp.ok) opportunity = "created";
      else console.error("GHL opportunity failed", opp.status, JSON.stringify(opp.data));
    }
  }

  return json(200, { ok: true, attached, opportunity });
}
