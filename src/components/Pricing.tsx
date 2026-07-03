import { Check } from "lucide-react";

type Plan = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "Starter",
    price: "$0",
    cadence: "/mo",
    description: "Everything you need to launch your first digital product.",
    features: [
      "Up to 5 products",
      "Branded storefront",
      "Instant payouts",
      "Community support",
    ],
    cta: "Join Waitlist",
  },
  {
    name: "Pro",
    price: "$19",
    cadence: "/mo",
    description: "For growing creators who want to scale their sales.",
    features: [
      "Unlimited products",
      "Advanced analytics",
      "Lower transaction fees",
      "Custom domain",
      "Priority support",
    ],
    cta: "Join Waitlist",
    highlighted: true,
  },
];

/**
 * Two-tier pricing with a clearly recommended "Pro" plan.
 */
export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Simple pricing that grows with you
          </h2>
          <p className="mt-4 text-lg text-muted">
            Start free, upgrade when you&apos;re ready. No hidden fees, cancel
            anytime.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 md:grid-cols-2">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all hover:shadow-lg ${
                plan.highlighted
                  ? "border-accent bg-background shadow-md ring-1 ring-accent/30"
                  : "border-line bg-background"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                  Recommended
                </span>
              )}

              <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
              <p className="mt-2 text-sm text-muted">{plan.description}</p>

              <div className="mt-6 flex items-end gap-1">
                <span className="text-4xl font-bold tracking-tight text-ink">
                  {plan.price}
                </span>
                <span className="pb-1 text-sm text-muted">{plan.cadence}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-ink"
                  >
                    <Check className="h-4 w-4 shrink-0 text-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                className={`mt-8 inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition-all ${
                  plan.highlighted
                    ? "bg-accent text-white hover:bg-accent-hover hover:shadow-md"
                    : "border border-line bg-background text-ink hover:bg-surface"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
