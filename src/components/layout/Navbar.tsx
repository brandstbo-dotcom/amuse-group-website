"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/lib/data";
import { asset, cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Collections", href: "#collections" },
  { label: "Engineering", href: "#engineering" },
  { label: "Gallery", href: "#gallery" },
  { label: "Factories", href: "#factories" },
  { label: "Global Network", href: "#global-network" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "border-b border-[#14100c]/12 bg-white/95 shadow-[0_12px_32px_-24px_rgba(20,15,10,0.35)] backdrop-blur-md"
            : "border-b border-[#14100c]/8 bg-[#faf9f6]/84 backdrop-blur-md"
        )}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:h-[80px] sm:px-6 lg:px-10">
          {/* Official Emblem + Editorial Serif Wordmark on clean light ground */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg py-1"
            aria-label="Amuse Group — Back to top"
          >
            <img
              src={asset("/images/amuse-emblem.webp")}
              alt="Amuse Group emblem"
              width={52}
              height={32}
              className="h-8 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-9"
            />
            <span className="flex flex-col justify-center leading-none">
              <span className="font-display text-xl font-semibold tracking-[0.02em] text-[#14100c] sm:text-[1.45rem]">
                Amuse Group
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#7e5b24]">
                Amuse International
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex xl:gap-2"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap px-2.5 py-2 text-[13.5px] font-medium tracking-[0.01em] text-[#3f3933] transition-colors duration-150 after:absolute after:bottom-1 after:left-2.5 after:right-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#7e5b24] after:transition-transform after:duration-200 hover:text-[#14100c] hover:after:scale-x-100 xl:px-3.5 xl:after:left-3.5 xl:after:right-3.5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Phone + Tactile Wooden CTA */}
          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <a
              href={`tel:${SITE_INFO.phones[0].replace(/\s+/g, "")}`}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-[#3f3933] transition-colors hover:text-[#14100c]"
              aria-label={`Call ${SITE_INFO.phones[0]}`}
              title={`Call ${SITE_INFO.phones[0]}`}
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#14100c]/12 bg-[#f5f2ed] text-[#2a1f17]">
                <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="hidden tabular-nums xl:inline">{SITE_INFO.phones[0]}</span>
            </a>
            <a
              href="#contact"
              className="wood-btn-primary shrink-0 whitespace-nowrap rounded-xl px-4.5 py-2.5 text-[13.5px]"
            >
              <span>Request a quote</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile / Tablet Menu Toggle (wooden textured) */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="wood-btn-primary h-11 w-11 rounded-xl p-0 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {/* Hairline bronze scroll-progress indicator */}
        <div className="h-[1.5px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#5a3b22] via-[#9e783c] to-[#7e5b24]"
            style={{ transform: `scaleX(${progress.toFixed(4)})` }}
          />
        </div>
      </header>

      {/* Mobile Gallery Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="absolute inset-0 bg-[#14100c]/45 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col border-l border-[#14100c]/12 bg-[#faf9f6] p-6 shadow-2xl"
            style={{
              paddingTop: "max(1.5rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="flex items-center justify-between border-b border-[#14100c]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <img
                  src={asset("/images/amuse-emblem.webp")}
                  alt=""
                  width={38}
                  height={24}
                  className="h-6 w-auto object-contain"
                />
                <span className="font-display text-xl font-semibold text-[#14100c]">
                  Amuse Group
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="wood-btn-secondary h-11 w-11 rounded-xl p-0"
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mt-5 flex flex-col divide-y divide-[#14100c]/8" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[50px] items-center justify-between py-3 text-base font-medium text-[#14100c] transition-colors hover:text-[#7e5b24]"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-sm tabular-nums text-[#7e5b24]">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </span>
                  <ArrowUpRight size={16} className="text-[#7e5b24]" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="mt-auto space-y-3 border-t border-[#14100c]/10 pt-5">
              <a
                href={`tel:${SITE_INFO.phones[0].replace(/\s+/g, "")}`}
                className="flex items-center gap-3 text-sm font-medium text-[#3f3933]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#14100c]/12 bg-white text-[#14100c]">
                  <Phone size={15} aria-hidden="true" />
                </span>
                <span className="tabular-nums">{SITE_INFO.phones[0]}</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="wood-btn-primary w-full rounded-xl px-4 py-3 text-sm"
              >
                <span>Request a project quote</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
