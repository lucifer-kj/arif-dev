"use client";

import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type NavItem = {
  label: string;
  href: string;
};

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

function NavThemeToggle(): ReactNode {
  const mounted = useIsMounted();
  const { setTheme, resolvedTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  const toggleTheme = (event: React.MouseEvent<HTMLButtonElement>): void => {
    const next = isDark ? "light" : "dark";

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const supportsViewTransitions =
      typeof document !== "undefined" &&
      typeof document.startViewTransition === "function";

    if (!supportsViewTransitions || prefersReducedMotion) {
      setTheme(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const root = document.documentElement;
    root.style.setProperty("--theme-cx", `${cx}px`);
    root.style.setProperty("--theme-cy", `${cy}px`);
    root.style.setProperty("--theme-r", `${radius}px`);
    root.dataset.themeAnim = "1";

    const transition = document.startViewTransition(() => {
      setTheme(next);
    });

    transition.finished.finally(() => {
      delete root.dataset.themeAnim;
    });
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
          : "Toggle theme"
      }
      aria-pressed={mounted ? isDark : undefined}
      className="focus-ring relative inline-flex h-10 w-10 sm:h-9 sm:w-9 cursor-pointer items-center justify-center rounded-full bg-background/80 hover:bg-surface-muted ring-1 ring-foreground/10 transition-colors touch-manipulation min-h-[44px] min-w-[44px]"
    >
      <span aria-hidden="true" className="relative h-4 w-4">
        <Sun
          className={`absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
            mounted && isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }`}
        />
        <Moon
          className={`absolute inset-0 h-4 w-4 text-foreground transition-all duration-300 ${
            mounted && !isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}

export function Nav(): ReactNode {
  const pathname = usePathname();
  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navContainerRef = useRef<HTMLElement>(null);

  const activeIndex = NAV_ITEMS.findIndex((item) =>
    item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href)
  );
  const activeItem = activeIndex >= 0 ? activeIndex : 0;

  const [pillRect, setPillRect] = useState<{
    x: number;
    width: number;
  } | null>(null);
  const [hasMeasured, setHasMeasured] = useState(false);

  // Measure desktop active pill position
  useLayoutEffect(() => {
    const list = listRef.current;
    const activeEl =
      activeItem >= 0 ? itemRefs.current[activeItem] : null;
    if (!list || !activeEl) {
      setPillRect(null);
      return;
    }
    const listRect = list.getBoundingClientRect();
    const itemRect = activeEl.getBoundingClientRect();
    setPillRect({
      x: itemRect.left - listRect.left,
      width: itemRect.width,
    });
  }, [activeItem, pathname]);

  useEffect(() => {
    if (!pillRect) return;
    const id = requestAnimationFrame(() => setHasMeasured(true));
    return () => cancelAnimationFrame(id);
  }, [pillRect]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on Escape key or outside click
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileMenuOpen]);

  return (
    <nav
      ref={navContainerRef}
      aria-label="Primary Navigation"
      className="fixed left-1/2 top-[max(1rem,env(safe-area-inset-top,1rem))] z-50 -translate-x-1/2 max-w-[calc(100vw-1.5rem)]"
    >
      {/* Desktop Navigation (sm:flex) */}
      <div className="hidden sm:flex items-center gap-1 rounded-full bg-background/90 backdrop-blur-md p-1.5 shadow-md border border-foreground/10">
        <ul ref={listRef} className="relative flex items-center gap-1">
          {pillRect && (
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ x: pillRect.x, width: pillRect.width }}
              transition={
                hasMeasured
                  ? { type: "spring", stiffness: 380, damping: 32 }
                  : { duration: 0 }
              }
              style={{ left: 0, top: 0, bottom: 0 }}
              className="absolute rounded-full bg-foreground/6 ring-1 ring-foreground/10"
            />
          )}
          {NAV_ITEMS.map((item, index) => {
            const isActive = index === activeItem;
            return (
              <li
                key={item.href}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className="relative block"
              >
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className="focus-ring relative inline-flex cursor-pointer items-center justify-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors touch-manipulation min-h-[44px]"
                >
                  <span
                    className={
                      isActive
                        ? "relative z-10 text-foreground font-semibold"
                        : "relative z-10 text-foreground/70 hover:text-foreground"
                    }
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="pl-1 border-l border-foreground/10 ml-0.5">
          <NavThemeToggle />
        </div>
      </div>

      {/* Mobile Navigation Header Pill (visible on < sm screens) */}
      <div className="flex sm:hidden flex-col items-center">
        <div className="flex items-center gap-2 rounded-full bg-background/90 backdrop-blur-md px-3 py-1.5 shadow-md border border-foreground/10">
          <Link
            href="/"
            className="flex items-center gap-2 py-1 pr-1 font-bold text-sm tracking-tight text-foreground min-h-[44px] touch-manipulation"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-white text-xs font-bold">
              A
            </span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              {NAV_ITEMS[activeItem]?.label || "Menu"}
            </span>
          </Link>

          <div className="flex items-center gap-1 pl-1 border-l border-foreground/10">
            <NavThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              className="focus-ring relative inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-foreground/5 hover:bg-foreground/10 transition-colors touch-manipulation min-h-[44px] min-w-[44px]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4 text-foreground" />
              ) : (
                <Menu className="h-4 w-4 text-foreground" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2 w-[calc(100vw-2rem)] max-w-xs rounded-2xl bg-surface/95 backdrop-blur-xl border border-border p-3 shadow-xl"
            >
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = index === activeItem;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors min-h-[48px] touch-manipulation ${
                          isActive
                            ? "bg-accent/10 text-accent font-semibold"
                            : "text-foreground/80 hover:bg-surface-muted hover:text-foreground"
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="h-2 w-2 rounded-full bg-accent" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground/60" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-3 pt-3 border-t border-border flex items-center justify-between px-3 text-[11px] text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Available for projects</span>
                </span>
                <span className="font-mono">Kolkata, IST</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}
