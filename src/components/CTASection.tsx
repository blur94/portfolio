import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { WordRise } from "@/components/WordRise";

/**
 * CTASection: the shared closing call to action above the footer.
 * The heading is Visby at the `heading-section` size; Instrument Serif stays on `h1` only.
 */
export function CTASection() {
  return (
    <section aria-labelledby="cta-heading" className="border-t border-(--border-faint)">
      <Container className="flex flex-col items-start justify-between gap-10 py-24 md:flex-row md:items-end md:py-32">
        <WordRise
          id="cta-heading"
          className="max-w-[18ch] text-[clamp(36px,4.2vw,60px)] leading-[1.02] font-semibold tracking-[-0.05em] text-balance text-(--text-primary)"
          segments={[
            { text: "Want to talk about", className: "text-(--text-display-dim)" },
            { text: "yours?" },
          ]}
        />
        <Reveal delay={160}>
          <Button render={<Link href="/contact#contact-form" />} nativeButton={false} variant="arrow">
            Send a message
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
