import type { Metadata } from "next";
import { LandingFooter, LandingHeader } from "@/components/LandingChrome";
import { PhotoUploadForm } from "@/components/PhotoUploadForm";
import { SITE } from "@/content/site";

// Photo upload page for existing customers, linked from GoHighLevel messages with their email in the URL:
// /upload-photos?email={{contact.email}}
export const metadata: Metadata = {
  title: { absolute: `Upload Your Photos | ${SITE.name}` },
  description: "Send us photos of your rubbish for an exact, fixed price.",
  robots: { index: false, follow: false },
};

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v ?? "").trim().slice(0, 254);

export default async function UploadPhotosPage({ searchParams }: { searchParams: Search }) {
  const q = await searchParams;
  return (
    <>
      <LandingHeader />
      <section className="bg-paper py-8 lg:py-14">
        <div className="container-x max-w-xl">
          <PhotoUploadForm email={one(q.email)} />
        </div>
      </section>
      <LandingFooter />
    </>
  );
}
