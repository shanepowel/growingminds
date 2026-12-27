import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function modePrice(id: string): string {
  switch (id) {
    case "online":
      return "£27";
    case "sam-home":
      return "£35";
    case "family-home":
      return "£40";
    default:
      return "";
  }
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />

      {/* 1. Tactile UK KS1 Exercise-Book Subject Shelf */}
      <Section>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[54ch]">
            <Eyebrow>Key Stage 1 curriculum</Eyebrow>
            <h2 className="mb-3">
              I specialise in{" "}
              <span className="gm-serif font-normal italic text-green text-[1.12em]">
                five core areas
              </span>
            </h2>
            <p className="gm-lead m-0">
              Reception, Year 1 and Year 2, matched closely to your child&rsquo;s school phonics scheme and pace.
            </p>
          </div>
          <Link
            href="/curriculum"
            className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-green hover:decoration-green"
          >
            <span>Explore full syllabus</span>
            <ArrowRight
              size={15}
              strokeWidth={2}
              aria-hidden
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.subjects.map((s) => {
            const book = subjectSpine(s.slug);
            return (
              <Link
                key={s.slug}
                href={`/curriculum#${s.slug}`}
                className={`group relative flex min-h-[218px] flex-col overflow-hidden rounded-[18px] border p-6 pl-7 text-inherit no-underline transition-colors hover:no-underline ${book.cover} ${book.border}`}
              >
                <span
                  aria-hidden
                  className={`absolute inset-y-0 left-0 w-[6px] ${book.spine}`}
                />
                <span className="mb-4 inline-flex self-start rounded-full border border-black/8 bg-white/85 px-2.5 py-0.5 text-[11.5px] font-semibold tracking-[0.03em] text-body-dark">
                  {book.tag}
                </span>
                <h3 className="mb-2 text-[25px] text-ink">{s.title}</h3>
                <p className="mt-0 mb-5 text-[15px] leading-[1.6] text-body-dark/90">
                  {s.blurb}
                </p>
                <span
                  className={`mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold ${book.accentText}`}
                >
                  <span>View syllabus</span>
                  <ArrowRight
                    size={14}
                    strokeWidth={2}
                    aria-hidden
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}

          <Link
            href="/curriculum"
            className="group flex min-h-[218px] flex-col justify-between rounded-[18px] border border-ink bg-ink p-7 text-white no-underline transition-colors hover:bg-forest hover:border-forest hover:no-underline"
          >
            <div>
              <p className="gm-eyebrow-dark mt-0 mb-3">Personalised</p>
              <p className="gm-serif m-0 text-[30px] leading-[1.15] italic text-white">
                Matched to your school&rsquo;s phonics scheme and methods.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-accent-soft">
              <span>See how sessions work</span>
              <ArrowRight
                size={15}
                strokeWidth={2}
                aria-hidden
                className="transition-transform duration-150 group-hover:translate-x-1"
              />
            </span>
          </Link>
        </div>
      </Section>

      {/* 2. Three ways to learn: clean editorial spread with transparent prices */}
      <Section tone="sage">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="mb-4">
              Three ways{" "}
              <span className="gm-serif font-normal italic text-green text-[1.12em]">
                to learn
              </span>
            </h2>
            <p className="gm-lead mt-0 mb-7">
              Pick whatever fits your family. Some children settle best at their own kitchen table, others love the
              novelty of a shared whiteboard.
            </p>
            <BlobImage
              src="/brand/tutoring-space.webp"
              alt="Phonics, Early Reading, Maths and Handwriting books, a tablet and an Aa Bb notebook on Sam's desk"
              minHeight={280}
              objectPosition="center"
              caption="Practical KS1 books, phonics flashcards and hands-on maths resources"
            />
          </div>

          <div className="lg:col-span-7 lg:pt-2">
            {site.modes.map((m) => (
              <Link
                key={m.id}
                href="/curriculum"
                className="group gm-ruled-row flex items-start justify-between gap-6 py-7 no-underline hover:no-underline"
              >
                <div className="min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-display text-[24px] font-semibold text-ink transition-colors group-hover:text-green">
                      {m.title}
                    </span>
                    <span className="text-[14px] font-semibold text-green tabular-nums">
                      {modePrice(m.id)} / 45 min
                    </span>
                  </div>
                  <p className="m-0 max-w-[50ch] text-[15.5px] leading-[1.65] text-body">
                    {m.short}
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  strokeWidth={1.8}
                  aria-hidden
                  className="mt-2 shrink-0 text-muted transition-all duration-150 group-hover:translate-x-1 group-hover:text-ink"
                />
              </Link>
            ))}

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button href="/curriculum" variant="secondary">
                <span>See what a session looks like</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden />
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* 3. Full-bleed Persephone sunlit butter parent pull-quote */}
      {publishedTestimonials().length > 0 && (
        <Section tone="butter">
          <Testimonials />
        </Section>
      )}

      {/* 4. Clean printed Tuition Ledger + Interactive Common Questions */}
      <Section>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="gm-card relative overflow-hidden lg:col-span-6">
            <span aria-hidden className="absolute inset-x-0 top-0 h-[4px] bg-green" />
            <Eyebrow>Fees</Eyebrow>
            <h2 className="mb-2">Simple and clear</h2>
            <p className="mt-0 mb-6 text-[15.5px] text-body">
              {site.pricingSummary.heading}
            </p>

            <ul className="m-0 mb-6 list-none divide-y divide-rule border-y border-rule p-0">
              {site.pricingSummary.prices.map((p) => (
                <li
                  key={p.label}
                  className="flex items-baseline justify-between gap-6 py-4"
                >
                  <div className="min-w-0">
                    <span className="block text-[16px] font-semibold text-ink">
                      {p.label}
                    </span>
                    {"note" in p && (
                      <span className="mt-0.5 block text-[13.5px] leading-[1.5] text-muted">
                        {p.note}
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 font-display text-[36px] leading-none font-semibold text-ink tabular-nums">
                    {p.price}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-0 mb-6 text-[14.5px] leading-[1.65] text-body">
              {site.pricingSummary.note}
            </p>

            <div className="flex flex-wrap gap-3">
              <Button href="/costs" variant="primary">
                {site.pricingSummary.fullCta}
              </Button>
              <Button href={site.blockQuoteHref} variant="secondary">
                <span>{site.pricingSummary.quoteCta}</span>
                <ArrowRight size={15} strokeWidth={2} aria-hidden />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-4">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mb-5">Common questions</h2>
            <Accordion type="single" collapsible defaultValue="home-faq-0">
              {site.faqTeaser.map((f, i) => (
                <AccordionItem key={i} value={`home-faq-${i}`}>
                  <AccordionTrigger>{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <Link
              href="/faqs"
              className="group mt-6 inline-flex min-h-11 items-center gap-1.5 text-[15.5px] font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-green hover:decoration-green"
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
