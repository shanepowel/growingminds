import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { getIcon } from "@/lib/icons";
import { resolveLink, pupilSignInHref } from "@/lib/content";
import { Section } from "@/components/Section";
import { PageIntro } from "@/components/PageIntro";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Pupil area",
  description:
    "For current families: everything for your child's sessions lives in your own Google Classroom, plus the session whiteboard and video link.",
  alternates: { canonical: "/pupil-area" },
};

export default function PupilAreaPage() {
  const signInHref = pupilSignInHref();

  return (
    <>
      <PageIntro narrow kicker="For current families" title="Pupil area" lead={site.pupilArea.intro}>
        <p className="m-0 max-w-[60ch] text-[15.5px] leading-[1.65] text-body">
          {site.pupilArea.note}
        </p>
      </PageIntro>

      <Section narrow>
        <div className="gm-card-dark mb-12 flex flex-wrap items-center justify-between gap-8">
          <div className="min-w-0 flex-1 basis-[300px]">
            <p className="mt-0 mb-2 font-mono text-[12px] tracking-[0.12em] text-ochre-soft uppercase">
              {site.pupilArea.signIn.eyebrow}
            </p>
            <h2 className="mb-3 text-white">{site.pupilArea.signIn.title}</h2>
            <p className="m-0 max-w-[50ch] text-[16px] leading-[1.65] text-on-dark">
              {site.pupilArea.signIn.body}
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-stretch gap-2.5 sm:min-w-[230px]">
            <Button href={signInHref} variant="onDark">
              <span>{site.pupilArea.signIn.cta}</span>
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden />
            </Button>
            <p className="m-0 max-w-[28ch] text-center text-[13px] leading-[1.5] text-on-dark/85">
              {site.pupilArea.signIn.reassurance}
            </p>
          </div>
        </div>

        <p className="gm-eyebrow mt-0 mb-4">{site.pupilArea.signIn.onceInHeading}</p>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {site.pupilArea.links.map((l) => {
            const Icon = getIcon(l.icon);
            const href = resolveLink(l.href, l.fallback);
            return (
              <a
                key={l.title}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group gm-card gm-card-link flex flex-col gap-3 text-inherit"
              >
                <div className="flex items-center justify-between">
                  <Icon size={20} strokeWidth={1.75} aria-hidden className="text-green" />
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden
                    className="text-muted transition-colors group-hover:text-ink"
                  />
                </div>
                <span className="block font-display text-[22px] font-medium text-ink transition-colors group-hover:text-green">
                  {l.title}
                </span>
                <span className="block text-[15px] leading-[1.6] text-body">{l.body}</span>
                <span className="mt-auto pt-2 text-[14.5px] font-semibold text-ink group-hover:text-green">
                  {l.cta}
                </span>
              </a>
            );
          })}
        </div>
      </Section>

      <Section tone="sage" narrow>
        <p className="gm-eyebrow mt-0 mb-2">Data minimisation</p>
        <h2 className="mb-3">{site.pupilArea.safety.heading}</h2>
        <p className="gm-lead mt-0 mb-8 max-w-[62ch]">{site.pupilArea.safety.lead}</p>

        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          {site.pupilArea.safety.cards.map((c, i) => (
            <div key={c.h} className="border-t border-ink/25 pt-4">
              <p className="mt-0 mb-1.5 font-mono text-[11.5px] tracking-[0.1em] text-ochre">
                {String(i + 1).padStart(2, "0")}
              </p>
              <p className="mt-0 mb-1.5 font-display text-[20px] font-medium text-ink">{c.h}</p>
              <p className="m-0 text-[15px] leading-[1.65] text-body-dark">{c.p}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 mb-0 border-t border-rule pt-5 text-[14.5px] leading-[1.6] text-body">
          {site.pupilArea.safety.footnote} See the{" "}
          <Link
            href="/policies?tab=privacy"
            className="font-semibold text-ink underline decoration-rule-strong underline-offset-3 hover:text-green"
          >
            privacy notice
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
