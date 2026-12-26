import { PortableText, type PortableTextComponents, type PortableTextBlock } from "@portabletext/react";
import { Check } from "lucide-react";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mt-0 mb-5 text-[17px] leading-[1.78] text-body-dark">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-10 mb-3.5 text-[26px] leading-[1.2]">{children}</h2>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-0 mb-6 grid list-none gap-2.5 border-y border-rule py-4 pl-0">
        {children}
      </ul>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex items-start gap-3">
        <Check
          size={16}
          strokeWidth={2}
          aria-hidden
          className="mt-1.5 shrink-0 text-green"
        />
        <span className="text-[16.5px] leading-[1.65] text-body-dark">{children}</span>
      </li>
    ),
  },
};

/** Renders an insight body (Portable Text) from Sanity or the local fallback. */
export function InsightBody({ value }: { value: PortableTextBlock[] }) {
  return <PortableText value={value} components={components} />;
}
