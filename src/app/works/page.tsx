import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { WorksIndex } from "@/components/WorksIndex";
import { sharedOpenGraph } from "@/lib/site";
import { works } from "@/lib/works";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "Works",
  description:
    "Selected projects by Gilead Odo across fintech, regtech, civic-tech, and internal tools.",
  alternates: { canonical: "/works" },
  openGraph: {
    ...sharedOpenGraph,
    title: "Works | Gilead Odo",
    description:
      "Selected projects by Gilead Odo across fintech, regtech, civic-tech, and internal tools.",
    url: "/works",
  },
};

export default function Works() {
  // The same three as Home's Selected Work, as cards; the rest as index rows.
  const featured = works.slice(0, 3);
  const rest = works.slice(3);

  return (
    <>
      {/* CSS-only entrance (tw-animate-css): it runs without JS and does not wait for hydration. */}
      <section className="pt-20 pb-20 md:pb-24">
        <Container className="animate-in duration-700 ease-(--ease-out) fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
          <p className="mb-6 font-heading text-[32px] font-semibold tracking-[-0.05em] text-(--text-muted)">
            Work
          </p>
          <h1 className="mb-8 max-w-[16ch] font-display text-[clamp(56px,7vw,96px)] leading-[0.98] tracking-[-0.06em] text-(--text-primary) italic">
            <span className="text-(--text-display-dim)">A few of the things </span>
            I&rsquo;ve built.
          </h1>
          <p className="text-lg leading-[1.4] tracking-[-0.02em] text-(--text-muted) md:text-[22px]">
            Selected, not exhaustive. Each entry links to a short case study.
          </p>
        </Container>
      </section>

      <section aria-labelledby="featured-heading" className="pb-20 md:pb-24">
        <Container>
          <h2 id="featured-heading" className="sr-only">
            Featured projects
          </h2>
          <div className="grid items-start gap-x-8 gap-y-14 border-t border-(--border-faint) pt-12 md:grid-cols-3 md:pt-16">
            {featured.map((work, index) => (
              <Reveal
                key={work.slug}
                delay={index * 80}
                className={cn(index % 2 === 1 && "md:mt-16")}
              >
                <ProjectCard work={work} priority />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="index-heading" className="pb-28 md:pb-32">
        <Container>
          <Reveal className="mb-6 flex items-end justify-between gap-6 md:mb-8">
            <h2
              id="index-heading"
              className="text-[clamp(26px,2.4vw,32px)] leading-[1.1] font-semibold tracking-[-0.04em] text-(--text-primary)"
            >
              More projects
            </h2>
            <p className="font-heading text-sm font-medium tracking-normal text-(--text-tertiary) tabular-nums">
              {String(rest.length).padStart(2, "0")} projects
            </p>
          </Reveal>
          <WorksIndex works={rest} startAt={featured.length + 1} />
        </Container>
      </section>

      <CTASection />
    </>
  );
}
