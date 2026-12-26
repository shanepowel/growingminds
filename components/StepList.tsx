import { site } from "@/content/site";
import { withSocialIcons } from "@/components/site/SocialIcon";

/** "Getting started" on /curriculum: four-column editorial sequence with Fraunces numerals. */
export function StepList() {
  return (
    <ol className="m-0 grid list-none grid-cols-1 gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {site.gettingStarted.map((step) => (
        <li key={step.n} className="border-t-2 border-ink/20 pt-5">
          <span className="gm-numeral mb-2.5 block text-[22px] text-accent-text">
            {step.n}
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
