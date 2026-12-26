import { site } from "@/content/site";
import { withSocialIcons } from "@/components/site/SocialIcon";

/** "Getting started" on /curriculum: ruled four-column editorial sequence. */
export function StepList() {
  return (
    <ol className="m-0 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {site.gettingStarted.map((step) => (
        <li key={step.n} className="border-t border-ink/30 pt-5">
          <span className="mb-3 block font-mono text-[12.5px] font-medium tracking-[0.12em] text-ochre">
            STEP {step.n}
          </span>
          <p className="mt-0 mb-2 font-display text-[22px] font-medium leading-snug text-ink">
            {step.title}
          </p>
          <p className="m-0 text-[15px] leading-[1.65] text-body">
            {withSocialIcons(step.body)}
          </p>
        </li>
      ))}
    </ol>
  );
}
