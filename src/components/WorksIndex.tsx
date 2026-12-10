import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CoverImage } from "@/components/CoverImage";
import { Reveal } from "@/components/Reveal";
import type { Work } from "@/lib/works";

interface WorksIndexProps {
  works: Work[];
  /** Number shown on the first row, so the list continues the count of the cards above it. */
  startAt?: number;
}

/**
 * WorksIndex: a ruled list with one link per work: index number, title, descriptor,
 * category and year, a Live dot and an arrow that turns 45° on hover or focus.
 * With a fine pointer the cover appears as a fixed-size thumbnail only on hover or
 * focus; on touch screens it shows all the time. Pure CSS, so it works without JS.
 */
export function WorksIndex({ works, startAt = 1 }: WorksIndexProps) {
  return (
    <ol className="border-t border-(--border-faint)">
      {works.map((work, i) => (
        <li key={work.slug} className="border-b border-(--border-faint)">
          <Reveal delay={Math.min(i, 3) * 80}>
            <WorksIndexRow work={work} number={startAt + i} />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

function WorksIndexRow({ work, number }: { work: Work; number: number }) {
  return (
    <Link
      href={`/works/${work.slug}`}
      className="group grid grid-cols-[28px_minmax(0,1fr)_88px] items-center gap-x-4 rounded-xl py-5 outline-none transition-[padding] duration-(--motion-enter) ease-(--ease-out) focus-visible:ring-2 focus-visible:ring-(--text-primary) dark:focus-visible:ring-(--accent-primary) focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none md:grid-cols-[40px_minmax(0,1fr)_120px_40px] md:gap-x-6 md:py-6 lg:grid-cols-[48px_minmax(0,1.15fr)_minmax(0,1fr)_150px_128px_40px] lg:hover:px-3 lg:focus-visible:px-3"
    >
      <span className="self-start pt-1.5 font-heading text-sm font-medium tracking-normal text-(--text-tertiary) tabular-nums md:pt-3 lg:self-center lg:pt-0">
        {String(number).padStart(2, "0")}
      </span>

      {/* Below lg these stack in one column; from lg each child is its own grid column. */}
      <div className="flex min-w-0 flex-col gap-1.5 lg:contents">
        <h3 className="text-[clamp(24px,2.6vw,40px)] leading-[1.05] font-semibold tracking-[-0.04em] text-(--text-primary)">
          {work.title}
        </h3>
        <p className="max-w-[44ch] font-heading text-[15px] leading-[1.45] font-medium tracking-[-0.02em] text-(--text-muted) md:text-base">
          {work.descriptor}
        </p>
        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-heading text-sm font-medium tracking-[-0.01em] text-(--text-tertiary) lg:mt-0 lg:flex-col lg:items-start lg:gap-y-1">
          <span>
            {work.category}
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span className="tabular-nums">{work.year}</span>
          </span>
          {work.isLive && (
            <span className="inline-flex items-center gap-1.5 text-(--text-primary)">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
              Live
            </span>
          )}
        </p>
      </div>

      <CoverImage
        src={work.coverImage}
        alt=""
        crop={work.coverCrop}
        aspect={16 / 10}
        aspectClassName="aspect-16/10"
        frameSizes={[
          { media: "(min-width: 1024px)", width: "128px" },
          { media: "(min-width: 768px)", width: "120px" },
          { width: "88px" },
        ]}
        className="rounded-lg bg-(--bg-icon) ring-1 ring-(--border-default) ring-inset transition-[opacity,scale] duration-(--motion-enter) ease-(--ease-out) motion-reduce:transition-none pointer-fine:scale-95 pointer-fine:opacity-0 pointer-fine:group-hover:scale-100 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-visible:scale-100 pointer-fine:group-focus-visible:opacity-100"
      />

      <span
        aria-hidden="true"
        className="hidden size-10 items-center justify-center justify-self-end rounded-full bg-(--bg-icon) text-(--text-primary) transition-[background-color,color,rotate] duration-300 ease-(--ease-out) group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:rotate-45 group-focus-visible:bg-primary group-focus-visible:text-primary-foreground motion-reduce:transition-none md:inline-flex"
      >
        <ArrowUpRight size={18} />
      </span>
    </Link>
  );
}
