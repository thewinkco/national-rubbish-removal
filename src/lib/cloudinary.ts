// Browser uploads straight to Cloudinary (unsigned preset), so large photos and videos never pass through our server.
import { SITE } from "@/content/site";

export type UploadedMedia = { url: string; name: string; type: "image" | "video" };

export async function uploadToCloudinary(file: File): Promise<UploadedMedia> {
  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", SITE.cloudinaryPreset);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${SITE.cloudinaryCloud}/auto/upload`, { method: "POST", body });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error?.message || "Upload failed. Please try again.");
  return { url: json.secure_url, name: file.name, type: json.resource_type === "video" ? "video" : "image" };
}

/** Small square preview of an uploaded photo, or the first frame of a video. */
export const thumbnail = (m: UploadedMedia, size = 240) =>
  m.url.replace("/upload/", `/upload/c_fill,w_${size},h_${size},q_auto/`).replace(/\.[a-z0-9]+$/i, ".jpg");
