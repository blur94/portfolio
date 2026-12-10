"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

import { observeReveal } from "@/lib/reveal";

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Delay before this element starts, in ms. Use multiples of 80 to stagger siblings. */
  delay?: number;
}

/**
 * Reveal: fades its children in and raises them 16px the first time they scroll into view.
 * The hidden start state lives in globals.css under html.js, so the server HTML is
 * visible without JavaScript, and prefers-reduced-motion shows it at once.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return observeReveal(ref.current);
  }, []);

  return (
    <div
      ref={ref}
      data-reveal=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
