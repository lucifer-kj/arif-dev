import type { ReactNode } from "react";

export default function Loading(): ReactNode {
  return (
    <div
      aria-label="Loading page content"
      aria-live="polite"
      className="flex min-h-[50vh] w-full items-center justify-center py-20"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex h-8 w-8 items-center justify-center">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
        </div>
        <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
          Loading...
        </span>
      </div>
    </div>
  );
}
