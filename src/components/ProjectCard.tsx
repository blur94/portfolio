import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { CoverImage } from "@/components/CoverImage";
import type { Work } from "@/lib/works";

interface ProjectCardProps {
  work: Work;
  /** Load the cover eagerly, for cards above the fold. */
  priority?: boolean;
}

/**
 * ProjectCard: an edge-to-edge 16:9 screenshot with the title, descriptor, role, year
 * and live status below it. On hover or focus the card lifts, the image scales to
 * 1.04 and the arrow dot turns 45° and goes lime.
 */
export function ProjectCard({ work, priority }: ProjectCardProps) {
  return (
    <Link
      href={`/works/${work.slug}`}
      aria-label={`Read the ${work.title} case study`}
      className="group flex flex-col gap-5 rounded-2xl text-left transition-transform duration-(--motion-enter) ease-(--ease-out) outline-none hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <CoverImage
        src={work.coverImage}
        alt={`${work.title} screenshot`}
        crop={work.coverCrop}
        aspect={16 / 9}
        aspectClassName="aspect-video"
        frameSizes={[
          { media: "(min-width: 1440px)", width: "420px" },
          { media: "(min-width: 768px)", width: "30vw" },
          { width: "92vw" },
        ]}
        priority={priority}
        className="rounded-2xl bg-(--bg-icon) ring-1 ring-(--border-default) ring-inset"
        imageClassName="transition-transform duration-(--motion-enter) ease-(--ease-out) group-hover:scale-[1.04] group-focus-visible:scale-[1.04] motion-reduce:transition-none"
      />

      <div className="flex items-start justify-between gap-4 px-1">
        <div className="flex min-w-0 flex-col gap-2">
          <h3 className="text-[26px] leading-[1.1] font-semibold tracking-[-0.04em] text-(--text-primary)">
            {work.title}
          </h3>
          <p className="max-w-[40ch] font-heading text-base leading-[1.45] font-medium tracking-[-0.02em] text-(--text-muted)">
            {work.descriptor}
          </p>
          <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-heading text-sm font-medium tracking-[-0.01em] text-(--text-tertiary)">
            <span>
              {work.role}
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

        <span
          aria-hidden="true"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-(--bg-icon) text-(--text-primary) transition-[background-color,color,rotate] duration-300 ease-(--ease-out) group-hover:rotate-45 group-hover:bg-primary group-hover:text-primary-foreground group-focus-visible:rotate-45 group-focus-visible:bg-primary group-focus-visible:text-primary-foreground motion-reduce:transition-none"
        >
          <ArrowUpRight size={18} />
        </span>
      </div>
    </Link>
  );
}
