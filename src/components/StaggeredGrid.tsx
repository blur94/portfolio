import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import type { Work } from "@/lib/works";

interface StaggeredGridProps {
  works: Work[];
}

/**
 * StaggeredGrid: 3-column grid where odd-indexed cards (1, 3, 5…) are
 * offset downward by 56px, creating a Notio-style staggered rhythm.
 * Cards reveal in turn, 80ms apart within a row.
 */
export function StaggeredGrid({ works }: StaggeredGridProps) {
  return (
    <div className="grid items-start gap-x-8 gap-y-14 md:grid-cols-3">
      {works.map((work, i) => (
        <Reveal
          key={work.slug}
          delay={(i % 3) * 80}
          className={i % 2 === 1 ? "md:mt-14" : undefined}
        >
          <ProjectCard work={work} />
        </Reveal>
      ))}
    </div>
  );
}
