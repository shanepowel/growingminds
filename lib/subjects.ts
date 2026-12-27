/**
 * British KS1 exercise-book palette matched directly to the real coloured
 * books on Sam's desk in hero.webp and her hand-drawn crayon logo.
 */
export type SubjectSlug =
  | "maths"
  | "early-reading"
  | "phonics"
  | "handwriting"
  | "writing";

export type BookTheme = {
  spine: string;
  dot: string;
  cover: string;
  border: string;
  wash: string;
  accentText: string;
  tag: string;
};

export function subjectSpine(slug: string): BookTheme {
  switch (slug as SubjectSlug) {
    case "maths":
      return {
        spine: "bg-book-maths",
        dot: "bg-book-maths",
        cover: "bg-[#EBF4FB]",
        border: "border-[#CBE1F2] hover:border-book-maths",
        wash: "border-[#CBE1F2] bg-[#F2F8FD]",
        accentText: "text-[#1D5378]",
        tag: "Number & fluency",
      };
    case "early-reading":
      return {
        spine: "bg-book-reading",
        dot: "bg-book-reading",
        cover: "bg-[#FDF4D4]",
        border: "border-[#EEDC9C] hover:border-book-reading",
        wash: "border-[#EEDC9C] bg-[#FEF9E7]",
        accentText: "text-[#80550D]",
        tag: "Decoding & joy",
      };
    case "phonics":
      return {
        spine: "bg-book-phonics",
        dot: "bg-book-phonics",
        cover: "bg-[#E8F5EC]",
        border: "border-[#C2E2CD] hover:border-book-phonics",
        wash: "border-[#C2E2CD] bg-[#F1FAF4]",
        accentText: "text-[#1B5C3A]",
        tag: "School scheme matched",
      };
    case "handwriting":
      return {
        spine: "bg-book-handwriting",
        dot: "bg-book-handwriting",
        cover: "bg-[#FCECEF]",
        border: "border-[#F1CAD2] hover:border-book-handwriting",
        wash: "border-[#F1CAD2] bg-[#FEF4F6]",
        accentText: "text-[#8F2F45]",
        tag: "Grip & formation",
      };
    case "writing":
      return {
        spine: "bg-book-writing",
        dot: "bg-book-writing",
        cover: "bg-[#F1EDF9]",
        border: "border-[#D7CBEB] hover:border-book-writing",
        wash: "border-[#D7CBEB] bg-[#F7F4FC]",
        accentText: "text-[#4D3B73]",
        tag: "Sentences & ideas",
      };
    default:
      return {
        spine: "bg-green",
        dot: "bg-green",
        cover: "bg-paper-warm",
        border: "border-rule hover:border-ink",
        wash: "border-rule bg-paper-warm",
        accentText: "text-green",
        tag: "Key Stage 1",
      };
  }
}
