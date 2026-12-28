import type { Metadata } from "next";
import { site } from "@/content/site";
import { Section } from "@/components/Section";
import { PageIntro } from "@/components/PageIntro";
import { ModeTabs } from "@/components/ModeTabs";
import { SubjectList } from "@/components/SubjectList";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "What I teach",
  description: site.curriculumPage.metaDescription,
  alternates: { canonical: "/curriculum" },
};

export default function CurriculumPage() {
  return (
    <>
      <PageIntro
        kicker="What we actually do"
        title="What I teach"
        lead={site.curriculumPage.lead}
      />

      <Section>
        <SubjectList />
      </Section>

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
        <div className="rounded-[16px] border border-butter-line bg-butter px-6 py-7 md:px-8">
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
