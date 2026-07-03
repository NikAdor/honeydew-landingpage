import { ArrowRight, Sparkles } from "lucide-react";

/**
 * Above-the-fold hero: eyebrow badge, bold headline, sub-headline,
 * primary "Join Waitlist" CTA and a lightweight trust strip.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Soft accent glow behind the headline */}
      <div className="hero-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pt-28 lg:px-8">
        {/* Eyebrow */}
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
          <Sparkles className="h-3.5 w-3.5 text-accent" />
          Now accepting early access
        </span>

        {/* Headline */}
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
          The digital marketplace where{" "}
          <span className="text-accent">ideas get sold</span>
        </h1>

        {/* Sub-headline */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          HoneyDew is the modern platform for creators, teachers, marketers, and
          students to buy and sell digital products — courses, templates,
          e-books, and more — all in one beautifully simple place.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#waitlist"
            className="group inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-base font-semibold text-white shadow-sm transition-all hover:bg-accent-hover hover:shadow-md"
          >
            Join Waitlist
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-lg border border-line bg-background px-6 py-3 text-base font-semibold text-ink transition-colors hover:bg-surface"
          >
            See how it works
          </a>
        </div>

        {/* Trust strip */}
        <p className="mt-6 text-sm text-muted">
          Free to join · No credit card required · Built for every kind of
          creator
        </p>
      </div>
    </section>
  );
}
