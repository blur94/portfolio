import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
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

      <section aria-labelledby="projects-heading" className="pb-28 md:pb-32">
        <Container>
          <h2 id="projects-heading" className="sr-only">
            Projects
          </h2>
          <div className="grid items-start gap-x-8 gap-y-14 border-t border-(--border-faint) pt-12 md:grid-cols-3 md:gap-y-16 md:pt-16">
            {works.map((work, index) => {
              const column = index % 3;
              const row = Math.floor(index / 3);
              return (
                <Reveal
                  key={work.slug}
                  delay={column * 80}
                  className={cn((row + column) % 2 === 1 && "md:mt-16")}
                >
                  <ProjectCard work={work} priority={index < 3} />
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
