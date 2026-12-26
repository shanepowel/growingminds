import Link from "next/link";
import { UserRound } from "lucide-react";
import { LogoMark } from "./LogoMark";
import { site } from "@/content/site";

/** Single clean editorial header; sticky on tablet and desktop, compact on phones. */
export function SiteHeader({ pathname }: { pathname: string }) {
  return (
    <header className="border-b border-rule bg-paper/95 backdrop-blur-sm md:sticky md:top-0 md:z-40">
      <div className="gm-container flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2.5 md:gap-x-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 no-underline hover:no-underline md:gap-3"
        >
          <LogoMark size={36} />
          <span className="leading-none">
            <span className="block font-display text-[18.5px] font-medium tracking-[-0.02em] whitespace-nowrap text-ink md:text-[20px]">
              Growing Minds
            </span>
            <span className="mt-0.5 block font-mono text-[9px] font-medium tracking-[0.26em] text-muted uppercase">
              Tutoring
            </span>
          </span>
        </Link>

        <nav
          aria-label="Main"
          className="order-3 flex w-full flex-wrap items-center gap-x-3.5 gap-y-0 border-t border-rule-soft pt-1 md:order-2 md:w-auto md:gap-x-5 md:border-t-0 md:pt-0"
        >
          {site.nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`gm-navlink text-[14px] md:text-[15px] ${active ? "gm-navlink-active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
          {site.pupilArea.enabled && (
            <Link
              href="/pupil-area"
              aria-current={pathname === "/pupil-area" ? "page" : undefined}
              className={`gm-navlink gap-1.5 text-[14px] md:hidden ${pathname === "/pupil-area" ? "gm-navlink-active" : ""}`}
            >
              <UserRound size={14} strokeWidth={1.75} aria-hidden />
              <span>Pupil area</span>
            </Link>
          )}
        </nav>

        <div className="order-2 flex shrink-0 items-center gap-3 md:order-3">
          {site.pupilArea.enabled && (
            <Link
              href="/pupil-area"
              className="hidden min-h-11 items-center gap-1.5 px-2 text-[14.5px] font-medium whitespace-nowrap text-body hover:text-ink md:inline-flex"
            >
              <UserRound size={16} strokeWidth={1.75} aria-hidden />
              <span>Pupil area</span>
            </Link>
          )}
          <Link
            href={site.navCta.href}
            className="gm-btn gm-btn-primary px-3.5 py-2 text-[14px] md:px-4 md:py-2.5 md:text-[14.5px]"
          >
            {site.navCta.label}
          </Link>
        </div>
      </div>
    </header>
  );
}
