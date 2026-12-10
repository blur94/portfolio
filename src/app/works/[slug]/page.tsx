import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockLine,
} from "@/components/ui/code-block";
import { Container } from "@/components/Container";
import { CountStat } from "@/components/CountStat";
import { CoverImage } from "@/components/CoverImage";
import { CTASection } from "@/components/CTASection";
import { Kicker } from "@/components/Kicker";
import { Reveal } from "@/components/Reveal";
import { WordRise } from "@/components/WordRise";
import { highlightCode } from "@/lib/highlighter";
import { sharedOpenGraph } from "@/lib/site";
import type { Work, WorkArtifact } from "@/lib/works";
import { nextOf, prevOf, works } from "@/lib/works";
import { cn } from "@/lib/utils";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

type KeyValue = {
  label: string;
  value: string;
  className?: string;
};

/** Frame width per breakpoint for full-width media: the Container's inner width. */
const FULL_WIDTH_SIZES = [
  { media: "(min-width: 1440px)", width: "1264px" },
  { media: "(min-width: 768px)", width: "calc(100vw - 80px)" },
  { width: "calc(100vw - 48px)" },
];
const FULL_WIDTH_SIZES_ATTR = FULL_WIDTH_SIZES.map(({ media, width }) =>
  media ? `${media} ${width}` : width
).join(", ");

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = works.find((item) => item.slug === slug);

  if (!work) return {};

  const title = `${work.title} case study`;
  const description = `${work.descriptor} ${work.role} work by Gilead Odo.`;

  return {
    title,
    description,
    alternates: { canonical: `/works/${work.slug}` },
    openGraph: {
      ...sharedOpenGraph,
      title,
      description,
      type: "article",
      url: `/works/${work.slug}`,
      images: [{ url: work.coverImage, alt: `${work.title} project snapshot` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [work.coverImage],
    },
  };
}

/**
 * Splits the overview into short paragraphs at sentence ends, so the lede reads at
 * about 60 characters a line without rewording it. Groups sentences up to ~260 chars.
 */
function splitOverview(text: string): string[] {
  const sentences = text.split(/(?<=[.!?])\s+(?=[A-Z"])/);
  const paragraphs: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    if (current && current.length + sentence.length > 260) {
      paragraphs.push(current);
      current = sentence;
    } else {
      current = current ? `${current} ${sentence}` : sentence;
    }
  }
  if (current) paragraphs.push(current);
  return paragraphs;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function WorkView({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = works.find((item) => item.slug === slug);

  if (!work) notFound();

  const prevWork = prevOf(work.slug);
  const nextWork = nextOf(work.slug);
  const [lede, ...overviewRest] = splitOverview(work.overview);

  const facts: KeyValue[] = [
    { label: "Role", value: work.role },
    ...(work.client ? [{ label: "Client", value: work.client }] : []),
    ...(work.engagement ? [{ label: "Engagement", value: work.engagement }] : []),
    { label: "Year", value: work.year },
    { label: "Category", value: work.category },
    {
      label: "Status",
      value: work.isLive
        ? work.liveUrlGated
          ? "Live project, login required"
          : "Live project"
        : "Private build",
    },
    { label: "Stack", value: work.tags.join(" · "), className: "col-span-2" },
  ];
  const roleItems: KeyValue[] = [
    { label: "Role", value: work.role },
    ...(work.client ? [{ label: "Client", value: work.client }] : []),
    ...(work.engagement ? [{ label: "Engagement", value: work.engagement }] : []),
    { label: "Stack", value: work.tags.join(", ") },
  ];

  const sections = [
    "Context",
    "Constraints",
    "Role & Team",
    "Process",
    ...(work.outcomes.length ? ["Outcome"] : []),
    "Lessons",
  ];
  const sectionProps = (title: string) => ({
    id: `section-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`,
    title,
    index: sections.indexOf(title) + 1,
    total: sections.length,
  });

  return (
    <>
      {/* Masthead: CSS-only entrance, so it never waits for hydration and shows without JS. */}
      <section className="pt-8 pb-12 md:pt-12 md:pb-16">
        <Container className="animate-in duration-700 ease-(--ease-out) fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
          <Link
            href="/works"
            className={cn(
              "group/back -ml-1 inline-flex min-h-11 items-center gap-2 rounded-full px-1 font-heading text-sm font-medium tracking-normal text-(--text-muted) transition-colors duration-(--motion-fast) hover:text-(--text-primary)",
              focusRing
            )}
          >
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-(--motion-base) ease-(--ease-out) group-hover/back:-translate-x-0.5 motion-reduce:transition-none"
            />
            Back to Work
          </Link>

          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-2 lg:items-end lg:gap-24">
            <div>
              <Kicker>{work.category}</Kicker>
              <h1 className="font-display text-[clamp(56px,8vw,120px)] leading-[0.92] tracking-[-0.06em] text-balance text-(--text-primary) italic">
                {work.title}
              </h1>
            </div>

            <div className="max-w-[60ch]">
              <p className="text-lg leading-normal tracking-[-0.02em] text-pretty text-(--text-primary) md:text-xl">
                {lede}
              </p>
              {overviewRest.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-base leading-[1.65] tracking-[-0.01em] text-pretty text-(--text-secondary) md:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
              {work.liveUrl ? (
                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <Button
                    variant="arrow"
                    render={<a href={work.liveUrl} target="_blank" rel="noreferrer" />}
                    nativeButton={false}
                  >
                    Visit project
                  </Button>
                  {work.liveUrlGated ? (
                    <span className="font-heading text-xs font-semibold tracking-[0.08em] text-(--text-muted) uppercase">
                      Login required
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-2 border-t border-(--border-faint) md:mt-20 md:grid-cols-4">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className={cn("border-b border-(--border-faint) py-5 pr-6", fact.className)}
              >
                <dt className="font-heading text-xs font-semibold tracking-[0.08em] text-(--text-muted) uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-[15px] leading-snug tracking-[-0.01em] text-(--text-primary)">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-label={`${work.title} snapshot`} className="pb-16 md:pb-24">
        <Container>
          <figure>
            <CoverImage
              src={work.coverImage}
              alt={`${work.title} project snapshot`}
              crop={work.coverCrop}
              aspect={16 / 10}
              aspectClassName="aspect-16/10"
              frameSizes={FULL_WIDTH_SIZES}
              priority
              className="rounded-[20px] border border-(--border-faint) bg-(--bg-surface)"
            />
            <figcaption className="mt-4 font-heading text-xs font-medium tracking-[0.08em] text-(--text-muted) uppercase">
              Snapshot / {work.title} / {work.year}
            </figcaption>
          </figure>
        </Container>
      </section>

      <Container>
        <CaseSection {...sectionProps("Context")}>
          <Reveal>
            <p className="max-w-[46ch] text-[clamp(20px,1.9vw,28px)] leading-[1.45] tracking-[-0.03em] text-pretty text-(--text-primary)">
              {work.context}
            </p>
          </Reveal>
        </CaseSection>

        <CaseSection {...sectionProps("Constraints")}>
          <ol className="border-t border-(--border-faint)">
            {work.constraints.map((constraint, index) => (
              <li key={constraint} className="border-b border-(--border-faint)">
                <Reveal
                  delay={Math.min(index, 3) * 80}
                  className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 py-5 md:py-6"
                >
                  <span className="pt-0.5 font-heading text-sm font-medium tracking-normal text-(--text-muted) tabular-nums">
                    {pad(index + 1)}
                  </span>
                  <span className="max-w-[64ch] text-base leading-relaxed tracking-[-0.01em] text-(--text-secondary) md:text-[17px]">
                    {constraint}
                  </span>
                </Reveal>
              </li>
            ))}
          </ol>
        </CaseSection>

        <CaseSection {...sectionProps("Role & Team")}>
          <Reveal>
            <dl className="border-t border-(--border-faint)">
              {roleItems.map((item) => (
                <div
                  key={item.label}
                  className="grid gap-2 border-b border-(--border-faint) py-5 md:grid-cols-[180px_minmax(0,1fr)] md:gap-6 md:py-6"
                >
                  <dt className="font-heading text-xs font-semibold tracking-[0.08em] text-(--text-muted) uppercase md:pt-1.5">
                    {item.label}
                  </dt>
                  <dd className="font-heading text-lg leading-snug font-medium tracking-[-0.02em] text-(--text-primary) md:text-xl">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </CaseSection>

        <CaseSection {...sectionProps("Process")} stacked>
          <ol className="flex flex-col gap-20 md:gap-28">
            {work.process.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[minmax(0,1fr)] gap-8 md:gap-12">
                <Reveal className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-16">
                  <div>
                    <p className="font-heading text-sm font-medium tracking-normal text-(--text-muted) tabular-nums">
                      {pad(index + 1)}
                    </p>
                    <h3 className="mt-2 font-heading text-2xl leading-tight font-semibold tracking-[-0.03em] text-balance text-(--text-primary) md:text-[28px]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="max-w-[62ch] text-base leading-[1.7] tracking-[-0.01em] text-(--text-secondary) md:text-lg lg:pt-7">
                    {step.body}
                  </p>
                </Reveal>
                {step.artifact ? (
                  <Reveal
                    className={cn(
                      step.artifact.kind === "code" &&
                        "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-16"
                    )}
                  >
                    <ArtifactBlock title={step.title} artifact={step.artifact} />
                  </Reveal>
                ) : null}
              </li>
            ))}
          </ol>
        </CaseSection>

        {work.outcomes.length ? (
          <CaseSection {...sectionProps("Outcome")}>
            {/* @container: CountStat's column numbers size themselves to this row. */}
            <div className="@container grid border-t border-(--border-faint) md:grid-cols-3">
              {work.outcomes.map((outcome, index) => (
                <div
                  key={`${outcome.number}-${outcome.label}`}
                  className={cn(
                    "border-b border-(--border-faint) py-8 md:border-b-0 md:pt-10 md:pb-1",
                    index > 0 && "md:border-l md:pl-8",
                    index < work.outcomes.length - 1 && "md:pr-8"
                  )}
                >
                  <CountStat number={outcome.number} label={outcome.label} variant="column" />
                </div>
              ))}
            </div>
          </CaseSection>
        ) : null}

        <CaseSection {...sectionProps("Lessons")}>
          <Reveal>
            <p className="max-w-[40ch] font-heading text-[clamp(24px,2.4vw,36px)] leading-[1.3] font-medium tracking-[-0.03em] text-pretty text-(--text-primary)">
              {work.lessons}
            </p>
          </Reveal>
        </CaseSection>
      </Container>

      <nav aria-label="More case studies" className="border-t border-(--border-faint) py-16 md:py-24">
        <Container>
          <div className="mb-8 flex items-center justify-between gap-4 md:mb-10">
            <Kicker className="mb-0">More work</Kicker>
            <Link
              href="/works"
              className={cn(
                "inline-flex min-h-11 items-center rounded-full px-1 font-heading text-sm font-medium tracking-normal text-(--text-muted) transition-colors duration-(--motion-fast) hover:text-(--text-primary)",
                focusRing
              )}
            >
              Back to Work
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <Reveal>
              <NeighbourCard work={prevWork} direction="prev" />
            </Reveal>
            <Reveal delay={80}>
              <NeighbourCard work={nextWork} direction="next" />
            </Reveal>
          </div>
        </Container>
      </nav>

      <CTASection />
    </>
  );
}

/**
 * CaseSection: one body section of a case study. A hairline rule on top, the
 * section number and Visby h2 in a left column that stays in view on desktop,
 * and the content on the right. `stacked` puts the content below the heading at
 * full width instead, for sections with large media.
 */
function CaseSection({
  id,
  title,
  index,
  total,
  stacked,
  children,
}: {
  id: string;
  title: string;
  index: number;
  total: number;
  stacked?: boolean;
  children: ReactNode;
}) {
  const heading = (
    <div className={cn(!stacked && "lg:sticky lg:top-28 lg:self-start")}>
      <p className="font-heading text-sm font-medium tracking-normal text-(--text-muted) tabular-nums">
        {pad(index)}
        <span className="text-(--text-display-dim)"> / {pad(total)}</span>
      </p>
      <WordRise
        id={id}
        className="mt-3 font-heading text-[clamp(28px,2.6vw,40px)] leading-[1.05] font-semibold tracking-[-0.04em] text-(--text-primary)"
        segments={[{ text: title }]}
      />
    </div>
  );

  return (
    <section
      aria-labelledby={id}
      className="scroll-mt-24 border-t border-(--border-faint) py-16 md:py-24"
    >
      {stacked ? (
        <>
          {heading}
          <div className="mt-12 md:mt-16">{children}</div>
        </>
      ) : (
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-16">
          {heading}
          <div className="min-w-0">{children}</div>
        </div>
      )}
    </section>
  );
}

function NeighbourCard({ work, direction }: { work: Work; direction: "prev" | "next" }) {
  const isNext = direction === "next";

  return (
    <Link
      href={`/works/${work.slug}`}
      className={cn(
        "group/card flex h-full min-h-56 flex-col justify-between gap-10 rounded-[20px] border border-(--border-faint) bg-(--bg-nav) p-6 transition-[transform,border-color] duration-(--motion-enter) ease-(--ease-out) hover:-translate-y-1 hover:border-(--border-strong) md:p-8 motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        focusRing
      )}
    >
      <span className="flex items-center justify-between gap-4">
        <span className="font-heading text-xs font-semibold tracking-[0.08em] text-(--text-muted) uppercase">
          {isNext ? "Next" : "Previous"}
        </span>
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-full border border-(--border-default) text-(--text-primary) transition-[transform,background-color,color,border-color] duration-(--motion-base) ease-(--ease-out) group-hover/card:border-transparent group-hover/card:bg-primary group-hover/card:text-primary-foreground group-focus-visible/card:border-transparent group-focus-visible/card:bg-primary group-focus-visible/card:text-primary-foreground motion-reduce:transition-none"
        >
          {isNext ? (
            <ArrowUpRight className="size-[18px] transition-transform duration-(--motion-base) ease-(--ease-out) group-hover/card:rotate-45 motion-reduce:transition-none" />
          ) : (
            <ArrowLeft className="size-[18px]" />
          )}
        </span>
      </span>
      <span className="flex flex-col gap-3">
        <span className="font-heading text-[clamp(28px,3vw,44px)] leading-none font-semibold tracking-[-0.04em] text-(--text-primary)">
          {work.title}
        </span>
        <span className="max-w-[44ch] text-base leading-normal tracking-[-0.01em] text-(--text-muted)">
          {work.descriptor}
        </span>
      </span>
    </Link>
  );
}

async function ArtifactBlock({
  title,
  artifact,
}: {
  title: string;
  artifact: WorkArtifact;
}) {
  if (artifact.kind === "code") {
    const lines =
      (await highlightCode(artifact.body, artifact.language)) ??
      artifact.body.split("\n");

    return (
      <CodeBlock className="rounded-[20px] border-(--border-faint) bg-(--bg-code) lg:col-start-2 dark:bg-(--bg-code)">
        <CodeBlockActions>
          <CodeBlockCopyButton value={artifact.body} />
        </CodeBlockActions>
        <CodeBlockContent className="p-6">
          {lines.map((line, index) => (
            <CodeBlockLine key={index}>{line}</CodeBlockLine>
          ))}
        </CodeBlockContent>
      </CodeBlock>
    );
  }

  // The frame takes the visible area's aspect ratio before the image loads (no layout
  // shift), and is capped so a tall screenshot still fits in one screen.
  const visible = artifact.trim ?? { width: artifact.width, height: artifact.height };
  const ratio = visible.width / visible.height;

  return (
    <figure
      className="mx-auto w-full max-w-[calc(88svh*var(--artifact-ratio))]"
      style={{ "--artifact-ratio": ratio } as CSSProperties}
    >
      {artifact.trim ? (
        <CoverImage
          src={artifact.src}
          alt={title}
          crop={{ imageWidth: artifact.width, imageHeight: artifact.height, ...artifact.trim }}
          aspect={ratio}
          aspectClassName="aspect-(--artifact-ratio)"
          frameSizes={FULL_WIDTH_SIZES}
          className="rounded-2xl"
        />
      ) : (
        <Image
          src={artifact.src}
          alt={title}
          width={artifact.width}
          height={artifact.height}
          quality={90}
          sizes={FULL_WIDTH_SIZES_ATTR}
          className="h-auto w-full rounded-2xl border border-(--border-faint) bg-(--bg-surface)"
        />
      )}
    </figure>
  );
}
