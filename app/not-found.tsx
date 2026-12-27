import { LogoMark } from "@/components/LogoMark";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="gm-container-narrow py-24 text-center md:py-28">
      <div className="mb-6 grid place-items-center">
        <LogoMark size={84} />
      </div>
      <p className="gm-eyebrow mt-0 mb-3">404 &middot; Page not found</p>
      <h1 className="mx-auto mb-4 max-w-[16ch]" style={{ fontSize: "var(--text-h1-page)" }}>
        This page has wandered off
      </h1>
      <p className="mx-auto mt-0 mb-8 max-w-[46ch] text-[17px] leading-[1.65] text-body">
        It happens to the best of us. Let&rsquo;s get you back to somewhere useful.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button href="/">Back to the home page</Button>
        <Button href="/contact" variant="secondary">
          Book a free chat
        </Button>
      </div>
    </section>
  );
}
