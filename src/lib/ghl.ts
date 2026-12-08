// GoHighLevel helpers shared by the API routes (server only: they use the GHL token).
import { randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SITE } from "@/content/site";

const GHL = "https://services.leadconnectorhq.com";

export type Media = { url: string; name: string; type: "image" | "video" };

// Hostinger clears the app's environment variables on every deployment, so the settings can also live in a
// plain KEY=value file in the hosting account's home folder, outside the deployed site (never in Git):
//   ~/nrr-secrets.env   (or the path in NRR_SECRETS_FILE)
// Environment variables win when both are set. The file is re-read until it is found, so no restart is needed.
let secrets: Record<string, string> | null = null;
function secretsFile() {
  if (secrets) return secrets;
  const file = process.env.NRR_SECRETS_FILE || path.join(os.homedir(), "nrr-secrets.env");
  try {
    const text = fs.readFileSync(file, "utf8");
    secrets = Object.fromEntries(
      text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l && !l.startsWith("#") && l.includes("="))
        .map((l) => {
          const i = l.indexOf("=");
          return [l.slice(0, i).trim().replace(/^export\s+/, ""), l.slice(i + 1).trim().replace(/^(["'])(.*)\1$/, "$2")];
        }),
    );
    return secrets;
  } catch {
    return {};
  }
}

const setting = (key: string) => process.env[key] || secretsFile()[key] || "";

export const ghlEnv = () => ({
  token: setting("GHL_TOKEN"),
  locationId: setting("GHL_LOCATION_ID"),
  fileFieldId: setting("GHL_FILE_FIELD_ID"),
  pipelineId: setting("GHL_PIPELINE_ID"),
  stageId: setting("GHL_PIPELINE_STAGE_ID"),
});

export async function ghl(token: string, method: string, path: string, body?: unknown) {
  const headers: Record<string, string> = { Authorization: `Bearer ${token}`, Version: "2021-07-28", Accept: "application/json" };
  let payload: BodyInit | undefined;
  if (body instanceof FormData) payload = body;
  else if (body !== undefined) {
    headers["Content-Type"] = "application/json";
    payload = JSON.stringify(body);
  }
  const res = await fetch(`${GHL}${path}`, { method, headers, body: payload, signal: AbortSignal.timeout(60_000) });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

/** Photos/videos posted by the browser, keeping only uploads from our own Cloudinary account (so the server never fetches arbitrary URLs). */
export function parseMedia(input: unknown, max = 6): Media[] {
  const cloudPrefix = `https://res.cloudinary.com/${SITE.cloudinaryCloud}/`;
  return (Array.isArray(input) ? input : []).slice(0, max).flatMap((p) => {
    const o = (p ?? {}) as { url?: unknown; name?: unknown; type?: unknown };
    const url = String(o.url ?? "");
    if (!url.startsWith(cloudPrefix)) return [];
    return [{ url, name: String(o.name ?? "photo").slice(0, 120), type: o.type === "video" ? "video" : "image" } as Media];
  });
}

/**
 * Copies media into the contact's File Upload field ("Job Photos"). GHL accepts JPG/PNG/GIF/MP4 (not WebP/HEIC),
 * so Cloudinary is asked for a JPG (or MP4) copy, capped in size. Returns how many files were attached.
 */
export async function attachMedia(cfg: ReturnType<typeof ghlEnv>, contactId: string, media: Media[]) {
  if (!cfg.fileFieldId || !media.length) return 0;
  let attached = 0;
  const form = new FormData();
  await Promise.all(
    media.map(async (p, i) => {
      const isVideo = p.type === "video";
      const transform = isVideo ? "f_mp4,q_auto,w_1280,c_limit" : "f_jpg,q_auto,w_2000,c_limit";
      const ext = isVideo ? "mp4" : "jpg";
      const url = p.url.replace("/upload/", `/upload/${transform}/`).replace(/\.[a-z0-9]+$/i, `.${ext}`);
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(60_000) });
        if (!res.ok) return;
        const buf = await res.arrayBuffer();
        if (!buf.byteLength || buf.byteLength > 45 * 1024 * 1024) return;
        const base = p.name.replace(/\.[^.]+$/, "") || `photo-${i + 1}`;
        form.append(`${cfg.fileFieldId}_${randomUUID()}`, new Blob([buf], { type: isVideo ? "video/mp4" : "image/jpeg" }), `${base}.${ext}`);
        attached++;
      } catch {
        // Skip media Cloudinary can't deliver; the link is still in the note.
      }
    }),
  );
  if (!attached) return 0;
  const q = new URLSearchParams({ contactId, locationId: cfg.locationId });
  const r = await ghl(cfg.token, "POST", `/forms/upload-custom-files?${q}`, form);
  if (!r.ok) {
    console.error("GHL file upload failed", r.status, JSON.stringify(r.data));
    return 0;
  }
  return attached;
}
