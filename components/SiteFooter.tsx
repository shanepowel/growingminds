import Link from "next/link";
import { Logo } from "./LogoMark";
import { site } from "@/content/site";
import { facebookHref, instagramHref } from "@/lib/content";
import { SocialIcon } from "@/components/site/SocialIcon";

/** Airy archival-paper stationery footer where Sam's hand-drawn crayon logo rests naturally. */
export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-paper text-body">
      <div className="gm-container py-16">
        <div className="flex flex-wrap items-start justify-between gap-10 border-b border-rule pb-12">
          <div className="flex max-w-lg flex-wrap items-center gap-6 sm:flex-nowrap">
            <Logo width={104} />
            <div>
              <p className="gm-serif m-0 text-[26px] leading-snug italic text-ink">
                {site.brand.tagline}
              </p>
              <p className="mt-2 mb-0 text-[14px] leading-relaxed text-muted">
                {site.footer.credentials.join(" · ")}
              </p>
              <p className="mt-0.5 mb-0 text-[14px] text-muted">
                {site.footer.areaLine.join(" · ")}
              </p>
            </div>
          </div>

          <div className="text-[15px]">
            <a
              href={`mailto:${site.business.email}`}
              className="font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-green hover:decoration-green"
            >
              {site.business.email}
            </a>
            <p className="mt-1.5 mb-0 text-[14px] text-muted">{site.business.emailNote}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1">
              <a
                href={facebookHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-[14.5px] font-semibold text-ink hover:text-green"
              >
                <SocialIcon name="facebook" size={16} />
                Facebook
              </a>
              <a
                href={instagramHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-[14.5px] font-semibold text-ink hover:text-green"
              >
                <SocialIcon name="instagram" size={16} />
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-11 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <FooterColumn title="Explore" links={site.footer.explore} />
          </div>
          <div className="lg:col-span-2">
            <FooterColumn title="The small print" links={site.footer.legal} />
          </div>
          <div className="lg:col-span-4">
            <p className="gm-eyebrow mt-0 mb-3.5">Safeguarding</p>
            <p className="m-0 max-w-[38ch] text-[14.5px] leading-[1.7] text-body">
              {site.business.safeguardingLine}
            </p>
          </div>
          <div className="lg:col-span-3">
            <p className="gm-eyebrow mt-0 mb-3.5">Areas covered</p>
            <p className="m-0 text-[14.5px] leading-[1.8] text-body">
              {site.business.areasCovered.join(" · ")}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-rule pt-6 text-[13.5px] text-muted">
          <span>
            &copy; {new Date().getFullYear()} {site.footer.copyright}
          </span>
          <span>{site.business.dbsLine}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="gm-eyebrow mt-0 mb-3.5">{title}</p>
      <ul className="m-0 grid list-none gap-1.5 p-0">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-block py-0.5 text-[14.5px] text-body hover:text-ink"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
