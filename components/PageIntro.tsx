import type { ReactNode } from "react";

type Props = {
  title: string;
  lead: ReactNode;
  kicker?: string;
  children?: ReactNode;
  narrow?: boolean;
};

/** Clean editorial opening for every route except home. */
export function PageIntro({ title, lead, kicker, children, narrow }: Props) {
  return (
    <section className="gm-grid-paper border-b border-rule bg-paper">
      <div className={`${narrow ? "gm-container-narrow" : "gm-container"} py-14 md:py-18`}>
        {kicker && <p className="gm-eyebrow mt-0 mb-3.5">{kicker}</p>}
        <h1 className="max-w-[18ch]" style={{ fontSize: "var(--text-h1-page)" }}>
          {title}
        </h1>
        <p className="gm-lead mt-4 mb-0 max-w-[58ch]">{lead}</p>
        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}
