import type { Metadata } from "next";
import { Temporal } from "temporal-polyfill";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BrowserFrame } from "@/components/BrowserFrame";
import { Container } from "@/components/Container";
import { CountStat } from "@/components/CountStat";
import { CoverImage } from "@/components/CoverImage";
import { CTASection } from "@/components/CTASection";
import { FilmStrip } from "@/components/FilmStrip";
import { Kicker } from "@/components/Kicker";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { ScrollStatement } from "@/components/ScrollStatement";
import { SectionHeader } from "@/components/SectionHeader";
import { StaggeredGrid } from "@/components/StaggeredGrid";
import { sharedOpenGraph } from "@/lib/site";
import { works } from "@/lib/works";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    ...sharedOpenGraph,
    title: "Gilead Odo, Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer building complex SaaS and fintech applications with React, Next.js, and TypeScript.",
    url: "/",
  },
};

export default function Home() {
  const selectedWorks = works.slice(0, 3);
  const yearsBuilding = Temporal.Now.plainDateISO().year - 2020;
  const liveProjects = works.filter((work) => work.isLive).length;
  const raia = works.find((work) => work.slug === "raia");
  // Works not already shown as cards above, minus Raia, whose cover the About teaser uses.
  const stripFrames = works
    .slice(3)
    .filter((work) => work.slug !== "raia")
    .map(({ slug, title, category, year, coverImage, coverCrop }) => ({
      slug,
      title,
      category,
      year,
      coverImage,
      coverCrop,
    }));

  return (
    <>
      {/* ── 1. HERO ─────────────────────────────────────────────── */}
      {/* CSS-only entrance (tw-animate-css): it runs without JS and does not wait for hydration. */}
      <section className="py-20 md:pt-20 md:pb-30">
        <Container>
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[55fr_45fr] md:gap-16">
            {/* Left: editorial copy */}
            <div className="animate-in duration-700 ease-(--ease-out) fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
              <Kicker>Frontend &amp; design engineering</Kicker>

              <h1 className="mb-8 font-display text-[clamp(56px,7vw,96px)] leading-[0.98] tracking-[-0.06em] text-(--text-primary) italic">
                <span className="text-(--text-muted)">Hi there, I&rsquo;m </span>
                Gilead Odo.
              </h1>

              <p className="mb-5 max-w-[36ch] text-lg leading-[1.4] tracking-[-0.02em] text-(--text-muted) md:text-[22px]">
                I build complex web apps for fintech and SaaS teams, including
                payment dashboards, permissions, and multi-step workflows.
              </p>

              <p className="mb-10 max-w-[52ch] text-base leading-normal tracking-[-0.01em] text-(--text-secondary) md:text-lg">
                Senior Frontend Engineer working in React, Next.js, and
                TypeScript. I work on architecture, design systems, and
                production workflows.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <Button render={<Link href="/works" />} nativeButton={false} variant="arrow">
                  View selected work
                </Button>

                <Button
                  render={<Link href="/contact#contact-form" />}
                  nativeButton={false}
                  variant="ghost"
                  className="h-13 px-4 text-[15px] tracking-[-0.02em] text-(--text-primary)"
                >
                  Discuss a contract
                </Button>
              </div>
            </div>

            {/* Right: browser frame */}
            <div className="animate-in delay-150 duration-700 ease-(--ease-out) fill-mode-both fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
              <BrowserFrame
                src="/projects/prune/hero.png"
                imageAlt="Prune Payments admin dashboard"
                url="apas.prunepayments.net"
                width={1438}
                height={786}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. TECH MARQUEE ─────────────────────────────────────── */}
      <Marquee />

      {/* ── 3. SELECTED WORK ────────────────────────────────────── */}
      <section aria-labelledby="selected-work-heading" className="pt-24 pb-28 md:pt-32">
        <Container>
          <SectionHeader
            id="selected-work-heading"
            kicker="A handful of recent things"
            title="Selected work,"
            titleDim="three recent builds."
            action={
              <Button
                render={<Link href="/works" />}
                nativeButton={false}
                variant="outline"
                className="h-11 gap-2 px-5 text-sm tracking-[-0.01em]"
              >
                See all projects
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            }
          />

          <StaggeredGrid works={selectedWorks} />
        </Container>
      </section>

      {/* ── 4. STATS ROW ────────────────────────────────────────── */}
      <section aria-label="In numbers" className="border-y border-(--border-faint)">
        <Container>
          <Reveal>
            <div className="grid grid-cols-1 divide-y divide-(--border-faint) md:grid-cols-3 md:divide-x md:divide-y-0">
              <div className="py-14 md:px-8 md:py-20">
                <CountStat number={`${yearsBuilding}+`} label="Years building for the web" />
              </div>
              <div className="py-14 md:px-8 md:py-20">
                <CountStat number={String(works.length)} label="Case studies published" />
              </div>
              <div className="py-14 md:px-8 md:py-20">
                <CountStat number={String(liveProjects)} label="Projects live today" />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ── 5. FILM STRIP ──────────────────────────────────────── */}
      <FilmStrip
        frames={stripFrames}
        id="more-work-heading"
        kicker="More of the work"
        title="Other builds,"
        titleDim="in screenshots."
      />

      {/* ── 6. ABOUT TEASER ─────────────────────────────────────── */}
      <section aria-labelledby="about-heading" className="py-24 md:py-32">
        <Container>
          <SectionHeader
            id="about-heading"
            kicker="About me"
            title="I write the code that holds"
            titleDim="the boring parts together."
          />

          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-20">
            {/* Left: copy */}
            <div>
              <ScrollStatement
                className="mb-5 max-w-[60ch] text-lg leading-[1.55] tracking-[-0.02em] text-(--text-secondary) md:text-[22px]"
                text="Most of my work is turning a process someone already does in spreadsheets into a screen they can work from. That usually means admin dashboards, payment permissions, and booking and identity workflows."
              />

              <Reveal>

              <p className="mb-8 max-w-[60ch] text-lg leading-[1.55] tracking-[-0.02em] text-(--text-muted) md:text-[22px]">
                I use a small type system and two or three colours, and I leave
                out decoration that doesn&apos;t help the user.
              </p>

              <Button
                render={<Link href="/about" />}
                nativeButton={false}
                variant="ghost"
                className="h-10 gap-2 px-0 text-lg tracking-[-0.02em] text-(--text-primary) hover:bg-transparent hover:underline hover:underline-offset-4 dark:hover:bg-transparent"
              >
                Read more about me
                <ArrowRight size={18} aria-hidden="true" />
              </Button>
              </Reveal>
            </div>

            {/* Right: a recent build */}
            <Reveal delay={80}>
              <figure className="m-0">
                <CoverImage
                  src="/projects/raia/cover.png"
                  alt="Responsible AI Africa homepage"
                  crop={raia?.coverCrop}
                  aspect={4 / 3}
                  aspectClassName="aspect-4/3"
                  align="center"
                  frameSizes={[
                    { media: "(min-width: 1440px)", width: "600px" },
                    { media: "(min-width: 768px)", width: "45vw" },
                    { width: "92vw" },
                  ]}
                  className="rounded-2xl bg-(--bg-icon) ring-1 ring-(--border-default) ring-inset"
                />
                <figcaption className="mt-3 font-heading text-sm font-medium tracking-[-0.01em] text-(--text-muted)">
                  Responsible AI Africa, one of my recent builds.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* ── 7. CLOSING CTA ──────────────────────────────────────── */}
      <CTASection />
    </>
  );
}
