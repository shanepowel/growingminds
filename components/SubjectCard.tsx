import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CheckList } from "./CheckList";
import { subjectSpine } from "@/lib/subjects";
import type { ReactNode } from "react";

type Subject = {
  slug: string;
  title: string;
  long: string;
  session: readonly string[];
  outcomes: readonly string[];
};

/**
 * One subject chapter on /curriculum: marked with its desk-book spine accent
 * and anchored by slug for jump links at the top of the page.
 */
export function SubjectCard({
  subject,
  index,
}: {
  subject: Subject;
  index: number;
  icon?: ReactNode;
}) {
  const spine = subjectSpine(subject.slug);

  return (
    <article
      id={subject.slug}
      className="scroll-mt-24 border-t border-rule py-12 first:border-t-0 first:pt-0"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="mb-3 flex items-center gap-3">
            <span className={`h-3.5 w-1.5 rounded-full ${spine.spine}`} aria-hidden />
            <span className="gm-numeral text-[17px] text-accent-text">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-[12px] font-bold tracking-[0.12em] text-muted uppercase">
              Key Stage 1
            </span>
          </div>
          <h3 className="mb-4 text-[32px] leading-[1.1]">{subject.title}</h3>
          <p className="mt-0 mb-6 max-w-[58ch] text-[16.5px] leading-[1.72] text-body-dark">
            {subject.long}
          </p>
          <div className={`rounded-[10px] border px-5 py-4 ${spine.wash}`}>
            <p className="gm-eyebrow mt-0 mb-2">In a typical session</p>
            {subject.session.map((para, i) => (
              <p
                key={i}
                className="mt-0 mb-2.5 text-[15px] leading-[1.65] text-body-dark last:mb-0"
              >
                {para}
              </p>
            ))}
          </div>
          <Link
            href={`/contact?subject=${subject.slug}`}
            className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-ink underline decoration-rule-strong underline-offset-4 hover:text-green hover:decoration-green"
          >
            <span>Ask about {subject.title}</span>
            <ArrowRight
              size={15}
              strokeWidth={2}
              aria-hidden
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="min-w-0 lg:col-span-5 lg:pt-8">
          <p className="gm-eyebrow mt-0 mb-3">What we work on</p>
          <CheckList items={subject.outcomes} divided />
        </div>
      </div>
    </article>
  );
}
