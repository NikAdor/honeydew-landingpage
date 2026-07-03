import { Star } from "lucide-react";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "I replaced three different tools with HoneyDew. Setting up my course store took an afternoon and sales started the same week.",
    name: "Amara Okafor",
    role: "Course Creator",
    initials: "AO",
  },
  {
    quote:
      "As a teacher, selling my lesson plans used to be a hassle. Now my classroom resources reach educators worldwide.",
    name: "Daniel Reyes",
    role: "High School Teacher",
    initials: "DR",
  },
  {
    quote:
      "The analytics alone are worth it. I finally know which marketing templates actually convert for my audience.",
    name: "Priya Nair",
    role: "Marketing Consultant",
    initials: "PN",
  },
];

// Placeholder wordmarks standing in for future client logos.
const LOGOS = ["Northwind", "Lumen", "Craftly", "Studio9", "Evergreen"];

/**
 * Social proof: a row of trusted-by logo placeholders followed by a
 * three-up grid of testimonial cards.
 */
export default function SocialProof() {
  return (
    <section id="testimonials" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Trusted-by logos */}
        <p className="text-center text-sm font-medium uppercase tracking-wide text-muted">
          Trusted by creators and teams everywhere
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {LOGOS.map((logo) => (
            <span
              key={logo}
              className="text-xl font-semibold text-muted/60 transition-colors hover:text-ink"
            >
              {logo}
            </span>
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-line bg-background p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex gap-0.5 text-accent">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent">
                  {t.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    {t.name}
                  </span>
                  <span className="block text-xs text-muted">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
