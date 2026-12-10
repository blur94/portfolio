import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";
import { Kicker } from "@/components/Kicker";
import { Reveal } from "@/components/Reveal";
import { WordRise } from "@/components/WordRise";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Gilead Odo about remote frontend contracts and senior frontend roles.",
  alternates: { canonical: "/contact" },
};

const linkClass =
  "underline decoration-(--border-default) underline-offset-[5px] transition-colors duration-(--motion-fast) hover:decoration-current focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--text-primary)";

const details: { label: string; value: ReactNode }[] = [
  { label: "Open to", value: "Remote contracts and senior frontend roles" },
  {
    label: "Email",
    value: (
      <a href="mailto:hello@gileadodo.com" className={linkClass}>
        hello@gileadodo.com
      </a>
    ),
  },
  {
    label: "Calendar",
    value: (
      <a
        href="https://cal.com/gileadodo"
        target="_blank"
        rel="noopener noreferrer"
        className={`${linkClass} inline-flex items-center gap-1.5`}
      >
        cal.com/gileadodo
        <ArrowUpRight aria-hidden="true" className="size-4 text-(--text-muted)" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    ),
  },
  { label: "Timezone", value: "WAT · UTC+1" },
];

export default function ContactPage() {
  return (
    <>
      {/* Masthead: CSS-only entrance, so it never waits for hydration and shows without JS. */}
      <section className="pt-16 pb-16 md:pt-20 md:pb-24">
        <Container className="animate-in duration-700 ease-(--ease-out) fade-in slide-in-from-bottom-4 motion-reduce:animate-none">
          <Kicker>Contact</Kicker>
          <h1 className="mb-8 font-display text-[clamp(56px,7vw,96px)] leading-[0.98] tracking-[-0.06em] text-balance text-(--text-primary) italic">
            <span className="text-(--text-display-dim)">Let&rsquo;s </span>talk.
          </h1>
          <p className="max-w-[60ch] text-lg leading-[1.45] tracking-[-0.02em] text-pretty text-(--text-secondary) md:text-[22px]">
            Hiring for a senior frontend role, or need help on a React or Next.js build? Tell me what you&apos;re working
            on and I&apos;ll write back by email.
          </p>

          <dl className="mt-12 max-w-3xl border-b border-(--border-faint) md:mt-16">
            {details.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[minmax(0,1fr)] gap-1 border-t border-(--border-faint) py-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:items-baseline sm:gap-8"
              >
                <dt className="font-heading text-xs font-semibold tracking-[0.08em] text-(--text-tertiary) uppercase">
                  {row.label}
                </dt>
                <dd className="font-heading text-lg leading-snug font-medium tracking-[-0.02em] break-words text-(--text-primary)">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Container>
        {/* #contact-form is linked from the CTA on other pages. */}
        <section
          id="contact-form"
          aria-labelledby="contact-form-heading"
          className="scroll-mt-24 border-t border-(--border-faint) py-16 md:py-24 md:pb-32"
        >
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Kicker>Write to me</Kicker>
              <WordRise
                id="contact-form-heading"
                className="max-w-[16ch] font-heading text-[clamp(28px,2.6vw,40px)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-(--text-primary)"
                segments={[{ text: "Send a message" }]}
              />
              <Reveal delay={80}>
                <p className="mt-5 max-w-[36ch] text-base leading-[1.6] tracking-[-0.01em] text-pretty text-(--text-secondary)">
                  Fill in the gaps in the sentence, then add a few lines about what you have in mind.
                </p>
              </Reveal>
            </div>
            <Reveal className="min-w-0">
              <ContactForm />
            </Reveal>
          </div>
        </section>
      </Container>
    </>
  );
}
