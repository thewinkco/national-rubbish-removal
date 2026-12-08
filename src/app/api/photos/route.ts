// /upload-photos → GoHighLevel. The customer's email comes from the link GHL sends them, so the photos land on
// their existing contact: matched by email (upsert), tagged, noted, and copied into the "Job Photos" file field,
// and their marketing-pipeline opportunity moves to the "Image Uploaded" stage.
// Uses the same environment variables as /api/lead.

import { attachMedia, ghl, ghlEnv, parseMedia } from "@/lib/ghl";
import { cleanEmail, validateEmail } from "@/lib/validate";

export const maxDuration = 120;

const MAX_PHOTOS = 10;

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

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

  const email = cleanEmail(str("email", 254));
  if (validateEmail(email, true)) return json(422, { ok: false, error: "Invalid email" });

  const photos = parseMedia(input.photos, MAX_PHOTOS);
  if (!photos.length) return json(422, { ok: false, error: "No photos", fields: { photos: "Add at least one photo." } });

  // 1. Find the customer's contact by email (or create one if the link was forwarded).
  const up = await ghl(cfg.token, "POST", "/contacts/upsert", { locationId: cfg.locationId, email });
  const contactId: string | undefined = up.data?.contact?.id;
  if (!up.ok || !contactId) {
    console.error("GHL upsert failed", up.status, JSON.stringify(up.data));
    return json(502, { ok: false, error: "CRM unavailable" });
  }

  // 2. Tag, so a workflow can alert the team or move the opportunity on.
  await ghl(cfg.token, "POST", `/contacts/${contactId}/tags`, { tags: ["photos-uploaded"] });

  // 3. Note with the links, in case a file can't be attached.
  const lines = [
    `Customer uploaded ${photos.length} photo${photos.length === 1 ? "" : "s"}/video${photos.length === 1 ? "" : "s"}`,
    "",
    ...photos.map((p) => p.url),
  ];
  await ghl(cfg.token, "POST", `/contacts/${contactId}/notes`, { body: lines.join("\n") });

  // 4. Copy them into the "Job Photos" file field.
  const attached = await attachMedia(cfg, contactId, photos);

  // 5. Move the contact's open opportunity in the marketing pipeline to "Image Uploaded".
  const opportunity = await moveToImageUploaded(cfg, contactId, up.data?.contact);

  return json(200, { ok: true, attached, opportunity });
}

// The stage is found by name, so renaming or reordering other stages in GHL doesn't break this.
const IMAGE_STAGE = /image.*upload|photo.*upload/i;

async function moveToImageUploaded(
  cfg: ReturnType<typeof ghlEnv>,
  contactId: string,
  contact: { firstName?: string; lastName?: string; email?: string } | undefined,
): Promise<"moved" | "created" | "unchanged" | null> {
  if (!cfg.pipelineId) return null;
  const p = await ghl(cfg.token, "GET", `/opportunities/pipelines?locationId=${cfg.locationId}`);
  const stages: { id: string; name: string }[] =
    p.data?.pipelines?.find((pl: { id: string }) => pl.id === cfg.pipelineId)?.stages ?? [];
  const target = stages.findIndex((s) => IMAGE_STAGE.test(s.name));
  if (target < 0) {
    console.error("GHL: no 'Image Uploaded' stage in the marketing pipeline");
    return null;
  }
  const stageId = stages[target].id;

  const q = new URLSearchParams({ location_id: cfg.locationId, contact_id: contactId, pipeline_id: cfg.pipelineId, status: "open", limit: "1" });
  const found = await ghl(cfg.token, "GET", `/opportunities/search?${q}`);
  const opp: { id: string; pipelineStageId: string } | undefined = found.data?.opportunities?.[0];

  if (opp) {
    // Only move forward: an opportunity already at "Contacted", "Proposal Sent" etc. stays where it is.
    const current = stages.findIndex((s) => s.id === opp.pipelineStageId);
    if (current >= target) return "unchanged";
    const r = await ghl(cfg.token, "PUT", `/opportunities/${opp.id}`, { pipelineId: cfg.pipelineId, pipelineStageId: stageId });
    if (!r.ok) console.error("GHL opportunity move failed", r.status, JSON.stringify(r.data));
    return r.ok ? "moved" : null;
  }

  // No open opportunity yet (e.g. the link went to someone who never filled in the quote form): open one.
  const name = [contact?.firstName, contact?.lastName].filter(Boolean).join(" ") || contact?.email || "Customer";
  const r = await ghl(cfg.token, "POST", "/opportunities/", {
    locationId: cfg.locationId,
    pipelineId: cfg.pipelineId,
    pipelineStageId: stageId,
    contactId,
    name: `${name} – Photos uploaded`,
    status: "open",
    source: "Photo upload page",
  });
  if (!r.ok) console.error("GHL opportunity failed", r.status, JSON.stringify(r.data));
  return r.ok ? "created" : null;
}
