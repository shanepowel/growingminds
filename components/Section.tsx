import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** paper (default), white band ("sage"), sunlit butter endpaper, or dark forest */
  tone?: "paper" | "sage" | "butter" | "dark";
  narrow?: boolean;
  id?: string;
  className?: string;
};

/** The only source of vertical rhythm on the site. */
export function Section({ children, tone = "paper", narrow, id, className = "" }: Props) {
  let band = "";
  switch (tone) {
    case "paper":
      band = "";
      break;
    case "sage":
      band = "gm-band";
      break;
    case "butter":
      band = "gm-band-butter";
      break;
    case "dark":
      band = "gm-band-dark";
      break;
    default: {
      const exhaustive: never = tone;
      band = exhaustive;
    }
  }
  return (
    <section id={id} className={`${band} ${className}`.trim()}>
      <div className={`${narrow ? "gm-container-narrow" : "gm-container"} gm-section`}>
        {children}
      </div>
    </section>
  );
}
