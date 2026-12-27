import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { site } from "@/content/site";
import { Section } from "@/components/Section";
import { BlobImage } from "@/components/BlobImage";
import { CheckList } from "@/components/CheckList";
import { CtaBand } from "@/components/CtaBand";
import { PersonJsonLd } from "@/components/site/JsonLd";

export const metadata: Metadata = {
  title: "About Sam",
  description:
    "Sam is a qualified primary school teacher with over 15 years in Key Stage 1, Enhanced DBS checked, tutoring in Waterlooville and online.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PersonJsonLd />
      <Section>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <BlobImage
              src="/brand/sam-portrait.webp"
              alt="Sam at her tutoring desk"
              priority
              matted
              minHeight={460}
              caption={`${site.tutor.fullName} · Waterlooville, Hampshire`}
            />
          </div>

          <div className="lg:col-span-7">
            <p className="gm-eyebrow mt-0 mb-3">{`Hello, I'm ${site.tutor.name}`}</p>
            <h1 className="mb-3" style={{ fontSize: "var(--text-h1-page)" }}>
              {site.tutor.role}
            </h1>
            <p className="gm-serif mt-0 mb-7 text-[26px] leading-snug italic text-green">
              Over {site.tutor.yearsExperience} years in Key Stage 1, based in Waterlooville
            </p>
            {site.tutor.bio.map((para, i) => (
              <p
                key={i}
                className="mt-0 mb-5 max-w-[60ch] text-[17px] leading-[1.75] text-body-dark"
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="sage">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="gm-eyebrow mt-0 mb-2">Credentials</p>
            <h2 className="mb-5">Qualifications and checks</h2>
            <CheckList items={site.tutor.qualifications} divided />
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[14px] border border-sage-line bg-sage-pale p-7 md:p-8">
              <div className="mb-4 inline-flex size-10 items-center justify-center rounded-[8px] bg-ink text-white">
                <ShieldCheck size={20} strokeWidth={1.8} aria-hidden />
              </div>
              <p className="gm-eyebrow mt-0 mb-2">Safeguarding</p>
              <h2 className="mb-4 text-[28px]">Your child&rsquo;s safety comes first</h2>
              <div className="space-y-4">
                {site.tutor.safeguarding.map((para, i) => (
                  <p
                    key={i}
                    className="m-0 text-[16px] leading-[1.72] text-body-dark"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="butter" narrow>
        <p className="gm-eyebrow mt-0 mb-2">In my own words</p>
        <h2 className="mb-6">Why I tutor</h2>
        <div className="border-l-2 border-green pl-6 md:pl-8">
          <p className="m-0 max-w-[64ch] text-[17.5px] leading-[1.8] text-body-dark">
            {site.tutor.whyITutor}
          </p>
          <p className="gm-serif mt-6 mb-0 text-[27px] italic text-ink">
            {site.brand.tagline}
          </p>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
