"use client";

type ChipRole = "checkbox" | "radio";

type Props = {
  label: string;
  selected?: boolean;
  onToggle?: () => void;
  role?: ChipRole;
};

/** Static area chip when onToggle is absent; selectable control when present. */
export function Chip({ label, selected, onToggle, role = "checkbox" }: Props) {
  const cls = `gm-chip ${selected ? "gm-chip-on" : ""}`.trim();
  if (!onToggle) return <span className={cls}>{label}</span>;

  switch (role) {
    case "checkbox":
      return (
        <button type="button" role="checkbox" aria-checked={!!selected} onClick={onToggle} className={cls}>
          {label}
        </button>
      );
    case "radio":
      return (
        <button type="button" role="radio" aria-checked={!!selected} onClick={onToggle} className={cls}>
          {label}
        </button>
      );
    default: {
      const exhaustive: never = role;
      return exhaustive;
    }
  }
}
