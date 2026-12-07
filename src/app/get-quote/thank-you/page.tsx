import type { Metadata } from "next";
import { CheckCircle, Phone } from "@phosphor-icons/react/ssr";
import { LandingFooter, LandingHeader } from "@/components/LandingChrome";
import { CallLink, WhatsAppLink } from "@/components/ContactLinks";
import { WhatsAppIcon } from "@/components/icons";
import { Mascot } from "@/components/Mascot";
import { SITE } from "@/content/site";

// Shown after a lead is sent from /get-quote. Use this URL as the conversion page in Google Ads and Meta.
export const metadata: Metadata = {
  title: { absolute: `Thanks, we've got your request | ${SITE.name}` },
  description: "Your rubbish removal quote request has been received.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <LandingHeader />
      <section className="bg-paper py-14 lg:py-20">
        <div className="container-x max-w-2xl text-center">
          <div className="relative mx-auto h-[160px] w-[160px]">
            <span className="absolute inset-x-3 bottom-0 top-6 rounded-full bg-brand-50" aria-hidden />
            <Mascot pose="thumbs-up" decorative sizes="160px" className="relative mx-auto h-[160px] w-auto" />
            <CheckCircle className="absolute -right-1 bottom-2 h-11 w-11 rounded-full bg-white text-good" weight="fill" aria-hidden />
          </div>
          <h1 className="h-display mt-6 text-4xl text-ink-800 sm:text-5xl">Done. You&apos;re in the queue.</h1>
          <p className="mx-auto mt-4 max-w-lg text-lg text-ink-600">
            We&apos;ve got your details and will call or text you shortly with your fixed price and a pickup time.
          </p>
          <p className="mx-auto mt-6 max-w-lg rounded-2xl bg-brand-50 p-4 text-[15px] text-ink-700">
            <strong>Want it sorted faster?</strong> Call us now, or WhatsApp a few photos and we&apos;ll price it straight away.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CallLink location="thank_you" className="btn-primary">
              <Phone className="h-4 w-4" aria-hidden /> Call {SITE.phone}
            </CallLink>
            <WhatsAppLink location="thank_you" className="btn-outline">
              <WhatsAppIcon className="h-4 w-4 text-[#1f9d55]" /> WhatsApp photos
            </WhatsAppLink>
          </div>
        </div>
      </section>
      <LandingFooter />
    </>
  );
}
