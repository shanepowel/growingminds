import Link from "next/link";
import { ArrowRight, Home, Laptop, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { subjectSpine } from "@/lib/subjects";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Button } from "@/components/Button";
import { BlobImage } from "@/components/BlobImage";
import { CtaBand } from "@/components/CtaBand";
import { Testimonials, publishedTestimonials } from "@/components/site/Testimonials";

function ModeIcon({ id }: { id: string }) {
  switch (id) {
    case "online":
      return <Laptop size={18} strokeWidth={1.8} aria-hidden />;
    case "sam-home":
      return <Home size={18} strokeWidth={1.8} aria-hidden />;
    case "family-home":
      return <MapPin size={18} strokeWidth={1.8} aria-hidden />;
    default:
      return <Laptop size={18} strokeWidth={1.8} aria-hidden />;
  }
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />

      {/* 1. Book-spine KS1 subject index */}
      <Section>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Eyebrow>Key Stage 1</Eyebrow>
            <h2 className="mb-4">I specialise in</h2>
            <p className="mt-0 mb-5 text-[16px] leading-[1.68] text-body">
              Five core areas for Reception, Year 1 and Year 2, tailored to your child&rsquo;s school phonics scheme
              and pace.
            </p>
            <Link
              href="/curriculum"
              className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-accent-text hover:decoration-accent"
            >
              <span>Explore the full curriculum</span>
              <ArrowRight
                size={15}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          <ul className="m-0 list-none p-0 lg:col-span-8">
            {site.subjects.map((s) => {
              const spine = subjectSpine(s.slug);
              return (
                <li key={s.slug} className="gm-ruled-row">
                  <Link
                    href={`/curriculum#${s.slug}`}
                    className="group flex items-center gap-5 py-5 no-underline hover:no-underline"
                  >
                    <span
                      className={`h-10 w-1.5 shrink-0 rounded-full ${spine.spine}`}
                      aria-hidden
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[23px] font-medium text-ink transition-colors group-hover:text-green">
                        {s.title}
                      </span>
                      <span className="mt-0.5 block text-[15px] leading-[1.55] text-body">
                        {s.blurb}
                      </span>
                    </span>
                    <ArrowRight
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden
                      className="shrink-0 text-muted transition-all duration-150 group-hover:translate-x-1 group-hover:text-ink"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      {/* 2. Three ways to learn on warm exercise-book cream */}
      <Section tone="sage">
        <div className="mb-10 max-w-[58ch]">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="mb-3">Three ways to learn</h2>
          <p className="gm-lead m-0">
            Pick whatever fits your family. Some children settle best at their own kitchen table, others love the
            novelty of a shared whiteboard.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <BlobImage
              src="/brand/tutoring-space.webp"
              alt="Phonics, Early Reading, Maths and Handwriting books, a tablet and an Aa Bb notebook on Sam's desk"
              matted
              minHeight={360}
              objectPosition="center"
              caption="Practical KS1 books, phonics flashcards and hands-on maths resources"
            />
          </div>

          <div className="grid gap-4 lg:col-span-6">
            {site.modes.map((m) => (
              <Link
                key={m.id}
                href="/curriculum"
                className="group gm-card gm-card-link flex items-start gap-4 p-6 no-underline hover:no-underline"
              >
                <span className="mt-0.5 inline-flex size-10 shrink-0 items-center justify-center rounded-[8px] bg-sage-pale text-ink transition-colors group-hover:bg-ink group-hover:text-white">
                  <ModeIcon id={m.id} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-[22px] font-medium text-ink transition-colors group-hover:text-green">
                    {m.title}
                  </span>
                  <span className="mt-1 block text-[15px] leading-[1.6] text-body">
                    {m.short}
                  </span>
                </span>
                <ArrowRight
                  size={17}
                  strokeWidth={1.75}
                  aria-hidden
                  className="mt-1.5 shrink-0 text-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-ink"
                />
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. Literary parent pull-quote */}
      {publishedTestimonials().length > 0 && (
        <Section>
          <Testimonials />
        </Section>
      )}

      {/* 4. Deep chalkboard fee ledger + Common questions */}
      <Section tone="sage">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="gm-card-dark lg:col-span-6">
            <p className="gm-eyebrow-dark mt-0 mb-2">Fees</p>
            <h2 className="mb-2 text-white">Simple and clear</h2>
            <p className="mt-0 mb-6 text-[15.5px] text-on-dark">
              {site.pricingSummary.heading}
            </p>

            <ul className="m-0 mb-6 list-none divide-y divide-white/14 border-y border-white/14 p-0">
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
                      <span className="mt-0.5 block text-[13.5px] leading-[1.5] text-on-dark/85">
                        {p.note}
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-display text-[38px] leading-none font-medium text-white tabular-nums">
                    {p.price}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-0 mb-6 text-[14.5px] leading-[1.65] text-on-dark">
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
                  <p className="mt-0 mb-2 font-display text-[22px] font-medium leading-snug text-ink">
                    {f.q}
                  </p>
                  <p className="m-0 text-[15.5px] leading-[1.68] text-body-dark">{f.a}</p>
                </div>
              ))}
            </div>
            <Link
              href="/faqs"
              className="group mt-6 inline-flex items-center gap-1.5 text-[15.5px] font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-accent-text hover:decoration-accent"
            >
              <span>All questions answered</span>
              <ArrowRight
                size={16}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
