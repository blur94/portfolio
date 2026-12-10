import type { ReactNode } from "react";

import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Kicker } from "@/components/Kicker";
import { Reveal } from "@/components/Reveal";
import { ScrollStatement } from "@/components/ScrollStatement";
import { WordRise } from "@/components/WordRise";
import { sharedOpenGraph } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "About",
  description:
    "About Gilead Odo, a senior frontend engineer building complex SaaS and fintech applications with React, Next.js, and TypeScript.",
  alternates: { canonical: "/about" },
  openGraph: {
    ...sharedOpenGraph,
    title: "About | Gilead Odo",
    description:
      "About Gilead Odo, a senior frontend engineer building complex SaaS and fintech applications with React, Next.js, and TypeScript.",
    url: "/about",
  },
};

const articles = [
  {
    title: "What I work on",
    body: [
      "Most of my work is taking a process someone already does in spreadsheets, on paper, or across three browser tabs and turning it into a single screen they can work from.",
      "The projects I'm proudest of share a pattern: a clear user, a real workflow, and constraints that make the interesting decisions obvious. Prune's money-movement permissions, re:current's bookings and tenancy documents, and Helium ID's identity operations all work that way.",
    ],
  },
  {
    title: "How I work",
    body: [
      "I mainly use React and Next.js, and I've shipped production code with Mantine, Tailwind, shadcn, Recharts, and Prisma.",
      "On design, I use a small type system and two or three colours, and I leave out decoration that doesn't help the user.",
    ],
  },
  {
    title: "How I think about the work",
    body: [
      "Business software has to keep working through feature freezes, pivots, and staff changes, and I write it with that in mind.",
      "My primary employment is with C80 Limited, and I also take independent contracts scoped to specific features. I work best as a hands-on IC inside an existing team.",
    ],
  },
];

const experience = [
  {
    title: "Senior frontend engineer",
    company: "C80 Limited",
    relationship: "Primary employment",
    years: "Dec 2022 - Present",
    bullets: [
      "Build and maintain frontend codebases in React, Next.js, and TypeScript, working with UI/UX designers and contributing to architecture decisions.",
      "Lead code reviews and mentor junior developers.",
      "Prune Payments, a client engagement through C80 from July 2024 to September 2026, across the consumer and business sides of a cross-border payments platform, including the business dashboard and internal admin console.",
      "re:current, Helium ID, and Workstat, three platforms I built under C80 for property management, identity verification, and payroll.",
      "DAM NG, a C80 project that has since been sunsetted.",
    ],
  },
  {
    title: "Independent contractor",
    company: "Responsible AI Africa",
    relationship: "Contracted per feature, not continuous employment",
    years: "Feb 2025 - Present, per feature",
    bullets: [
      "Engaged for the duration of specific new-feature work.",
      "Built on Next.js and Payload CMS: the content model, access control, a transactional email outbox, and on-demand revalidation.",
    ],
  },
  {
    title: "Frontend contractor",
    company: "Veriv Africa, Qatapolt",
    relationship: "Contract work",
    years: "Jan 2024 - Jul 2024, per project",
    bullets: [
      "Veriv Africa, January to March 2024: built the frontend for the editorial article and insights system, with long-form content from two CMSes.",
      "Qatapolt, May to July 2024: built the admin dashboard for platform metrics, moderation, news, and trophies.",
    ],
  },
  {
    title: "Full-stack software developer trainee",
    company: "Rework Academy",
    relationship: "Traineeship",
    years: "Jan 2022 - Dec 2022",
    bullets: [
      "Contributed to frontend architecture and user interactions, with an emphasis on responsiveness, accessibility, and cross-browser compatibility.",
      "Pair-programmed with senior developers and took part in API design and development.",
    ],
  },
];

const leadClass =
  "max-w-[46ch] text-[clamp(20px,1.9vw,26px)] leading-[1.45] tracking-[-0.03em] text-pretty text-(--text-primary)";
const bodyClass =
  "mt-5 max-w-[60ch] text-base leading-[1.7] tracking-[-0.01em] text-pretty text-(--text-secondary) md:text-lg";

const headingId = (title: string) => `about-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`;

export default function About() {
  return (
    <>
      {/* Masthead: CSS-only entrance, so it never waits for hydration and shows without JS. */}
      <section className="pt-16 pb-16 md:pt-20 md:pb-24">
        <Container className="animate-in duration-700 ease-(--ease-out) fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
          <Kicker>About</Kicker>
          <h1 className="mb-8 font-display text-[clamp(56px,7vw,96px)] leading-[0.98] tracking-[-0.06em] text-balance text-(--text-primary) italic">
            <span className="text-(--text-display-dim)">I&rsquo;m </span>Gilead Odo,
            <br />a senior frontend engineer.
          </h1>
          <p className="max-w-[60ch] text-lg leading-[1.45] tracking-[-0.02em] text-pretty text-(--text-secondary) md:text-[22px]">
            I build dashboards and complex workflows for fintech and SaaS teams, mostly with React, Next.js, and TypeScript.
          </p>
        </Container>
      </section>

      <Container>
        {articles.map((article, articleIndex) => {
          const [lead, ...rest] = article.body;
          // One scroll-scrubbed statement per page: the lead of the closing article.
          const isStatement = articleIndex === articles.length - 1;

          return (
            <AboutSection key={article.title} id={headingId(article.title)} title={article.title}>
              {isStatement ? (
                <ScrollStatement className={leadClass} text={lead} />
              ) : (
                <Reveal>
                  <p className={leadClass}>{lead}</p>
                </Reveal>
              )}
              {rest.map((paragraph, index) => (
                <Reveal key={paragraph} delay={(index + 1) * 80}>
                  <p className={bodyClass}>{paragraph}</p>
                </Reveal>
              ))}
            </AboutSection>
          );
        })}

        <AboutSection
          id="about-experience"
          kicker="Experience"
          title="A short, honest track record."
          className="pb-24 md:pb-32"
        >
          <ExperienceTimeline className="border-b border-(--border-faint)">
            {experience.map((role) => (
              <li
                key={`${role.title}-${role.company}`}
                className="group/row relative border-t border-(--border-faint) before:absolute before:-top-px before:left-0 before:h-px before:w-0 before:bg-(--text-primary) before:transition-[width] before:duration-(--motion-enter) before:ease-(--ease-out) before:content-[''] hover:before:w-full data-active:before:w-full motion-reduce:before:transition-none"
              >
                <Reveal className="grid grid-cols-[minmax(0,1fr)] gap-3 py-8 md:py-10 xl:grid-cols-[240px_minmax(0,1fr)] xl:gap-8">
                  <p className="font-heading text-sm font-medium tracking-normal text-(--text-muted) tabular-nums transition-colors duration-(--motion-base) group-hover/row:text-(--text-primary) group-data-active/row:text-(--text-primary) motion-reduce:transition-none xl:pt-2">
                    {role.years}
                  </p>
                  <div>
                    <h3 className="font-heading text-2xl leading-tight font-semibold tracking-[-0.03em] text-balance text-(--text-primary) md:text-[28px]">
                      {role.title}
                    </h3>
                    <p className="mt-2 font-heading text-lg leading-snug font-medium tracking-[-0.02em] text-(--text-secondary)">
                      {role.company}
                    </p>
                    <p className="mt-1 font-heading text-sm font-medium tracking-normal text-(--text-tertiary)">
                      {role.relationship}
                    </p>
                    <ul className="mt-6 flex flex-col gap-3">
                      {role.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="relative max-w-[64ch] pl-6 text-base leading-[1.65] tracking-[-0.01em] text-pretty text-(--text-secondary)"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute top-[0.8em] left-0 h-px w-2.5 bg-(--text-muted)"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ExperienceTimeline>
        </AboutSection>
      </Container>

      <CTASection />
    </>
  );
}

/**
 * AboutSection: one label-left body section, matching the case-study pattern.
 * A hairline rule on top, an optional kicker and the Visby h2 in a left column
 * that stays in view on desktop, and the content on the right. Stacks on mobile.
 */
function AboutSection({
  id,
  kicker,
  title,
  className,
  children,
}: {
  id: string;
  kicker?: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn("scroll-mt-24 border-t border-(--border-faint) py-16 md:py-24", className)}
    >
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {kicker ? <Kicker>{kicker}</Kicker> : null}
          <WordRise
            id={id}
            className="max-w-[16ch] font-heading text-[clamp(28px,2.6vw,40px)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-(--text-primary)"
            segments={[{ text: title }]}
          />
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
