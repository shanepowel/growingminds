import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Button } from "@/components/Button";
import { BlobImage } from "@/components/BlobImage";
import { CtaBand } from "@/components/CtaBand";
import { Testimonials, publishedTestimonials } from "@/components/site/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />

      {/* Subjects index + Three ways to learn */}
      <Section>
        <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Key Stage 1</Eyebrow>
            <h2 className="mb-3">I specialise in</h2>
            <p className="mt-0 mb-7 text-[15.5px] leading-[1.6] text-body">
              Five core areas, tailored to your child&rsquo;s school phonics scheme and pace.
            </p>
            <ul className="m-0 list-none p-0">
              {site.subjects.map((s, i) => (
                <li key={s.slug} className="gm-ruled-row">
                  <Link
                    href={`/curriculum#${s.slug}`}
                    className="group flex items-baseline gap-4 py-4 no-underline hover:no-underline"
                  >
                    <span className="shrink-0 font-mono text-[12px] tracking-[0.08em] text-ochre">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[21px] font-medium text-ink transition-colors group-hover:text-green">
                        {s.title}
                      </span>
                      <span className="mt-0.5 block text-[14.5px] leading-[1.5] text-body">
                        {s.blurb}
                      </span>
                    </span>
                    <ArrowRight
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden
                      className="mt-1 shrink-0 text-muted transition-colors group-hover:text-ink"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 mb-0 text-[14px] text-muted">
              Reception, Year 1 and Year 2 &middot; Online or face to face.
            </p>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mb-3">Three ways to learn</h2>
            <p className="gm-lead mt-0 mb-7 max-w-[52ch]">
              Pick whatever fits your family. Some children settle best at their own kitchen table, others love the
              novelty of a shared whiteboard.
            </p>

            <div className="mb-8">
              {site.modes.map((m) => (
                <Link
                  key={m.id}
                  href="/curriculum"
                  className="group gm-ruled-row flex items-center justify-between gap-6 py-5 no-underline hover:no-underline"
                >
                  <div className="min-w-0">
                    <span className="block font-display text-[22px] font-medium text-ink transition-colors group-hover:text-green">
                      {m.title}
                    </span>
                    <span className="mt-1 block max-w-[52ch] text-[15px] leading-[1.55] text-body">
                      {m.short}
                    </span>
                  </div>
                  <ArrowRight
                    size={18}
                    strokeWidth={1.75}
                    aria-hidden
                    className="shrink-0 text-muted transition-colors group-hover:text-ink"
                  />
                </Link>
              ))}
            </div>

            <BlobImage
              src="/brand/tutoring-space.webp"
              alt="Phonics, Early Reading, Maths and Handwriting books, a tablet and an Aa Bb notebook on Sam's desk"
              minHeight={260}
              objectPosition="center"
              caption="Practical KS1 books, phonics flashcards and hands-on maths resources"
            />
          </div>
        </div>
      </Section>

      {/* Parent quote */}
      {publishedTestimonials().length > 0 && (
        <Section tone="sage">
          <Testimonials />
        </Section>
      )}

      {/* Fee ledger + Common questions */}
      <Section>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="gm-card-dark lg:col-span-6">
            <p className="mt-0 mb-2 font-mono text-[12px] font-medium tracking-[0.12em] text-ochre-soft uppercase">
              Fees
            </p>
            <h2 className="mb-2 text-white">Simple and clear</h2>
            <p className="mt-0 mb-6 text-[15.5px] text-on-dark">
              {site.pricingSummary.heading}
            </p>

            <ul className="m-0 mb-6 list-none divide-y divide-white/15 border-y border-white/15 p-0">
              {site.pricingSummary.prices.map((p) => (
                <li
                  key={p.label}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <div className="min-w-0">
                    <span className="block text-[16px] font-semibold text-white">
                      {p.label}
                    </span>
                    {"note" in p && (
                      <span className="mt-0.5 block text-[13.5px] leading-[1.5] text-on-dark/90">
                        {p.note}
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-display text-[36px] leading-none font-medium text-white tabular-nums">
                    {p.price}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-0 mb-6 text-[14.5px] leading-[1.6] text-on-dark">
              {site.pricingSummary.note}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href="/costs" variant="onDark">
                {site.pricingSummary.fullCta}
              </Button>
              <Button href={site.blockQuoteHref} variant="onDarkOutline">
                <span>{site.pricingSummary.quoteCta}</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mb-6">Common questions</h2>
            <div>
              {site.faqTeaser.map((f, i) => (
                <div key={i} className="gm-ruled-row py-5">
                  <p className="mt-0 mb-2 font-display text-[21px] font-medium leading-snug text-ink">
                    {f.q}
                  </p>
                  <p className="m-0 text-[15.5px] leading-[1.65] text-body">{f.a}</p>
                </div>
              ))}
            </div>
            <Link
              href="/faqs"
              className="mt-6 inline-flex items-center gap-1.5 text-[15.5px] font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-green hover:decoration-green"
            >
              <span>All questions answered</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden />
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
