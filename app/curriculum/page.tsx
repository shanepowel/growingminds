import type { Metadata } from "next";
import { site } from "@/content/site";
import { subjectSpine } from "@/lib/subjects";
import { Section } from "@/components/Section";
import { PageIntro } from "@/components/PageIntro";
import { ModeTabs } from "@/components/ModeTabs";
import { StepList } from "@/components/StepList";
import { SubjectCard } from "@/components/SubjectCard";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "What I teach",
  description:
    "How a session works, then everything I teach: Maths, Early Reading, Phonics, Handwriting and Writing, aligned to the Key Stage 1 national curriculum.",
  alternates: { canonical: "/curriculum" },
};

export default function CurriculumPage() {
  return (
    <>
      <PageIntro
        kicker="What we actually do"
        title="What I teach"
        lead="How a session works, then everything I teach. All of it aligned to the Key Stage 1 national curriculum and to the phonics scheme your child's school follows."
      >
        <nav aria-label="Jump to subject" className="flex flex-wrap items-center gap-2.5">
          <span className="mr-1 text-[12px] font-bold tracking-[0.12em] text-muted uppercase">
            Jump to:
          </span>
          {site.subjects.map((s) => {
            const spine = subjectSpine(s.slug);
            return (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="inline-flex min-h-10 items-center gap-2 rounded-[8px] border border-rule-strong bg-surface px-3.5 py-1.5 text-[14.5px] font-medium text-ink transition-colors hover:border-ink hover:bg-paper-warm hover:no-underline"
              >
                <span className={`size-2 rounded-full ${spine.dot}`} aria-hidden />
                <span>{s.title}</span>
              </a>
            );
          })}
        </nav>
      </PageIntro>

      <Section tone="sage">
        <p className="gm-eyebrow mt-0 mb-2">Delivery</p>
        <h2 className="mb-3">How a session works</h2>
        <p className="gm-lead mt-0 mb-8 max-w-[60ch]">
          Three ways to have a session. You can mix them, and you can change your mind after a few weeks if
          something else would suit better.
        </p>
        <ModeTabs />
      </Section>

      <Section>
        <p className="gm-eyebrow mt-0 mb-2">First steps</p>
        <h2 className="mb-3">Getting started</h2>
        <p className="gm-lead mt-0 mb-10 max-w-[58ch]">
          Four steps, no paperwork, nothing to sign.
        </p>
        <StepList />
      </Section>

      <Section tone="paper" className="border-t border-rule">
        <div className="mb-12">
          <p className="gm-eyebrow mt-0 mb-2">Syllabus</p>
          <h2 className="mb-3">What I teach</h2>
          <p className="gm-lead mt-0 max-w-[60ch]">
            Five subjects, all KS1 aligned. We start with a quick, gentle look at where your child is, then build
            from there.
          </p>
        </div>

        <div>
          {site.subjects.map((s, i) => (
            <SubjectCard key={s.slug} subject={s} index={i} />
          ))}
        </div>

        <div className="mt-8 rounded-[16px] border border-butter-line bg-butter px-6 py-7 md:px-8">
          <p className="gm-serif mt-0 mb-2 text-[30px] italic text-ink">
            Every session is personalised
          </p>
          <p className="m-0 max-w-[64ch] text-[16px] leading-[1.7] text-body-dark">
            No two children need the same thing, so no two sessions look the same. I plan around your child, their
            school&rsquo;s methods and whatever is worrying them most this week.
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
