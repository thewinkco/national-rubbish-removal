"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Camera, CircleNotch, Lock, UploadSimple, X } from "@phosphor-icons/react/ssr";
import { SITE } from "@/content/site";
import { thumbnail, uploadToCloudinary, type UploadedMedia } from "@/lib/cloudinary";
import { track } from "@/lib/track";
import { cleanEmail, validateEmail } from "@/lib/validate";

const MAX_PHOTOS = 10;
export const PHOTOS_THANK_YOU_PATH = "/upload-photos/thank-you";

/**
 * Photo upload for existing customers. GHL sends them a link with their email in the URL:
 * /upload-photos?email={{contact.email}}
 * With a valid email in the link only the upload box shows; without one, the customer types their email too.
 */
export function PhotoUploadForm({ email }: { email: string }) {
  const router = useRouter();
  const [photos, setPhotos] = useState<UploadedMedia[]>([]);
  const [uploading, setUploading] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");
  // Email from the link is used as-is and never shown; without one, ask for it.
  const askEmail = !email || !!validateEmail(email);
  const [typedEmail, setTypedEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [dragging, setDragging] = useState(false);

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    // Dropped files skip the picker's accept filter, so check the type here.
    const media = Array.from(files).filter((f) => /^(image|video)\//.test(f.type));
    if (!media.length) return setError("Please add photos or videos only.");
    const list = media.slice(0, Math.max(MAX_PHOTOS - photos.length, 0));
    if (!list.length) return setError(`You can send up to ${MAX_PHOTOS} photos.`);
    setError("");
    setUploading(list.length);
    const results = await Promise.allSettled(list.map(uploadToCloudinary));
    const ok = results.flatMap((r) => (r.status === "fulfilled" ? [r.value] : []));
    setPhotos((p) => [...p, ...ok].slice(0, MAX_PHOTOS));
    if (ok.length < list.length) setError("Some files didn't upload. Please try them again.");
    setUploading(0);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const finalEmail = cleanEmail(askEmail ? typedEmail : email);
    const emailErr = askEmail ? validateEmail(finalEmail, true) : "";
    setEmailError(emailErr);
    if (!photos.length) setError("Add at least one photo.");
    if (emailErr) return document.getElementById("pu-email")?.focus();
    if (!photos.length) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/photos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: finalEmail, photos, company: String(new FormData(e.currentTarget).get("company") ?? "") }),
      });
      if (!res.ok) throw new Error();
      track("photos_uploaded", { count: photos.length });
      router.push(PHOTOS_THANK_YOU_PATH);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-5 p-5 sm:p-7" aria-labelledby="pu-title">
      <div>
        <h1 id="pu-title" className="font-display text-3xl text-ink-800">Send us your photos</h1>
        <p className="mt-1.5 text-[15px] text-ink-600">
          A few clear photos of everything that needs to go help us give you an exact price.
        </p>
      </div>

      <>
          {askEmail && (
            <div>
              <label htmlFor="pu-email" className="label">Your email</label>
              <input
                id="pu-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={254}
                value={typedEmail}
                onChange={(e) => { setTypedEmail(e.target.value); if (emailError) setEmailError(""); }}
                onBlur={(e) => e.target.value.trim() && setEmailError(validateEmail(e.target.value, true))}
                placeholder="Email"
                className="field"
                aria-invalid={!!emailError}
              />
              {emailError && <p role="alert" className="mt-1 text-sm text-red-600">{emailError}</p>}
            </div>
          )}

          {/* Honeypot: hidden from people, filled by bots. */}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />

          <div>
            <label
              onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = "copy"; if (!dragging) setDragging(true); }}
              onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false); }}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                if (!uploading) onFiles(e.dataTransfer.files);
              }}
              className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-10 text-center transition hover:border-brand focus-within:border-brand ${dragging ? "border-brand bg-brand-50" : "border-line"}`}
            >
              {uploading ? <CircleNotch className="h-8 w-8 animate-spin text-brand" aria-hidden /> : <Camera className="h-8 w-8 text-brand" aria-hidden />}
              <span className="text-[16px] font-bold text-ink-800">
                {uploading ? (
                  `Uploading ${uploading} file${uploading === 1 ? "" : "s"}…`
                ) : dragging ? (
                  "Drop your photos here"
                ) : (
                  <>
                    <span className="sm:hidden">{photos.length ? "Add more photos" : "Tap to add photos"}</span>
                    <span className="hidden sm:inline">{photos.length ? "Add more: click or drag photos here" : "Click to add or drag photos here"}</span>
                  </>
                )}
              </span>
              <span className="text-sm text-muted">Photos or short videos, up to {MAX_PHOTOS}</span>
              <input
                type="file"
                accept="image/*,video/*"
                multiple
                className="sr-only"
                disabled={!!uploading || photos.length >= MAX_PHOTOS}
                onChange={(e) => { onFiles(e.target.files); e.target.value = ""; }}
              />
            </label>
            {error && <p role="alert" className="mt-1 text-sm text-red-600">{error}</p>}

            {photos.length > 0 && (
              <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {photos.map((p, i) => (
                  <li key={p.url} className="relative aspect-square overflow-hidden rounded-xl bg-mist">
                    {/* eslint-disable-next-line @next/next/no-img-element -- Cloudinary already serves a resized thumbnail */}
                    <img src={thumbnail(p)} alt={p.name} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      aria-label={`Remove ${p.name}`}
                      onClick={() => setPhotos((ph) => ph.filter((_, j) => j !== i))}
                      className="absolute right-1 top-1 rounded-full bg-white/90 p-1 shadow"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {status === "error" && (
            <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
              Something went wrong sending your photos. Please try again, or WhatsApp them to {SITE.phone}.
            </p>
          )}

          <button type="submit" disabled={status === "loading" || !!uploading} className="btn-primary w-full text-[17px]">
            {status === "loading" ? <CircleNotch className="h-5 w-5 animate-spin" aria-hidden /> : <UploadSimple className="h-5 w-5" aria-hidden />}
            Send My Photos
          </button>
          <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted">
            <Lock className="h-3.5 w-3.5" aria-hidden /> Your photos are only used to price your job.
          </p>
      </>
    </form>
  );
}
