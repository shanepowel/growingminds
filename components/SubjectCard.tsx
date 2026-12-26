import { CheckList } from "./CheckList";
import type { ReactNode } from "react";

type Subject = {
  slug: string;
  title: string;
  long: string;
  session: readonly string[];
  outcomes: readonly string[];
};

/**
 * One subject entry on /curriculum: ruled editorial syllabus row with an anchor
 * id so the subject index at the top of the page jumps straight here.
 */
export function SubjectCard({
  subject,
  index,
}: {
  subject: Subject;
  index: number;
  icon?: ReactNode;
}) {
  return (
    <article
      id={subject.slug}
      className="scroll-mt-24 border-t border-rule py-10 first:border-t-0 first:pt-0"
    >
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <p className="mt-0 mb-2 font-mono text-[12px] font-medium tracking-[0.12em] text-ochre">
            SUBJECT {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mb-4 text-[30px] leading-[1.12]">{subject.title}</h3>
          <p className="mt-0 mb-6 max-w-[58ch] text-[16.5px] leading-[1.7] text-body-dark">
            {subject.long}
          </p>
          <div className="rounded-[6px] border-l-2 border-ochre bg-paper-warm px-5 py-4">
            <p className="gm-eyebrow mt-0 mb-2">In a typical session</p>
            {subject.session.map((para, i) => (
              <p
                key={i}
                className="mt-0 mb-2.5 text-[15px] leading-[1.65] text-body last:mb-0"
              >
                {para}
              </p>
            ))}
          </div>
        </div>

        <div className="min-w-0 lg:col-span-5 lg:pt-7">
          <p className="gm-eyebrow mt-0 mb-3">What we work on</p>
          <CheckList items={subject.outcomes} divided />
        </div>
      </div>
    </article>
  );
}
