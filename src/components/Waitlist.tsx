import { ArrowRight } from "lucide-react";

/**
 * Final conversion band that the "Join Waitlist" CTAs anchor to.
 * The form is presentational (no backend) and safe to wire up later.
 */
export default function Waitlist() {
  return (
    <section id="waitlist" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-accent px-6 py-14 text-center sm:px-12">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Be first in line when HoneyDew launches
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/85">
            Join the waitlist and get early access, founder pricing, and product
            updates straight to your inbox.
          </p>

          <form
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            action="#"
          >
            <label htmlFor="waitlist-email" className="sr-only">
              Email address
            </label>
            <input
              id="waitlist-email"
              type="email"
              required
              placeholder="you@example.com"
              className="w-full rounded-lg border border-transparent bg-white px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:ring-2 focus:ring-white/60"
            />
            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-ink/90"
            >
              Join Waitlist
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>

          <p className="mt-4 text-xs text-white/70">
            No spam, ever. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
}
