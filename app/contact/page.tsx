import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { facebookHref, instagramHref, hasHref } from "@/lib/content";
import { SocialIcon, withSocialIcons } from "@/components/site/SocialIcon";
import { PageIntro } from "@/components/PageIntro";
import { ContactForm } from "@/components/site/ContactForm";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Send an enquiry about KS1 tutoring in Waterlooville, the surrounding areas or online. Sam replies within one working day. Message on Facebook or Instagram too.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ enquiry?: string | string[] }>;
}) {
  const { enquiry } = await searchParams;
  const prefill = typeof enquiry === "string" ? site.form.prefill[enquiry] : undefined;
  const paused = site.status === "paused";
  const fbHref = facebookHref();
  const igHref = instagramHref();
  const showBooking = site.booking.enabled && hasHref(site.booking.calUrl);

  return (
    <PageIntro
      kicker="Enquiries"
      title="Get in touch"
      lead={withSocialIcons(
        "Tell me a little about your child and what would help most. I reply within one working day, and the first 15 minute chat is always free with no obligation. You can also message me on Facebook or Instagram if that is easier.",
      )}
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {paused ? (
            <div className="gm-card">
              <p className="gm-eyebrow mt-0 mb-2">Availability</p>
              <h2 className="mb-3 text-[26px]">{site.form.paused.title}</h2>
              <p className="m-0 text-[16px] leading-[1.7] text-body">
                {site.form.paused.lead}
              </p>
            </div>
          ) : (
            <ContactForm defaultMessage={prefill} />
          )}
        </div>

        <div className="grid gap-6 lg:col-span-5">
          <div className="gm-card-dark">
            <div className="mb-6 flex items-center gap-4">
              <Image
                src="/brand/sam-avatar.webp"
                alt={`${site.tutor.name}, your tutor`}
                width={56}
                height={56}
                className="shrink-0 rounded-[8px] border border-white/25 object-cover"
              />
              <div>
                <p className="m-0 font-mono text-[11px] tracking-[0.12em] text-ochre-soft uppercase">
                  Direct contact
                </p>
                <h2 className="mt-1 text-[23px] text-white">Or reach me directly</h2>
              </div>
            </div>

            <div className="divide-y divide-white/15 border-y border-white/15">
              <a
                href={`mailto:${site.business.email}`}
                className="group flex items-start gap-3.5 py-4 text-white no-underline hover:text-white hover:no-underline"
              >
                <Mail
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden
                  className="mt-1 shrink-0 text-on-dark"
                />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold break-words text-white group-hover:underline group-hover:underline-offset-3">
                    {site.business.email}
                  </span>
                  <span className="mt-0.5 block text-[13.5px] text-on-dark">
                    {site.business.emailNote}
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="mt-1 shrink-0 text-on-dark/70 transition-colors group-hover:text-white"
                />
              </a>

              <a
                href={fbHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3.5 py-4 text-white no-underline hover:text-white hover:no-underline"
              >
                <span className="mt-1 shrink-0 text-on-dark">
                  <SocialIcon name="facebook" size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-white group-hover:underline group-hover:underline-offset-3">
                    {site.business.facebookPageName}
                  </span>
                  <span className="mt-0.5 block text-[13.5px] text-on-dark">
                    Message me on Facebook for enquiries and bookings
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="mt-1 shrink-0 text-on-dark/70 transition-colors group-hover:text-white"
                />
              </a>

              <a
                href={igHref}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3.5 py-4 text-white no-underline hover:text-white hover:no-underline"
              >
                <span className="mt-1 shrink-0 text-on-dark">
                  <SocialIcon name="instagram" size={18} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-white group-hover:underline group-hover:underline-offset-3">
                    {site.business.instagramHandle}
                  </span>
                  <span className="mt-0.5 block text-[13.5px] text-on-dark">
                    Follow on Instagram for tips and updates
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="mt-1 shrink-0 text-on-dark/70 transition-colors group-hover:text-white"
                />
              </a>
            </div>

            <p className="mt-5 mb-0 text-[14px] leading-[1.6] text-on-dark">
              I reply within one working day, usually sooner.
            </p>
          </div>

          {showBooking && (
            <div className="gm-card">
              <p className="gm-eyebrow mt-0 mb-2">Calendar</p>
              <h2 className="mb-2 text-[22px]">{site.booking.title}</h2>
              <p className="mt-0 mb-4 text-[15px] leading-[1.6] text-body">
                {site.booking.body}
              </p>
              <iframe
                src={site.booking.calUrl}
                title="Book a free 15 minute chat"
                className="min-h-[420px] w-full rounded-[6px] border border-rule"
              />
            </div>
          )}
        </div>
      </div>
    </PageIntro>
  );
}
