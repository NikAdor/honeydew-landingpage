import TypewriterHeading from "./TypewriterHeading";

const HEADING_DARK =
  "A fresh marketplace where people connect, sell, and grow. ";
const HEADING_LIGHT = "Where products and services grow naturally.";

/**
 * Left hero column: typewriter headline, "Start Project" CTA (revealed
 * after typing completes), and the collaborative cursor badge.
 */
export default function HeroLeft() {
  return (
    <div className="hero-left">
      <TypewriterHeading
        dark={HEADING_DARK}
        light={HEADING_LIGHT}
        speed={35}
        startDelay={400}
      />

      <div className="hero-cta">
        <div className="btn-border-wrap">
          <a
            href="https://www.facebook.com/thehoneydew.ph"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--start"
          >
            <span className="btn-label">
              Join Waitlist
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      <div className="cursor-el" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 3l7.5 17 2.2-7.3L21 10.5 4 3z"
            fill="#5dab42"
            stroke="#fff"
            strokeWidth="1"
          />
        </svg>
        <span className="cursor-badge">HoneyDew</span>
      </div>
    </div>
  );
}
