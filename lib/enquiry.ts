import { site } from "@/content/site";

export type EnquirySearchParams = {
  enquiry?: string | string[];
  subject?: string | string[];
  mode?: string | string[];
};

export type EnquiryDefaults = {
  message: string;
  subjects: string[];
  mode: string;
};

function firstParam(value: string | string[] | undefined): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

function subjectTitle(slug: string): string | undefined {
  const needle = slug.toLowerCase();
  return site.subjects.find((subject) => subject.slug === needle)?.title;
}

function knownMode(id: string): string {
  const needle = id.toLowerCase();
  return site.form.modeOptions.some((mode) => mode.id === needle) ? needle : "";
}

/** Resolves contact-page query parameters into form defaults. Unknown values are ignored. */
export function enquiryDefaults(params: EnquirySearchParams): EnquiryDefaults {
  const enquiry = firstParam(params.enquiry);
  const subjectSlug = firstParam(params.subject);
  const modeParam = firstParam(params.mode);
  const subject = subjectSlug ? subjectTitle(subjectSlug) : undefined;

  const subjects = subject ? [subject] : [];
  const mode = modeParam ? knownMode(modeParam) : "";

  let message = "";
  if (enquiry && site.form.prefill[enquiry]) {
    message = site.form.prefill[enquiry];
  } else if (subject) {
    message = `I would like help with ${subject}.`;
  }

  return { message, subjects, mode };
}
