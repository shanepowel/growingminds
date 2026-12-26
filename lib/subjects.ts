/**
 * Book-spine accent colours drawn from the KS1 desk books in Sam's hero
 * photograph (Maths blue, Early Reading marigold, Phonics meadow green,
 * Handwriting terracotta berry, Writing plum ink).
 */
export type SubjectSlug =
  | "maths"
  | "early-reading"
  | "phonics"
  | "handwriting"
  | "writing";

type SpineStyle = {
  spine: string;
  dot: string;
  wash: string;
};

export function subjectSpine(slug: string): SpineStyle {
  switch (slug as SubjectSlug) {
    case "maths":
      return {
        spine: "bg-book-maths",
        dot: "bg-book-maths",
        wash: "border-book-maths/25 bg-[#F2F6F9]",
      };
    case "early-reading":
      return {
        spine: "bg-book-reading",
        dot: "bg-book-reading",
        wash: "border-book-reading/30 bg-[#FBF6E9]",
      };
    case "phonics":
      return {
        spine: "bg-book-phonics",
        dot: "bg-book-phonics",
        wash: "border-book-phonics/25 bg-[#F0F6F2]",
      };
    case "handwriting":
      return {
        spine: "bg-book-handwriting",
        dot: "bg-book-handwriting",
        wash: "border-book-handwriting/25 bg-[#FBF2F0]",
      };
    case "writing":
      return {
        spine: "bg-book-writing",
        dot: "bg-book-writing",
        wash: "border-book-writing/25 bg-[#F5F2F8]",
      };
    default:
      return {
        spine: "bg-accent",
        dot: "bg-accent",
        wash: "border-rule bg-paper-warm",
      };
  }
}
