"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ScrollStatementProps {
  /** Plain text. Each word brightens in turn as the paragraph scrolls through view. */
  text: string;
  className?: string;
}

/**
 * ScrollStatement: a paragraph whose words go from dim to full strength as it
 * scrolls through the viewport, tied to scroll position (scrubbed).
 * Adapted from React Bits' Scroll Reveal, cut down to the fade-by-word case.
 * The server HTML is the full-strength text, so it reads normally without
 * JavaScript, and prefers-reduced-motion leaves it untouched.
 */
export function ScrollStatement({ text, className }: ScrollStatementProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll("[data-word]"),
        { opacity: 0.2 },
        {
          opacity: 1,
          ease: "none",
          stagger: 0.1,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const words = text.trim().split(/\s+/);

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <span key={index} data-word="">
          {word}
          {index < words.length - 1 ? " " : ""}
        </span>
      ))}
    </p>
  );
}
