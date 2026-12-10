"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container } from "@/components/Container";
import { CoverImage } from "@/components/CoverImage";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import type { Work } from "@/lib/works";

export type FilmStripFrame = Pick<
  Work,
  "slug" | "title" | "category" | "year" | "coverImage" | "coverCrop"
>;

interface FilmStripProps {
  frames: FilmStripFrame[];
  id: string;
  kicker: string;
  title: string;
  titleDim?: string;
}

/* Left and right padding of the track, so the first frame lines up with the page
   container while the strip itself runs to the edge of the window. */
const edgePadding =
  "px-6 scroll-px-6 md:px-[max(40px,calc((100%-var(--container-max))/2+40px))] md:scroll-px-[max(40px,calc((100%-var(--container-max))/2+40px))]";

/**
 * FilmStrip: a row of project covers that scrolls sideways natively, with snap.
 * Nothing moves on its own and vertical scrolling is left alone. With JavaScript,
 * two step buttons move one frame at a time for mouse users; without it the track
 * is still scrollable, and every frame is a focusable link.
 */
export function FilmStrip({ frames, id, kicker, title, titleDim }: FilmStripProps) {
  const trackRef = useRef<HTMLUListElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  // Disable a step button at its end of the track. Writes to the DOM, not state.
  const syncButtons = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    if (prevRef.current) prevRef.current.disabled = track.scrollLeft <= 2;
    if (nextRef.current) nextRef.current.disabled = track.scrollLeft >= max - 2;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    syncButtons();
    track.addEventListener("scroll", syncButtons, { passive: true });
    window.addEventListener("resize", syncButtons);
    return () => {
      track.removeEventListener("scroll", syncButtons);
      window.removeEventListener("resize", syncButtons);
    };
  }, [syncButtons]);

  const step = (direction: 1 | -1) => {
    const track = trackRef.current;
    const frame = track?.querySelector("li");
    if (!track || !frame) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({
      left: direction * (frame.getBoundingClientRect().width + gap),
      behavior: reduce ? "auto" : "smooth",
    });
  };

  const stepButton =
    "inline-flex size-12 items-center justify-center rounded-full text-(--text-primary) ring-1 ring-(--border-default) ring-inset outline-none transition-[background-color,color,opacity] duration-(--motion-base) ease-(--ease-standard) hover:bg-primary hover:text-primary-foreground hover:ring-0 focus-visible:ring-2 focus-visible:ring-(--text-primary) dark:focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-35";

  return (
    <section aria-labelledby={id} className="pt-24 md:pt-32">
      <Container>
        <SectionHeader
          id={id}
          kicker={kicker}
          title={title}
          titleDim={titleDim}
          className="mb-8 md:mb-10"
          action={
            // Need JS (shown once the pre-paint script marks <html class="js">). Touch screens swipe, so hidden below md.
            <div className="hidden gap-2 md:[html.js_&]:flex">
              <button
                ref={prevRef}
                type="button"
                aria-label="Previous screenshots"
                onClick={() => step(-1)}
                className={stepButton}
              >
                <ArrowRight size={18} aria-hidden="true" className="rotate-180" />
              </button>
              <button
                ref={nextRef}
                type="button"
                aria-label="Next screenshots"
                onClick={() => step(1)}
                className={stepButton}
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>
          }
        />
      </Container>

      <Reveal>
        <ul
          ref={trackRef}
          className={`flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pt-3 pb-5 [scrollbar-color:var(--border-default)_transparent] [scrollbar-width:thin] md:gap-6 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-(--border-default) [&::-webkit-scrollbar-track]:bg-transparent ${edgePadding}`}
        >
          {frames.map((frame) => (
            <li
              key={frame.slug}
              className="w-[min(78vw,340px)] shrink-0 snap-start md:w-[clamp(320px,30vw,440px)]"
            >
              <Link
                href={`/works/${frame.slug}`}
                aria-label={frame.title}
                className="group block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-(--text-primary) dark:focus-visible:ring-(--accent-primary) focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                <CoverImage
                  src={frame.coverImage}
                  alt=""
                  crop={frame.coverCrop}
                  aspect={16 / 10}
                  aspectClassName="aspect-16/10"
                  frameSizes={[
                    { media: "(min-width: 1467px)", width: "440px" },
                    { media: "(min-width: 768px)", width: "30vw" },
                    { width: "min(78vw, 340px)" },
                  ]}
                  className="rounded-2xl bg-(--bg-icon) ring-1 ring-(--border-default) ring-inset"
                  imageClassName="transition-transform duration-(--motion-enter) ease-(--ease-out) group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none"
                />
                <p className="mt-3 flex items-baseline justify-between gap-4 px-1 font-heading text-sm font-medium tracking-[-0.01em]">
                  <span className="text-(--text-primary)">{frame.title}</span>
                  <span className="text-(--text-tertiary)">
                    {frame.category}
                    <span aria-hidden="true" className="mx-1.5">
                      ·
                    </span>
                    <span className="tabular-nums">{frame.year}</span>
                  </span>
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
