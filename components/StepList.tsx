import { site } from "@/content/site";
import { withSocialIcons } from "@/components/site/SocialIcon";

/** "How we get started" on the home page: numbered rows on phones, columns from sm up. */
export function StepList() {
  return (
    <ol className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {site.gettingStarted.map((step) => (
        <li key={step.n} className="grid grid-cols-[2.5rem_1fr] border-t-2 border-ink/20 pt-4 sm:block sm:pt-5">
          <span className="gm-numeral row-span-2 block text-[22px] sm:mb-2.5 text-accent-text">
            {step.n}
          </span>
          <p className="mt-0 mb-1 font-display text-[19px] sm:mb-2 sm:text-[22px] font-medium leading-snug text-ink">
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
