"use client";

import { useReducedMotion } from "@/lib/motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

interface TechTextProps {
  text: string;
  className?: string;
  scrambleSpeed?: number;
  maxIterations?: number;
  characters?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

const DEFAULT_CHARS = "01#_/[*]-=+~^";

export function TechText({
  text,
  className = "",
  scrambleSpeed = 35,
  maxIterations = 12,
  characters = DEFAULT_CHARS,
  as: Component = "span",
}: TechTextProps): ReactNode {
  const prefersReducedMotion = useReducedMotion();
  const [displayText, setDisplayText] = useState(text);
  const [isScrambling, setIsScrambling] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startScramble = useCallback(() => {
    if (prefersReducedMotion) {
      setDisplayText(text);
      return;
    }

    let iteration = 0;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsScrambling(true);

    intervalRef.current = setInterval(() => {
      setDisplayText(() =>
        text
          .split("")
          .map((char, index) => {
            if (char === " " || char === "\n") return char;
            if (index < iteration) {
              return text[index];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setIsScrambling(false);
      }

      iteration += text.length / maxIterations;
    }, scrambleSpeed);
  }, [text, characters, maxIterations, scrambleSpeed, prefersReducedMotion]);

  useEffect(() => {
    // Initial entrance scramble
    startScramble();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [startScramble]);

  return (
    <Component
      onMouseEnter={startScramble}
      className={`font-mono transition-colors cursor-default select-none ${className}`}
      aria-label={text}
      data-scrambling={isScrambling ? "true" : undefined}
    >
      <span aria-hidden="true">{displayText}</span>
      <span className="sr-only">{text}</span>
    </Component>
  );
}
