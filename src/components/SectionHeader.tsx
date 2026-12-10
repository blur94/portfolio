import type { ReactNode } from "react";

import { Kicker } from "@/components/Kicker";
import { WordRise } from "@/components/WordRise";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  kicker: string;
  /** First clause of the heading, in the primary text colour. */
  title: string;
  /** Optional second clause, set in the dimmed display colour. */
  titleDim?: string;
  /** Short paragraph aligned to the right on desktop. */
  description?: string;
  /** Action (usually a Button) aligned to the right on desktop. */
  action?: ReactNode;
  id?: string;
  className?: string;
}

/**
 * SectionHeader: the section opener. A hairline rule, a Kicker, a large two-tone
 * Visby heading, and an optional description or action on the right.
 * Stacks on mobile.
 */
export function SectionHeader({
  kicker,
  title,
  titleDim,
  description,
  action,
  id,
  className,
}: SectionHeaderProps) {
  const hasAside = Boolean(description || action);

  return (
    <header
      className={cn(
        "mb-12 grid gap-8 border-t border-(--border-faint) pt-6 md:mb-16 md:pt-8",
        hasAside && "md:grid-cols-[minmax(0,1fr)_auto] md:items-end md:gap-16",
        className
      )}
    >
      <div>
        <Kicker>{kicker}</Kicker>
        <WordRise
          id={id}
          className="max-w-[18ch] text-[clamp(36px,4.2vw,60px)] leading-[1.02] font-semibold tracking-[-0.05em] text-balance text-(--text-primary)"
          segments={[
            { text: title },
            ...(titleDim ? [{ text: titleDim, className: "text-(--text-display-dim)" }] : []),
          ]}
        />
      </div>

      {hasAside && (
        <div className="flex flex-col items-start gap-6 md:max-w-[38ch] md:items-end md:text-right">
          {description && (
            <p className="text-base leading-normal tracking-[-0.01em] text-(--text-muted) md:text-lg">
              {description}
            </p>
          )}
          {action}
        </div>
      )}
    </header>
  );
}
