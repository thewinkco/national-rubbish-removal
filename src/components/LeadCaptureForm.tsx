"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Camera, CircleNotch, Lock, X } from "@phosphor-icons/react/ssr";
import { JOB_TYPES, SITE, VOLUMES, formatQuote, quoteFor, type JobType, type VolumeId } from "@/content/site";
import { captureAttribution, sendLead } from "@/lib/lead";
import { track } from "@/lib/track";
import { cleanEmail, cleanName, validateEmail, validateName, validatePhone } from "@/lib/validate";

type Photo = { url: string; name: string; type: "image" | "video" };

const SIZES = VOLUMES.filter((v) => ["single", "1", "2", "4", "8"].includes(v.id));
export const THANK_YOU_PATH = "/get-quote/thank-you";

async function uploadToCloudinary(file: File): Promise<Photo> {
  const body = new FormData();
  body.append("file", file);
  body.append("upload_preset", SITE.cloudinaryPreset);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${SITE.cloudinaryCloud}/auto/upload`, { method: "POST", body });
  const json = await res.json();
  if (!res.ok) throw new Error(json?.error?.message || "Upload failed. Please try again.");
  return { url: json.secure_url, name: file.name, type: json.resource_type === "video" ? "video" : "image" };
}

/**
 * One-screen lead form for paid ads: three taps and three fields. Leads go to GoHighLevel (contact, note, photos,
 * opportunity) with the ad's UTM tags and click ID, then the visitor lands on the thank-you page, which is the
 * conversion URL for Google Ads and Meta.
 */
export function LeadCaptureForm({ formName = "ads_landing" }: { formName?: string }) {
  const router = useRouter();
  const [service, setService] = useState<JobType | "">("");
  const [size, setSize] = useState<VolumeId | "">("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const started = useRef(false);

  useEffect(() => {
    captureAttribution();
    const params = new URLSearchParams(window.location.search);
    const qService = params.get("service") as JobType | null;
    if (qService && JOB_TYPES.some((j) => j.id === qService)) setService(qService);
  }, []);

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    track("quote_form_start", { form_name: formName, page: window.location.pathname });
  };

  const estimate = service && size ? quoteFor(service, size) : null;

  // Email is required here: GHL uses it for the written quote and follow-ups. Set to false to make it optional.
  const EMAIL_REQUIRED = true;
  const checkField = (k: "name" | "phone" | "email" | "location", v: string) =>
    k === "name" ? validateName(v)
    : k === "phone" ? validatePhone(v)
    : k === "email" ? validateEmail(v, EMAIL_REQUIRED)
    : v.trim().length < 2 ? "Which suburb are we coming to?" : "";

  // Check a field when the visitor leaves it, and clear its error as soon as they fix it.
  const onBlurField = (k: "name" | "phone" | "email" | "location") => (e: { currentTarget: HTMLInputElement }) => {
    const v = e.currentTarget.value;
    if (!v.trim()) return; // don't nag about empty fields until they press submit
    setErrors((er) => ({ ...er, [k]: checkField(k, v) }));
  };
  const onChangeField = (k: "name" | "phone" | "email" | "location") => (e: { currentTarget: HTMLInputElement }) => {
    const v = e.currentTarget.value;
    if (errors[k] && !checkField(k, v)) setErrors((er) => ({ ...er, [k]: "" }));
  };
  const fieldProps = (k: "name" | "phone" | "email" | "location") => ({
    onBlur: onBlurField(k),
    onChange: onChangeField(k),
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `lc-${k}-error` : undefined,
  });
  const fieldError = (k: string) =>
    errors[k] ? <p id={`lc-${k}-error`} role="alert" className="mt-1 text-sm text-red-600">{errors[k]}</p> : null;

  const onFiles = async (files: FileList | null) => {
    if (!files?.length) return;
    markStarted();
    setUploading(true);
    setErrors((e) => ({ ...e, photos: "" }));
    try {
      const uploaded = await Promise.all(Array.from(files).slice(0, 6).map(uploadToCloudinary));
      setPhotos((p) => [...p, ...uploaded].slice(0, 6));
    } catch (err) {
      setErrors((e) => ({ ...e, photos: err instanceof Error ? err.message : "Upload failed." }));
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "").trim();
    const data = {
      name: cleanName(get("name")),
      phone: get("phone"),
      email: cleanEmail(get("email")),
      location: get("location"),
      message: get("message"),
    };

    const errs: Record<string, string> = {};
    if (!service) errs.service = "Pick what needs to go.";
    for (const k of ["name", "phone", "email", "location"] as const) {
      const msg = checkField(k, data[k]);
      if (msg) errs[k] = msg;
    }
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`lc-${Object.keys(errs)[0]}`)?.focus();
      return;
    }

    setStatus("loading");
    const job = JOB_TYPES.find((j) => j.id === service);
    const sizeLabel = VOLUMES.find((v) => v.id === size)?.label ?? "";
    const payload = {
      ...data,
      preferredDate: "",
      preferredTime: "",
      services: job ? [{ id: job.id, label: job.label }] : [],
      size: sizeLabel,
      photos,
      estimate: estimate ? formatQuote(estimate) : "",
      page: window.location.pathname,
      context: "Ads landing page",
      formName,
      attribution: captureAttribution(),
    };

    try {
      await sendLead(payload, get("company"));
      track("quote_form_submit", { form_name: formName, services: service, size: sizeLabel, page: window.location.pathname });
      track("generate_lead", { form_name: formName, value: estimate?.low ?? 0, currency: "AUD" });
      router.push(THANK_YOU_PATH);
    } catch {
      setStatus("error");
    }
  };

  const chip = (active: boolean) =>
    `rounded-xl border px-3 py-2.5 text-left transition ${active ? "border-brand bg-brand-50 ring-2 ring-brand/20" : "border-line bg-white hover:border-ink-600/30"}`;

  return (
    <form onSubmit={onSubmit} onFocus={markStarted} noValidate className="card space-y-5 p-5 sm:p-7" aria-labelledby="lc-title">
      <div>
        <h2 id="lc-title" className="font-display text-2xl text-ink-800">Get your free fixed price</h2>
        <p className="mt-1 text-sm text-muted">Takes 30 seconds. We&apos;ll call or text you shortly with your price.</p>
      </div>

      {/* Honeypot: hidden from people, filled by bots; the CRM endpoint drops those submissions. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-px w-px opacity-0" />

      <fieldset>
        <legend className="label">1. What needs to go?</legend>
        <div id="lc-service" tabIndex={-1} role="radiogroup" aria-label="Type of job" className="grid grid-cols-2 gap-2 outline-none">
          {JOB_TYPES.map((j) => (
            <button
              key={j.id}
              type="button"
              role="radio"
              aria-checked={service === j.id}
              onClick={() => { markStarted(); setService(j.id); setErrors((e) => ({ ...e, service: "" })); }}
              className={chip(service === j.id)}
            >
              <span className="block text-[15px] font-bold text-ink-800">{j.label}</span>
              <span className="block text-[12px] leading-snug text-muted">{j.blurb}</span>
            </button>
          ))}
        </div>
        {errors.service && <p role="alert" className="mt-2 text-sm text-red-600">{errors.service}</p>}
      </fieldset>

      <fieldset>
        <legend className="label">2. Roughly how much? <span className="font-normal text-muted">(optional)</span></legend>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={size === v.id}
              onClick={() => { markStarted(); setSize(size === v.id ? "" : v.id); }}
              className={`rounded-full border px-3.5 py-2 text-[14px] font-semibold transition ${size === v.id ? "border-brand bg-brand text-on-brand" : "border-line bg-white text-ink-700 hover:border-ink-600/30"}`}
            >
              {v.short}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="mt-2 min-h-[1.5rem] text-[14px] text-ink-700">
          {estimate ? (
            <>Estimate: <strong className="text-ink-800">{formatQuote(estimate)}</strong>, confirmed as a fixed price before we lift anything.</>
          ) : (
            <span className="text-muted">Pick a size to see a price estimate.</span>
          )}
        </p>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="label">3. Where do we send your price?</legend>
        <div>
          <label htmlFor="lc-name" className="sr-only">Your name</label>
          <input id="lc-name" name="name" autoComplete="name" autoCapitalize="words" maxLength={60} placeholder="Your name" className="field" {...fieldProps("name")} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="lc-phone" className="sr-only">Mobile number</label>
          <input id="lc-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} placeholder="Mobile number, e.g. 0412 345 678" className="field" {...fieldProps("phone")} />
          {fieldError("phone")}
        </div>
        <div>
          <label htmlFor="lc-email" className="sr-only">Email</label>
          <input id="lc-email" name="email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} maxLength={254} placeholder="Email, for your written quote" className="field" {...fieldProps("email")} />
          {fieldError("email")}
        </div>
        <div>
          <label htmlFor="lc-location" className="sr-only">Suburb</label>
          <input id="lc-location" name="location" autoComplete="address-level2" maxLength={80} placeholder="Suburb, e.g. Bankstown" className="field" {...fieldProps("location")} />
          {fieldError("location")}
        </div>
      </fieldset>

      <div>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line px-4 py-4 text-sm font-semibold text-ink-600 hover:border-brand hover:text-brand-ink">
          {uploading ? <CircleNotch className="h-5 w-5 animate-spin" aria-hidden /> : <Camera className="h-5 w-5" aria-hidden />}
          {uploading ? "Uploading…" : "Add photos for an exact price (optional)"}
          <input type="file" accept="image/*,video/*" multiple className="sr-only" onChange={(e) => onFiles(e.target.files)} disabled={uploading} />
        </label>
        {errors.photos && <p role="alert" className="mt-1 text-sm text-red-600">{errors.photos}</p>}
        {photos.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-2">
            {photos.map((p, i) => (
              <li key={p.url} className="flex items-center gap-1 rounded-full bg-mist py-1 pl-3 pr-1 text-xs">
                <span className="max-w-[10rem] truncate">{p.name}</span>
                <button type="button" aria-label={`Remove ${p.name}`} onClick={() => setPhotos((ph) => ph.filter((_, j) => j !== i))} className="rounded-full p-1 hover:bg-line">
                  <X className="h-3 w-3" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <details className="group">
        <summary className="cursor-pointer text-sm font-semibold text-ink-600 hover:text-ink-800">+ Add a note (stairs, parking, items)</summary>
        <label htmlFor="lc-message" className="sr-only">Note</label>
        <textarea id="lc-message" name="message" rows={3} maxLength={1000} placeholder="Stairs, parking, access, specific items…" className="field mt-2" />
      </details>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          Something went wrong sending your request. Please call {SITE.phone} and we&apos;ll sort it straight away.
        </p>
      )}

      <button type="submit" disabled={status === "loading" || uploading} className="btn-primary w-full text-[17px]">
        {status === "loading" ? <CircleNotch className="h-5 w-5 animate-spin" aria-hidden /> : null}
        Get My Free Quote <ArrowRight className="h-4 w-4" aria-hidden />
      </button>
      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-muted">
        <Lock className="h-3.5 w-3.5" aria-hidden /> No obligation. We never share your details.
      </p>
    </form>
  );
}
