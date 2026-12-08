"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Ad landing pages render on their own: no site navigation, footer, mobile bar or chat widget,
// so every click on the page is either the form or the phone number.
const BARE_PATHS = ["/get-quote", "/upload-photos"];

export const isBarePath = (pathname: string) => BARE_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));

export function SiteChrome({ header, footer, extras, children }: { header: ReactNode; footer: ReactNode; extras: ReactNode; children: ReactNode }) {
  const bare = isBarePath(usePathname() ?? "");
  return (
    <>
      {!bare && header}
      <main id="main">{children}</main>
      {!bare && footer}
      {!bare && extras}
    </>
  );
}
