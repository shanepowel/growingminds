"use client";

import { usePathname } from "next/navigation";
import { SiteHeader } from "./SiteHeader";

/** Client wrapper passing the active route path into SiteHeader. */
export function HeaderBar() {
  const pathname = usePathname();
  return <SiteHeader key={pathname} pathname={pathname} />;
}
