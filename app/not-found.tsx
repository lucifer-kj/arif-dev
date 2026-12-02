import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import type { ReactNode } from "react";

export default function NotFound(): ReactNode {
  return (
    <main
      id="main-content"
      className="flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center"
    >
      <div className="mx-auto max-w-md space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 border border-accent/20 text-accent font-bold text-xl">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Page Not Found
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            The page you are looking for doesn&apos;t exist, has been moved, or the link may be outdated.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="focus-ring inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-white font-semibold text-xs sm:text-sm hover:bg-accent-hover transition-colors shadow-sm min-h-[44px] touch-manipulation"
          >
            <Home className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/work"
            className="focus-ring inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-surface text-foreground font-semibold text-xs sm:text-sm hover:bg-surface-muted transition-colors shadow-xs min-h-[44px] touch-manipulation"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Explore Case Studies</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
