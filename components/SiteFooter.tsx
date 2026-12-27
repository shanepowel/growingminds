import Link from "next/link";
import { LogoMark } from "./LogoMark";
import { site } from "@/content/site";
import { facebookHref, instagramHref } from "@/lib/content";
import { SocialIcon } from "@/components/site/SocialIcon";

const linkClass =
  "inline-flex min-h-11 items-center text-[15px] text-on-dark hover:text-white";

/** Forest footer that continues straight on from CtaBand, so each page has one ending. */
export function SiteFooter() {
  return (
    <footer className="gm-dark bg-forest text-on-dark">
      <div className="gm-container pt-14 pb-8">
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="md:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 text-white no-underline hover:text-white hover:no-underline"
            >
              <span className="rounded-[12px] bg-paper p-1.5">
                <LogoMark size={38} />
              </span>
              <span className="font-display text-[20px] font-medium tracking-[-0.02em]">
                {site.business.name}
              </span>
            </Link>
            <p className="gm-serif mt-5 mb-0 text-[25px] leading-[1.25] italic text-accent-soft">
              {site.brand.tagline.split(/(?<=\.) /).map((sentence) => (
                <span key={sentence} className="block">
                  {sentence}{" "}
                </span>
              ))}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <p className="gm-eyebrow-dark mt-0 mb-2">{site.footer.exploreHeading}</p>
            <ul className="m-0 grid list-none grid-cols-2 gap-x-6 p-0">
              {site.footer.explore.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="gm-eyebrow-dark mt-0 mb-2">{site.footer.contactHeading}</p>
            <a
              href={`mailto:${site.business.email}`}
              className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 underline-offset-4 hover:text-white hover:decoration-white"
            >
              {site.business.email}
            </a>
            <div className="flex flex-wrap gap-x-6">
              <a
                href={facebookHref()}
                target="_blank"
                rel="noreferrer"
                className={`${linkClass} gap-2`}
              >
                <SocialIcon name="facebook" size={16} />
                Facebook
              </a>
              <a
                href={instagramHref()}
                target="_blank"
                rel="noreferrer"
                className={`${linkClass} gap-2`}
              >
                <SocialIcon name="instagram" size={16} />
                Instagram
              </a>
            </div>
            <p className="mt-2 mb-0 text-[15px]">{site.footer.areaLine}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-white/15 pt-5 text-[13.5px]">
          <div>
            <p className="m-0">
              &copy; {new Date().getFullYear()} {site.footer.copyright}
            </p>
            <p className="m-0">{site.business.dbsLine}</p>
          </div>
          <ul className="m-0 flex list-none flex-wrap gap-x-6 p-0">
            {site.footer.legal.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-11 items-center text-on-dark hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
