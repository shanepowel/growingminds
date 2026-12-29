"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { Check, Plus } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";
import { facebookHref } from "@/lib/content";
import { submitEnquiry, type EnquiryState } from "@/app/contact/actions";
import { Turnstile } from "./Turnstile";
import { SocialIcon } from "./SocialIcon";
import { Chip } from "@/components/Chip";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initialState: EnquiryState = { status: "idle" };

export function ContactForm({
  defaultMessage,
  defaultSubjects,
  defaultMode,
}: {
  defaultMessage?: string;
  defaultSubjects?: string[];
  defaultMode?: string;
}) {
  const isWaitlist = site.status === "waitlist";
  const copy = isWaitlist ? site.form.waitlist : site.form.accepting;

  const [state, formAction, isPending] = useActionState(submitEnquiry, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  // React 19 dispatches a form reset after a server action. Radix Checkbox
  // resets to unchecked when it sees that event, which would clear a ticked
  // consent box on validation failure. These inputs are controlled already.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const keepControlledValues = (event: Event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    };
    form.addEventListener("reset", keepControlledValues, true);
    return () => form.removeEventListener("reset", keepControlledValues, true);
  }, []);

  const [subjects, setSubjects] = useState<string[]>(defaultSubjects ?? []);
  const [mode, setMode] = useState<string>(defaultMode ?? "");
  const [yearGroup, setYearGroup] = useState<string>("");
  const [consent, setConsent] = useState(false);
  // Open when a link has filled something in here that the parent should see.
  const [showMore, setShowMore] = useState(
    Boolean(
      defaultSubjects?.length ||
        defaultMode ||
        (defaultMessage && defaultMessage !== site.form.defaultMessage),
    ),
  );
  const [fields, setFields] = useState({
    name: "",
    email: "",
    phone: "",
    message: defaultMessage ?? "",
  });

  const [clearedErrors, setClearedErrors] = useState<
    Partial<Record<"name" | "email" | "yearGroup" | "message" | "consent", true>>
  >({});

  useEffect(() => {
    setClearedErrors({});
  }, [state]);

  const clearError = (key: "name" | "email" | "yearGroup" | "message" | "consent") => {
    setClearedErrors((cur) => (cur[key] ? cur : { ...cur, [key]: true }));
  };

  const bind = (key: keyof typeof fields) => ({
    value: fields[key],
    onChange: (e: { target: { value: string } }) => {
      setFields((f) => ({ ...f, [key]: e.target.value }));
      if (key === "name" || key === "email" || key === "message") clearError(key);
    },
  });

  const serverErrors = state.errors ?? {};
  const errors = {
    name: clearedErrors.name ? undefined : serverErrors.name,
    email: clearedErrors.email ? undefined : serverErrors.email,
    yearGroup: clearedErrors.yearGroup ? undefined : serverErrors.yearGroup,
    message: clearedErrors.message ? undefined : serverErrors.message,
    consent: clearedErrors.consent ? undefined : serverErrors.consent,
    form: serverErrors.form,
  };

  useEffect(() => {
    if (state.status !== "success") return;
    window.scrollTo(0, 0);
  }, [state.status]);

  if (state.status === "success") {
    return (
      <div className="gm-card">
        <div
          aria-hidden
          className="mb-5 inline-flex size-11 items-center justify-center rounded-[6px] bg-ink text-white"
        >
          <Check size={22} strokeWidth={2.5} />
        </div>
        <h2 className="mb-2.5 text-[28px]">{site.form.success.title}</h2>
        <p className="mt-0 mb-6 text-[16px] leading-[1.7] text-body">
          {site.form.success.lead}
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${site.business.email}`} className="gm-btn gm-btn-primary">
            Email me
          </a>
          <a
            href={facebookHref()}
            target="_blank"
            rel="noreferrer"
            className="gm-btn gm-btn-secondary"
          >
            <SocialIcon name="facebook" size={16} />
            Message on Facebook
          </a>
        </div>
      </div>
    );
  }

  const toggleSubject = (label: string) =>
    setSubjects((cur) => (cur.includes(label) ? cur.filter((x) => x !== label) : [...cur, label]));

  return (
    <form ref={formRef} action={formAction} className="gm-card">
      <h2 className="mb-1.5 text-[26px]">{copy.title}</h2>
      <p className="mt-0 mb-6 text-[15.5px] leading-[1.6] text-body">{copy.lead}</p>

      <FieldGroup>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field data-invalid={errors.name ? true : undefined}>
            <FieldLabel htmlFor="gm-name">Your name</FieldLabel>
            <Input
              id="gm-name"
              name="name"
              {...bind("name")}
              type="text"
              autoComplete="name"
              placeholder="Jo Bloggs"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "gm-name-error" : undefined}
            />
            {errors.name && <FieldError id="gm-name-error">{errors.name}</FieldError>}
          </Field>

          <Field data-invalid={errors.email ? true : undefined}>
            <FieldLabel htmlFor="gm-email">Email</FieldLabel>
            <Input
              id="gm-email"
              name="email"
              {...bind("email")}
              type="email"
              autoComplete="email"
              placeholder="jo@example.com"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "gm-email-error" : undefined}
            />
            {errors.email && <FieldError id="gm-email-error">{errors.email}</FieldError>}
          </Field>
        </div>

        <FieldSet data-invalid={errors.yearGroup ? true : undefined}>
          <FieldLegend>Child&rsquo;s year group</FieldLegend>
          <div
            className="flex flex-wrap gap-2"
            role="radiogroup"
            aria-label="Child's year group"
            aria-invalid={!!errors.yearGroup}
            aria-describedby={errors.yearGroup ? "gm-year-error" : undefined}
          >
            {site.form.yearGroups.map((y) => (
              <Chip
                key={y}
                label={y}
                role="radio"
                selected={yearGroup === y}
                onToggle={() => {
                  setYearGroup(y);
                  clearError("yearGroup");
                }}
              />
            ))}
          </div>
          {yearGroup && <input type="hidden" name="yearGroup" value={yearGroup} />}
          {errors.yearGroup && <FieldError id="gm-year-error">{errors.yearGroup}</FieldError>}
        </FieldSet>

        <details
          open={showMore || Boolean(errors.message)}
          onToggle={(e) => setShowMore(e.currentTarget.open)}
          className="group rounded-[10px] border border-rule"
        >
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 text-[15px] font-semibold text-ink hover:text-green [&::-webkit-details-marker]:hidden">
            <span>{site.form.moreDetail}</span>
            <Plus
              size={17}
              strokeWidth={1.75}
              aria-hidden
              className="transition-transform duration-150 group-open:rotate-45"
            />
          </summary>
          <FieldGroup className="border-t border-rule p-4">
            <Field>
              <FieldLabel htmlFor="gm-phone">
                Phone <span className="font-normal text-muted">(optional)</span>
              </FieldLabel>
              <Input
                id="gm-phone"
                name="phone"
                {...bind("phone")}
                type="tel"
                autoComplete="tel"
                placeholder="07000 000000"
              />
            </Field>

            <FieldSet>
              <FieldLegend>
                Subjects you are interested in{" "}
                <span className="font-normal text-muted">(optional)</span>
              </FieldLegend>
              <div className="flex flex-wrap gap-2">
                {site.subjects.map((s) => (
                  <Chip
                    key={s.slug}
                    label={s.title}
                    selected={subjects.includes(s.title)}
                    onToggle={() => toggleSubject(s.title)}
                  />
                ))}
              </div>
              {subjects.map((s) => (
                <input key={s} type="hidden" name="subjects" value={s} />
              ))}
            </FieldSet>

            <FieldSet>
              <FieldLegend>
                Where would you like sessions?{" "}
                <span className="font-normal text-muted">(optional)</span>
              </FieldLegend>
              <div className="flex flex-wrap gap-2">
                {site.form.modeOptions.map((m) => (
                  <Chip
                    key={m.id}
                    label={m.label}
                    selected={mode === m.id}
                    onToggle={() => setMode((cur) => (cur === m.id ? "" : m.id))}
                  />
                ))}
              </div>
              {mode && <input type="hidden" name="mode" value={mode} />}
            </FieldSet>

            <Field data-invalid={errors.message ? true : undefined}>
              <FieldLabel htmlFor="gm-msg">
                How can I help? <span className="font-normal text-muted">(optional)</span>
              </FieldLabel>
              <Textarea
                id="gm-msg"
                name="message"
                rows={4}
                {...bind("message")}
                placeholder="A sentence or two about how your child is getting on and what you would like help with."
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "gm-msg-error" : "gm-msg-hint"}
              />
              {errors.message ? (
                <FieldError id="gm-msg-error">{errors.message}</FieldError>
              ) : (
                <FieldDescription id="gm-msg-hint">
                  {site.form.messageOptional} {site.form.childDataHint}
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </details>

        <Field data-invalid={errors.consent ? true : undefined}>
          <FieldLabel
            htmlFor="gm-consent"
            className={cn(
              "mb-0 cursor-pointer items-start gap-3 rounded-[6px] border bg-paper-warm p-3.5 font-normal",
              errors.consent ? "border-danger" : "border-rule",
            )}
          >
            <Checkbox
              id="gm-consent"
              checked={consent}
              onCheckedChange={(v) => {
                setConsent(v === true);
                if (v === true) clearError("consent");
              }}
              aria-invalid={!!errors.consent}
              aria-describedby={errors.consent ? "gm-consent-error" : undefined}
              className="mt-0.5"
            />
            <span className="text-[14.5px] leading-[1.55] font-normal text-body-dark">
              I am happy for Sam to use these details to reply to my enquiry, as described in the{" "}
              <Link
                href="/policies?tab=privacy"
                className="underline decoration-rule-strong underline-offset-3"
              >
                privacy notice
              </Link>
              .
            </span>
          </FieldLabel>
          {consent && <input type="hidden" name="consent" value="on" />}
          {errors.consent && <FieldError id="gm-consent-error">{errors.consent}</FieldError>}
        </Field>

        <Turnstile resetKey={state} />

        {errors.form && (
          <div
            role="alert"
            className="rounded-[6px] border border-danger/40 bg-danger/5 px-4 py-3 text-[14.5px] font-semibold text-danger"
          >
            {errors.form}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-4 pt-1">
          <button
            type="submit"
            disabled={isPending}
            className="gm-btn gm-btn-accent disabled:opacity-75"
          >
            <span>{isPending ? "Sending..." : copy.submit}</span>
          </button>
          <p className="m-0 text-[13.5px] leading-[1.5] text-muted">
            Protected by an invisible spam check.
            <br />
            No cookies, no marketing lists.
          </p>
        </div>
      </FieldGroup>
    </form>
  );
}
