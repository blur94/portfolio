"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";

import { observeReveal } from "@/lib/reveal";

export interface WordRiseSegment {
  text: string;
  className?: string;
}

interface WordRiseProps {
  segments: WordRiseSegment[];
  as?: "h2" | "h3" | "p";
  className?: string;
  id?: string;
  /** Delay before the first word starts, in ms. */
  delay?: number;
}

/**
 * WordRise: a Visby heading whose words rise one after another from below a mask
 * the first time it scrolls into view. For Visby text only: the mask clips the
 * italic swashes of Instrument Serif, so serif headings should use Reveal instead.
 * Each segment can carry its own class, for two-tone headings.
 */
export function WordRise({ segments, as: Tag = "h2", className, id, delay = 0 }: WordRiseProps) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    return observeReveal(ref.current);
  }, []);

  let wordIndex = 0;

  return (
    <Tag
      ref={ref}
      id={id}
      data-word-rise=""
      className={className}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
    >
      {segments.map((segment, segmentIndex) => {
        const words = segment.text.trim().split(/\s+/);
        return (
          <span key={segmentIndex} className={segment.className}>
            {words.map((word, i) => {
              const index = wordIndex++;
              return (
                <Fragment key={i}>
                  <span className="word-rise-word">
                    <span
                      className="word-rise-inner"
                      style={{ "--word-index": index } as CSSProperties}
                    >
                      {word}
                    </span>
                  </span>
                  {i < words.length - 1 || segmentIndex < segments.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
