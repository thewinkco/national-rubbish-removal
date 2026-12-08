import type { Metadata } from "next";
import { CheckCircle, Phone } from "@phosphor-icons/react/ssr";
import { LandingFooter, LandingHeader } from "@/components/LandingChrome";
import { CallLink } from "@/components/ContactLinks";
import { Mascot } from "@/components/Mascot";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: `Thanks, we've got your photos | ${SITE.name}` },
  description: "Your photos have been received.",
  robots: { index: false, follow: false },
};

export default function PhotosThankYouPage() {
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
          <h1 className="h-display mt-6 text-4xl text-ink-800 sm:text-5xl">Thanks, we&apos;ve got your photos.</h1>
          <p className="mx-auto mt-4 max-w-lg text-lg text-ink-600">
            We&apos;ll take a look and get back to you shortly with your fixed price.
          </p>
          <div className="mt-8">
            <CallLink location="photos_thank_you" className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden /> Questions? Call {SITE.phone}
            </CallLink>
          </div>
        </div>
      </section>
      <LandingFooter />
    </>
  );
}
