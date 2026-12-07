import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle, Phone } from "@phosphor-icons/react/ssr";
import { LandingFooter, LandingHeader } from "@/components/LandingChrome";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { CallLink } from "@/components/ContactLinks";
import { GoogleIcon, Stars } from "@/components/icons";
import { GOOGLE_RATING, REVIEWS, SITE, formatPrice, quoteFor } from "@/content/site";

// Standalone landing page for Google and Meta ads. Kept out of search results and the sitemap so it never
// competes with the service pages; ads send traffic here with UTM tags, e.g.
// /get-quote?utm_source=facebook&utm_medium=paid&utm_campaign=december&service=green-waste-removal
const FROM = formatPrice(quoteFor("residential-rubbish-removal", "single").low);

export const metadata: Metadata = {
  title: { absolute: `Free Rubbish Removal Quote Sydney | From ${FROM} | ${SITE.name}` },
  description: `Same day rubbish removal across Sydney. We lift, load and sweep up. Fixed price before we start, from ${FROM}. Get your free quote in 30 seconds.`,
  robots: { index: false, follow: false },
  alternates: { canonical: "/get-quote" },
};

const POINTS = [
  "Same day pickup when you book before 1pm",
  "Fixed price agreed before we lift anything",
  "We do all the lifting, loading and sweep-up",
  `Up to ${SITE.recycleRate} recycled or donated`,
];

const STEPS = [
  { title: "Tell us what's going", text: "Tap the job type, add a photo if you can. It takes 30 seconds." },
  { title: "Get a fixed price", text: "We call or text you with a price. No surprises on the day." },
  { title: "We clear it", text: "Two-person crew, licensed and insured. Point at it and it's gone." },
];

const reviews = REVIEWS.filter((r) => r.pull).slice(0, 3);

export default function FreeQuotePage() {
  return (
    <>
      <LandingHeader />

      <section className="grain relative border-b border-line bg-paper pb-14 pt-8 lg:pb-20 lg:pt-14">
        <div className="container-x grid items-start gap-8 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-14">
          <div className="lg:pt-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-ink-700 shadow-sm ring-1 ring-line">
              <GoogleIcon className="h-4 w-4" />
              {GOOGLE_RATING.score} <Stars className="h-3 w-3" /> {GOOGLE_RATING.count} Google reviews
            </p>
            <h1 className="h-display mt-5 text-4xl leading-[1.05] text-ink-800 sm:text-5xl lg:text-6xl">
              You point. We lift. It&apos;s gone.
            </h1>
            <p className="mt-4 max-w-xl text-lg text-ink-600 sm:text-xl">
              Household junk, garden waste, renovation rubbish and business clean-outs across Sydney. Tell us what needs to go and get your price in minutes.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[15px] text-ink-700">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-good" weight="fill" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-7 hidden lg:block">
              <Image
                src="/images/home/rubbish-removal-crew-loading-truck-sydney.webp"
                alt="National Rubbish Removal crew loading household rubbish into the truck in Sydney"
                width={1200}
                height={800}
                priority
                className="aspect-[3/2] w-full max-w-xl rounded-3xl object-cover shadow-lift"
              />
            </div>
          </div>

          <div id="quote" className="scroll-mt-6">
            <LeadCaptureForm />
            <p className="mt-4 text-center text-sm text-ink-600">
              Prefer to talk?{" "}
              <CallLink location="landing_form" className="font-semibold text-brand-ink underline">
                Call {SITE.phone}
              </CallLink>
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="container-x">
          <h2 className="h-display text-center text-3xl text-ink-800 sm:text-4xl">How it works</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="card p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand font-bold text-on-brand">{i + 1}</span>
                <h3 className="mt-4 font-display text-xl text-ink-800">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-ink-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-mist/50 py-14 lg:py-20">
        <div className="container-x">
          <h2 className="h-display text-center text-3xl text-ink-800 sm:text-4xl">What Sydney customers say</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="card flex flex-col p-6">
                <Stars className="h-4 w-4" />
                <blockquote className="mt-3 flex-1 text-[15px] text-ink-700">&ldquo;{r.pull}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm">
                  <span className="font-semibold text-ink-800">{r.name}</span>
                  <span className="text-muted"> · {r.tag}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 text-center lg:py-20">
        <div className="container-x">
          <h2 className="h-display text-3xl text-ink-800 sm:text-4xl">Ready to clear it?</h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-ink-600">Get your free fixed price now. No obligation.</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#quote" className="btn-primary">Get My Free Quote</a>
            <CallLink location="landing_bottom" className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden /> {SITE.phone}
            </CallLink>
          </div>
        </div>
      </section>

      <LandingFooter />
    </>
  );
}
