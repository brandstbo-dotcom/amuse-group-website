"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/lib/data";
import { WoodenIcon } from "@/components/ui/WoodenIcon";
import { cn } from "@/lib/utils";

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
      setScrolled(y > 32);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "surface-walnut border-b border-[#d4a14b]/35 shadow-[0_14px_34px_-12px_rgba(4,2,1,0.9)]"
            : "border-b border-[#d4a14b]/15 bg-[#140b06]/70 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-[80px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:gap-5 lg:px-8">
          {/* Official Emblem + Architectural Serif Wordmark */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl py-1 focus-visible:outline-none"
            aria-label="Amuse Group — Back to top"
          >
            <span className="wood-well flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-1.5 transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12">
              <img
                src="/images/amuse-emblem.webp"
                alt="Amuse Group emblem"
                width={40}
                height={24}
                className="h-auto w-full object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
              />
            </span>
            <span className="flex flex-col justify-center leading-none">
              <span className="font-display text-xl font-semibold tracking-wide text-[#f4e6ce] sm:text-2xl">
                Amuse Group
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-[#d4a14b] sm:text-[11px]">
                Amuse International
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium text-[#dfd0b8] transition-[color,background-color] duration-150 hover:bg-[#342013]/70 hover:text-[#f4e6ce] xl:px-3.5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3">
            <a
              href={`tel:${SITE_INFO.phones[0].replace(/\s+/g, "")}`}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-[#dfd0b8] transition-colors hover:text-[#e8be72]"
              aria-label={`Call ${SITE_INFO.phones[0]}`}
              title={`Call ${SITE_INFO.phones[0]}`}
            >
              <WoodenIcon icon={Phone} size="sm" shape="circle" />
              <span className="hidden xl:inline">{SITE_INFO.phones[0]}</span>
            </a>
            <a
              href="#contact"
              className="wood-btn-primary shrink-0 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm"
            >
              <span>Request a quote</span>
              <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="wood-btn-secondary h-11 w-11 rounded-xl p-0 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Inlaid brass scroll progress rule */}
        <div className="h-[2px] w-full bg-[#120905]/80" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#8e6728] via-[#e8be72] to-[#d4a14b]"
            style={{ transform: `scaleX(${progress.toFixed(4)})` }}
          />
        </div>
      </header>

      {/* Mobile Wooden Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            className="absolute inset-0 bg-[#080402]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="surface-walnut wood-panel-extruded absolute right-0 top-0 flex h-full w-[min(86vw,340px)] flex-col border-l border-[#d4a14b]/40 p-6">
            <div className="flex items-center justify-between border-b border-[#d4a14b]/25 pb-4">
              <span className="font-display text-xl font-semibold text-[#f4e6ce]">
                Amuse Group
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="wood-btn-secondary h-10 w-10 rounded-xl p-0"
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="wood-tab-3d flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={16} className="text-[#d4a14b]" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="mt-auto space-y-3 border-t border-[#d4a14b]/25 pt-5">
              <a
                href={`tel:${SITE_INFO.phones[0].replace(/\s+/g, "")}`}
                className="flex items-center gap-3 text-sm text-[#dfd0b8]"
              >
                <WoodenIcon icon={Phone} size="sm" shape="circle" />
                <span>{SITE_INFO.phones[0]}</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="wood-btn-primary w-full rounded-xl px-4 py-3 text-sm"
              >
                Request a project quote
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
