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
import { StepList } from "@/components/StepList";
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
    case "at-mine":
      return "£35";
    case "at-yours":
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

      <Section>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-[54ch]">
            <Eyebrow>Who this is for</Eyebrow>
            <h2 className="mb-3">
              Reception, Year 1 and Year 2,{" "}
              <span className="gm-serif font-normal italic text-green text-[1.12em]">
                one to one
              </span>
            </h2>
            <p className="gm-lead m-0">
              Calm KS1 tutoring in maths, reading, phonics and early writing, matched closely to your child&rsquo;s school phonics scheme and pace.
            </p>
          </div>
          <Link
            href="/curriculum"
            className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-green hover:decoration-green"
          >
            <span>See what I teach</span>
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
                href={`/contact?subject=${s.slug}`}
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
                  <span>Ask about {s.title}</span>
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
        </div>
      </Section>

      <Section tone="sage">
        <div className="mb-10 max-w-[54ch]">
          <Eyebrow>How sessions work</Eyebrow>
          <h2 className="mb-3">
            Three ways{" "}
            <span className="gm-serif font-normal italic text-green text-[1.12em]">
              to learn
            </span>
          </h2>
          <p className="gm-lead m-0">
            Pick whatever fits your family. Some children settle best at their own kitchen table, others love the
            novelty of a shared whiteboard. All sessions are 45 minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {site.modes.map((m) => (
            <Link
              key={m.id}
              href={`/contact?mode=${m.id}`}
              className="group gm-card gm-card-link flex min-h-[220px] flex-col text-inherit"
            >
              <span className="mb-1.5 block min-h-[80px] font-display text-[24px] font-semibold text-ink transition-colors group-hover:text-green">
                {m.title}
              </span>
              <span className="mb-3 block text-[15px] font-semibold text-green tabular-nums">
                {modePrice(m.id)} / 45 min
              </span>
              <p className="mt-0 mb-5 text-[15.5px] leading-[1.65] text-body">
                {m.short}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-ink">
                <span>Ask about this</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2}
                  aria-hidden
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-7">
          <Button href="/costs" variant="secondary">
            <span>See all costs</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden />
          </Button>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BlobImage
              src={site.space.image}
              alt={site.space.imageAlt}
              minHeight={340}
              caption={site.space.caption}
            />
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>{site.space.eyebrow}</Eyebrow>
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
        <p className="gm-eyebrow mt-0 mb-2">First steps</p>
        <h2 className="mb-3">How we get started</h2>
        <p className="gm-lead mt-0 mb-10 max-w-[58ch]">
          {site.gettingStartedLead}
        </p>
        <StepList />
      </Section>

      {publishedTestimonials().length > 0 && (
        <Section tone="butter">
          <Testimonials />
        </Section>
      )}

      <Section>
        <div className="mx-auto max-w-[720px]">
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mb-5">What parents usually ask</h2>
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
      </Section>

      <CtaBand />
    </>
  );
}
