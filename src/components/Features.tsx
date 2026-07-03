import {
  Store,
  Wallet,
  BarChart3,
  ShieldCheck,
  Palette,
  Zap,
  type LucideIcon,
} from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Store,
    title: "Your storefront in minutes",
    description:
      "Launch a polished, branded shop for your digital products without writing a single line of code.",
  },
  {
    icon: Wallet,
    title: "Instant, secure payouts",
    description:
      "Get paid the moment a sale closes with transparent fees and support for global payment methods.",
  },
  {
    icon: BarChart3,
    title: "Insightful analytics",
    description:
      "Understand what converts with clear dashboards for revenue, traffic, and customer behavior.",
  },
  {
    icon: ShieldCheck,
    title: "Buyer & seller protection",
    description:
      "Automatic license delivery and fraud protection keep every transaction safe and trustworthy.",
  },
  {
    icon: Palette,
    title: "Made for creators",
    description:
      "Sell courses, templates, e-books, or presets with flexible product types built for any niche.",
  },
  {
    icon: Zap,
    title: "Lightning-fast checkout",
    description:
      "A frictionless one-click checkout keeps customers moving from interest to purchase.",
  },
];

/**
 * Responsive benefits grid: 1 column on mobile, 2 on tablet, 3 on desktop.
 */
export default function Features() {
  return (
    <section id="features" className="scroll-mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Everything you need to sell what you know
          </h2>
          <p className="mt-4 text-lg text-muted">
            HoneyDew handles the hard parts of running a digital business so you
            can focus on creating.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-line bg-background p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
