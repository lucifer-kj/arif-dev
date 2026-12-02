"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
import {
  InstagramLogo,
  LinkedInLogo,
  UpworkLogo,
  WhatsAppLogo,
} from "@/components/ui/brand-logos";
import { personalData } from "@/lib/personal-data";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const CONNECT_CHANNELS = [
  {
    label: "WhatsApp",
    href: personalData.whatsappUrl,
    Icon: WhatsAppLogo,
    hoverColor: "group-hover:text-[#25D366]",
  },
  {
    label: "Email",
    href: `mailto:${personalData.email}`,
    Icon: Mail,
    hoverColor: "group-hover:text-sky-400",
  },
  {
    label: "LinkedIn",
    href: personalData.socials.linkedin,
    Icon: LinkedInLogo,
    hoverColor: "group-hover:text-[#0A66C2]",
  },
  {
    label: "Upwork",
    href: personalData.socials.upwork,
    Icon: UpworkLogo,
    hoverColor: "group-hover:text-[#14A800]",
  },
  {
    label: "Instagram",
    href: personalData.socials.instagram,
    Icon: InstagramLogo,
    hoverColor: "group-hover:text-[#E4405F]",
  },
  {
    label: "Call",
    href: `tel:${personalData.phone.replace(/\s+/g, "")}`,
    Icon: Phone,
    hoverColor: "group-hover:text-emerald-400",
  },
];

export function Footer(): ReactNode {
  const [kolkataTime, setKolkataTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeString = new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        setKolkataTime(timeString);
      } catch {
        setKolkataTime("14:00:00");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full border-t border-border-dark bg-surface-dark text-surface-dark-foreground/75 py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        {/* Top Minimalist CTA Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 border-b border-border-dark">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 tracking-wider uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for select projects
            </div>
            <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-surface-dark-foreground leading-tight max-w-lg">
              Let&apos;s build systems that actually run your business.
            </h3>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-surface-dark-foreground text-surface-dark font-semibold text-xs sm:text-sm hover:opacity-90 transition-all active:scale-95 shadow-sm min-h-[44px] touch-manipulation"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Middle Clean Grid: Brand / Pages / Connect */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Col 1-5: Identity & Live Location/Clock */}
          <div className="md:col-span-5 space-y-3">
            <div className="text-sm font-semibold tracking-tight text-surface-dark-foreground">
              {personalData.name}
            </div>
            <p className="text-xs text-surface-dark-foreground/70 max-w-sm leading-relaxed">
              {personalData.role}. Designing fast Next.js applications,
              headless Shopify storefronts, and event-driven automations.
            </p>
            <div className="inline-flex items-center gap-2 pt-2 text-xs font-mono text-surface-dark-foreground/70">
              <span>📍 {personalData.location}</span>
              <span className="text-surface-dark-foreground/30">·</span>
              <span className="tabular-nums font-semibold text-surface-dark-foreground">
                {kolkataTime || "IST"}
              </span>
              <span className="text-surface-dark-foreground/70">IST</span>
            </div>
          </div>

          {/* Col 6-7: Real Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-surface-dark-foreground/90 font-semibold">
              Navigation
            </div>
            <ul className="space-y-1 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-surface-dark-foreground/70 hover:text-surface-dark-foreground transition-colors min-h-[44px] py-1.5 inline-flex items-center touch-manipulation"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 8-12: Direct Channels with Real Custom Brand Vector Icons */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-wider text-surface-dark-foreground/90 font-semibold">
              Connect
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
              {CONNECT_CHANNELS.map(({ label, href, Icon, hoverColor }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`group inline-flex items-center gap-2.5 text-surface-dark-foreground/80 hover:text-surface-dark-foreground transition-colors min-h-[44px] py-1.5 touch-manipulation ${hoverColor}`}
                >
                  <Icon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-110" />
                  <span className="font-medium">{label}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity text-surface-dark-foreground/50 group-hover:text-surface-dark-foreground" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Minimalist Bar */}
        <div className="pt-8 border-t border-border-dark/60 flex items-center justify-between text-xs text-surface-dark-foreground/60">
          <div>
            &copy; {new Date().getFullYear()} {personalData.name}. All rights reserved.
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top of page"
            className="hover:text-surface-dark-foreground transition-colors flex items-center gap-1.5 cursor-pointer min-h-[44px] px-2 py-1.5 touch-manipulation"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
