"use client";

import { useReducedMotion } from "@/lib/motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

interface VariableProximityProps {
  label: string;
  className?: string;
  fromWeight?: number;
  toWeight?: number;
  radius?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
}

export function VariableProximity({
  label,
  className = "",
  fromWeight = 400,
  toWeight = 750,
  radius = 140,
  as: Component = "h2",
}: VariableProximityProps): ReactNode {
  const containerRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    // Disable intensive mouse calculation on touch devices to preserve 60fps scrolling
    if (typeof window !== "undefined" && window.matchMedia("(hover: none) or (pointer: coarse)").matches) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseLeave = () => {
      setMousePos(null);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !mousePos) {
      // Default to bold toWeight on mobile touch devices where mouse proximity does not exist
      letterRefs.current.forEach((el) => {
        if (el) {
          el.style.fontWeight = `${toWeight}`;
          el.style.color = "";
        }
      });
      return;
    }

    letterRefs.current.forEach((el) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const letterCenterX = rect.left + rect.width / 2;
      const letterCenterY = rect.top + rect.height / 2;

      const distance = Math.hypot(
        mousePos.x - letterCenterX,
        mousePos.y - letterCenterY
      );

      if (distance < radius) {
        const proximityRatio = 1 - distance / radius;
        const currentWeight = Math.round(
          fromWeight + (toWeight - fromWeight) * proximityRatio
        );
        el.style.fontWeight = `${currentWeight}`;
        if (proximityRatio > 0.6) {
          el.style.color = "var(--color-accent)";
        } else {
          el.style.color = "";
        }
      } else {
        el.style.fontWeight = `${fromWeight}`;
        el.style.color = "";
      }
    });
  }, [mousePos, fromWeight, toWeight, radius, prefersReducedMotion]);

  const words = label.split(" ");
  let letterIndex = 0;

  return (
    <Component
      ref={containerRef as any}
      className={`inline-block select-none transition-colors ${className}`}
      aria-label={label}
    >
      <span aria-hidden="true">
        {words.map((word, wordIdx) => (
          <span key={wordIdx} className="inline-block">
            <span className="inline-block whitespace-nowrap">
              {word.split("").map((char) => {
                const currentIdx = letterIndex++;
                return (
                  <span
                    key={currentIdx}
                    ref={(node) => {
                      letterRefs.current[currentIdx] = node;
                    }}
                    className="inline-block transition-[font-weight,color] duration-150 ease-out"
                    style={{ fontWeight: fromWeight }}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
            {wordIdx < words.length - 1 ? "\u00A0" : null}
          </span>
        ))}
      </span>
      <span className="sr-only">{label}</span>
    </Component>
  );
}
