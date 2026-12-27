import { Check } from "lucide-react";

/** Editorial checklist with crisp stroke checks and optional hairline dividers. */
export function CheckList({
  items,
  divided,
}: {
  items: readonly string[];
  divided?: boolean;
}) {
  return (
    <ul className="m-0 list-none p-0">
      {items.map((item) => (
        <li
          key={item}
          className={`flex items-start gap-3 py-2.5 ${
            divided ? "border-b border-rule first:border-t" : ""
          }`}
        >
          <Check
            size={16}
            strokeWidth={2}
            aria-hidden
            className="mt-1 shrink-0 text-green"
          />
          <span className="text-[15.5px] leading-[1.55] text-body-dark">{item}</span>
        </li>
      ))}
    </ul>
  );
}
