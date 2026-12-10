import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Container: centred page column, capped at --container-max with the standard gutters.
 * Replaces the repeated `mx-auto px-6 md:px-10` wrapper with an inline maxWidth.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-(--container-max) px-6 md:px-10", className)}>
      {children}
    </div>
  );
}
