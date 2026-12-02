"use client";

import React, { useRef } from "react";
import { motion, useSpring } from "motion/react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

export interface TactileButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  index?: string;
  label: string;
  variant?: "primary" | "secondary" | "accent" | "ghost";
  statusLed?: boolean;
  href?: string;
  icon?: LucideIcon;
  target?: string;
  rel?: string;
}

export function TactileButton({
  index,
  label,
  variant = "primary",
  statusLed = false,
  href,
  icon: Icon = ArrowRight,
  className = "",
  onClick,
  target,
  rel,
  disabled,
  style,
  ...props
}: TactileButtonProps) {
  const btnRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  // Magnetic proximity spring tracking
  const springConfig = { stiffness: 280, damping: 20 };
  const magneticX = useSpring(0, springConfig);
  const magneticY = useSpring(0, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!btnRef.current || disabled) return;
    // Disable magnetic tracking on touch devices to avoid sticky offset bug
    if (typeof window !== "undefined" && window.matchMedia("(hover: none) or (pointer: coarse)").matches) {
      return;
    }
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distanceX = (e.clientX - centerX) * 0.18;
    const distanceY = (e.clientY - centerY) * 0.18;
    magneticX.set(distanceX);
    magneticY.set(distanceY);
  };

  const handleMouseLeave = () => {
    magneticX.set(0);
    magneticY.set(0);
  };

  const variantStyles = {
    primary:
      "bg-foreground text-background border-foreground/90 shadow-sm hover:bg-foreground/90",
    secondary:
      "bg-surface text-foreground border-border shadow-xs hover:bg-surface-muted hover:border-foreground/30",
    accent:
      "bg-accent text-white border-accent shadow-sm hover:bg-accent-hover",
    ghost:
      "bg-transparent text-foreground border-transparent hover:border-border hover:bg-surface-muted/50",
  };

  const commonClasses = `group relative inline-flex items-center justify-center min-h-[44px] touch-manipulation gap-2.5 px-5 py-2.5 rounded-lg border font-sans text-sm font-semibold tracking-normal transition-all duration-150 active:scale-[0.98] select-none cursor-pointer focus-ring ${
    variantStyles[variant]
  } ${disabled ? "opacity-50 cursor-not-allowed" : ""} ${className}`.trim();

  const content = (
    <>
      {statusLed && (
        <span
          aria-hidden="true"
          className="relative flex h-2 w-2 shrink-0"
        >
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
        </span>
      )}

      {index && (
        <span className="font-mono text-xs opacity-60 font-medium">
          {index}
        </span>
      )}

      <span className="leading-none">{label}</span>

      {Icon && (
        <Icon
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <motion.div
        style={{ x: magneticX, y: magneticY }}
        className="inline-block"
      >
        <Link
          ref={btnRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchEnd={handleMouseLeave}
          onTouchCancel={handleMouseLeave}
          className={commonClasses}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      style={{ x: magneticX, y: magneticY }}
      className="inline-block"
    >
      <button
        ref={btnRef as React.RefObject<HTMLButtonElement>}
        type="button"
        disabled={disabled}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onTouchEnd={handleMouseLeave}
        onTouchCancel={handleMouseLeave}
        className={commonClasses}
        style={style}
        {...props}
      >
        {content}
      </button>
    </motion.div>
  );
}
