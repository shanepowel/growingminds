import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { Section } from "@/components/Section";
import { Button } from "@/components/Button";
import { BlobImage } from "@/components/BlobImage";
import { CtaBand } from "@/components/CtaBand";
import { Testimonials, publishedTestimonials } from "@/components/site/Testimonials";

const page = site.localPage;

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: "/tutoring-waterlooville" },
};

export default function WaterloovillePage() {
  return (
    <>
      <section className="border-b border-rule bg-paper">
        <div className="gm-container py-14 md:py-20">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="gm-eyebrow mt-0 mb-3.5">{page.eyebrow}</p>
              <h1 className="mb-4" style={{ fontSize: "var(--text-h1-page)" }}>
                {page.heading}
              </h1>
              <p className="gm-lead mt-0 mb-7 max-w-[54ch]">{page.intro}</p>
              <Button href="/contact?enquiry=waterlooville" variant="accent">
                <span>{page.cta}</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden />
              </Button>
            </div>
            <div className="lg:col-span-5">
              <BlobImage
                src="/brand/waterlooville.webp"
                alt={page.imageAlt}
                priority
                matted
                minHeight={340}
                caption="Face to face in Waterlooville, at your home, or online"
              />
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BlobImage
              src={site.space.image}
              alt={site.space.imageAlt}
              minHeight={320}
              caption={site.space.caption}
            />
          </div>
          <div className="lg:col-span-7">
            <p className="gm-eyebrow mt-0 mb-2">{site.space.eyebrow}</p>
            <h2 className="mb-3">{site.space.heading}</h2>
            <p className="gm-lead mt-0 mb-7 max-w-[54ch]">{site.space.body}</p>
            <Button href={site.space.href} variant="secondary">
              <span>{site.space.cta}</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden />
            </Button>
          </div>
        </div>
      </Section>

      <Section tone="sage">
        <div className="mb-12 border-b border-rule pb-10">
          <p className="gm-eyebrow mt-0 mb-2">Local coverage</p>
          <h2 className="mb-3">{page.areasHeading}</h2>
          <p className="gm-lead mt-0 mb-6 max-w-[60ch]">{page.areasLead}</p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {site.business.areasCovered.map((a) => (
              <li key={a}>
                <span className="gm-chip">{a}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="gm-eyebrow mt-0 mb-2">Fees</p>
        <h2 className="mb-2">{page.optionsHeading}</h2>
        <p className="gm-lead mt-0 mb-7 max-w-[60ch]">{page.optionsNote}</p>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {page.options.map((o) => (
            <div key={o.title} className="gm-card relative flex flex-col gap-2 overflow-hidden">
              <span aria-hidden className="absolute inset-x-0 top-0 h-[4px] bg-green" />
              <p className="gm-eyebrow m-0">{o.title}</p>
              <p className="m-0 font-display text-[44px] leading-none font-medium text-ink tabular-nums">
                {o.price}
              </p>
              <p className="mt-2 mb-0 text-[15px] leading-[1.6] text-body-dark">{o.note}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div className="border-t border-ink/25 pt-5">
            <p className="gm-eyebrow mt-0 mb-2">DBS &amp; training</p>
            <h2 className="mb-3 text-[26px]">{page.safeguardingHeading}</h2>
            <p className="m-0 text-[16px] leading-[1.7] text-body-dark">{page.safeguarding}</p>
          </div>
          <div className="border-t border-ink/25 pt-5">
            <p className="gm-eyebrow mt-0 mb-2">Direct email</p>
            <h2 className="mb-3 text-[26px]">{page.contactHeading}</h2>
            <p className="mt-0 mb-4 text-[16px] leading-[1.7] text-body-dark">{page.contactLead}</p>
            <a
              href={`mailto:${site.business.email}`}
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink underline decoration-rule-strong underline-offset-3 hover:text-green hover:decoration-green"
            >
              <Mail size={16} strokeWidth={1.75} aria-hidden />
              <span>{site.business.email}</span>
            </a>
          </div>
        </div>
      </Section>

      {publishedTestimonials().length > 0 && (
        <Section tone="butter">
          <Testimonials />
        </Section>
      )}

      <CtaBand />
    </>
  );
}
