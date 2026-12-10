"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface ExperienceTimelineProps {
  children: ReactNode;
  className?: string;
}

/**
 * ExperienceTimeline: the ordered list behind the About page's experience rows.
 * Marks the row crossing a line 40% down the viewport with data-active, so the
 * rows can style the one being read (after Eleven Energy's `.val.is-on`).
 * Emphasis is additive only: without JavaScript, or before any row is active,
 * every row shows at full strength. Rows are direct `li` children.
 */
export function ExperienceTimeline({ children, className }: ExperienceTimelineProps) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list || !("IntersectionObserver" in window)) return;

    const rows = Array.from(list.children).filter(
      (node): node is HTMLLIElement => node instanceof HTMLLIElement
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const row = entry.target as HTMLElement;
          if (entry.isIntersecting) row.dataset.active = "";
          else delete row.dataset.active;
        }
      },
      { rootMargin: "-40% 0px -59% 0px", threshold: 0 }
    );

    rows.forEach((row) => observer.observe(row));

    return () => {
      observer.disconnect();
      rows.forEach((row) => delete row.dataset.active);
    };
  }, []);

  return (
    <ol ref={ref} className={className}>
      {children}
    </ol>
  );
}
