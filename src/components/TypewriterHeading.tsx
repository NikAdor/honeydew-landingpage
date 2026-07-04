"use client";

import { useEffect, useState } from "react";

type TypewriterHeadingProps = {
  /** Portion of the heading rendered in dark text (typed first). */
  dark: string;
  /** Portion rendered in light text (typed after `dark`). */
  light: string;
  /** Milliseconds per character. */
  speed?: number;
  /** Delay before typing begins, in milliseconds. */
  startDelay?: number;
};

/**
 * Types the heading character by character with a blinking accent cursor.
 * The cursor disappears once the full text has been typed.
 */
export default function TypewriterHeading({
  dark,
  light,
  speed = 35,
  startDelay = 400,
}: TypewriterHeadingProps) {
  const full = dark + light;
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  useEffect(() => {
    if (!started || count >= full.length) return;
    const t = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(t);
  }, [started, count, full.length, speed]);

  const typed = full.slice(0, count);
  const done = count >= full.length;

  return (
    <h1 className="hero-heading">
      <span className="heading-dark">{typed.slice(0, dark.length)}</span>
      <span className="heading-light">{typed.slice(dark.length)}</span>
      {!done && <span className="type-cursor" aria-hidden="true" />}
    </h1>
  );
}
