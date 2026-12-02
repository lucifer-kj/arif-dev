"use client";

import type { ReactNode } from "react";

interface ShinyTextProps {
  children: ReactNode;
  className?: string;
  speed?: number; // in seconds
}

export function ShinyText({
  children,
  className = "",
  speed = 4,
}: ShinyTextProps): ReactNode {
  return (
    <span
      className={`inline-block bg-[linear-gradient(110deg,#111111_35%,#D9541E_50%,#111111_65%)] dark:bg-[linear-gradient(110deg,#F3EEE3_35%,#E0632E_50%,#F3EEE3_65%)] bg-[length:250%_100%] bg-clip-text text-transparent animate-shimmer ${className}`}
      style={{
        animationDuration: `${speed}s`,
      }}
    >
      {children}
    </span>
  );
}
