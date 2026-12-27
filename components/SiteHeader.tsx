"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, UserRound, X } from "lucide-react";
import { LogoMark } from "./LogoMark";
import { site } from "@/content/site";

/** Single-row sticky header on desktop and mobile, with a clean drawer below lg. */
export function SiteHeader({ pathname }: { pathname: string }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/92 backdrop-blur-md">
      <div className="gm-container flex h-[64px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 md:h-[72px] md:gap-6">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2 no-underline hover:no-underline sm:gap-2.5 md:gap-3"
        >
          <LogoMark size={36} />
          <span className="leading-none">
            <span className="block font-display text-[17px] font-medium tracking-[-0.025em] whitespace-nowrap text-ink sm:text-[19px] md:text-[21px]">
              Growing Minds
            </span>
            <span className="mt-0.5 block text-[10px] font-bold tracking-[0.22em] text-muted uppercase">
              Tutoring
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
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
                className={`gm-navlink ${active ? "gm-navlink-active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          {site.pupilArea.enabled && (
            <Link
              href="/pupil-area"
              className="hidden min-h-11 items-center gap-1.5 px-2 text-[14.5px] font-medium whitespace-nowrap text-body hover:text-ink lg:inline-flex"
            >
              <UserRound size={15} strokeWidth={1.8} aria-hidden />
              <span>Pupil area</span>
            </Link>
          )}
          <Link
            href={site.navCta.href}
            onClick={() => setMenuOpen(false)}
            className="gm-btn gm-btn-primary min-h-[42px] px-3 py-2 text-[13.5px] sm:px-4 sm:text-[14px] md:min-h-[44px] md:px-5 md:text-[14.5px]"
          >
            {site.navCta.label}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-[8px] border border-rule-strong bg-surface text-ink transition-colors hover:border-ink hover:bg-paper-warm lg:hidden"
          >
            {menuOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-rule bg-paper px-6 py-4 lg:hidden"
        >
          <ul className="m-0 list-none divide-y divide-rule-soft p-0">
            {site.nav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex min-h-12 items-center justify-between text-[16px] no-underline hover:no-underline ${
                      active ? "font-semibold text-accent-text" : "font-medium text-ink"
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="size-1.5 rounded-full bg-accent" aria-hidden />}
                  </Link>
                </li>
              );
            })}
            {site.pupilArea.enabled && (
              <li>
                <Link
                  href="/pupil-area"
                  onClick={() => setMenuOpen(false)}
                  aria-current={pathname === "/pupil-area" ? "page" : undefined}
                  className={`flex min-h-12 items-center gap-2 text-[16px] no-underline hover:no-underline ${
                    pathname === "/pupil-area"
                      ? "font-semibold text-accent-text"
                      : "font-medium text-body"
                  }`}
                >
                  <UserRound size={16} strokeWidth={1.8} aria-hidden />
                  <span>Pupil area</span>
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
