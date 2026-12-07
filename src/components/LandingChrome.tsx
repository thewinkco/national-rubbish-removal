import Image from "next/image";
import Link from "next/link";
import { Phone } from "@phosphor-icons/react/ssr";
import { SITE } from "@/content/site";
import { CallLink } from "./ContactLinks";

// Slim header and footer for the ad landing pages: logo, phone and the legal links, nothing that leads away.
export function LandingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Image src="/images/brand/nrr-logo-ink.svg" alt={SITE.name} width={150} height={65} loading="eager" className="h-10 w-auto" />
        <CallLink location="landing_header" className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-[15px] font-semibold text-on-brand">
          <Phone className="h-4 w-4" aria-hidden />
          <span className="hidden sm:inline">Call</span> {SITE.phone}
        </CallLink>
      </div>
    </header>
  );
}

export function LandingFooter() {
  return (
    <footer className="border-t border-line bg-paper py-8 text-center text-sm text-muted">
      <div className="container-x space-y-2">
        <p>
          {SITE.name} · {SITE.address.full} · Open 7 days
        </p>
        <p className="flex justify-center gap-4">
          <Link href="/policy" className="underline hover:text-ink-800">Privacy policy</Link>
          <Link href="/terms" className="underline hover:text-ink-800">Terms</Link>
        </p>
      </div>
    </footer>
  );
}
