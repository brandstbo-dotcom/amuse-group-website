"use client";

import React from "react";
import { Globe2, ExternalLink } from "lucide-react";
import { DIVISIONS, SITE_INFO } from "@/lib/data";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-walnut relative border-t border-[#d4a14b]/40 pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/amuse-logo.webp"
                alt="Amuse Group official logo"
                width={108}
                height={75}
                loading="lazy"
                className="h-16 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]"
              />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#dfd0b8]">
              {SITE_INFO.legalEntity} — {SITE_INFO.tagline}. End-to-end strategic sourcing of luxury natural marble, modular wooden doors, bespoke cabinetry, flooring, signage, lighting, and architectural facades.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#e8be72]">
              <Globe2 size={14} className="shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.presenceCountries.join(" | ")}</span>
            </div>
          </div>

          {/* Divisions Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xl font-semibold text-[#f4e6ce]">Collections</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#dfd0b8]">
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <a
                    href="#collections"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("amuse:select-division", { detail: d.id })
                      )
                    }
                    className="transition-colors hover:text-[#e8be72]"
                  >
                    {d.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xl font-semibold text-[#f4e6ce]">Explore</h3>
            <ul className="mt-4 space-y-2 text-sm text-[#dfd0b8]">
              <li><a href="#top" className="hover:text-[#e8be72]">Brand film</a></li>
              <li><a href="#collections" className="hover:text-[#e8be72]">3D material atelier</a></li>
              <li><a href="#engineering" className="hover:text-[#e8be72]">Marble C2S process</a></li>
              <li><a href="#gallery" className="hover:text-[#e8be72]">Lookbook gallery</a></li>
              <li><a href="#factories" className="hover:text-[#e8be72]">Factories &amp; machinery</a></li>
              <li><a href="#global-network" className="hover:text-[#e8be72]">Global partners</a></li>
              <li><a href="#contact" className="hover:text-[#e8be72]">Request a quote</a></li>
            </ul>
          </div>

          {/* Offices */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xl font-semibold text-[#f4e6ce]">India Offices</h3>
            <div className="mt-4 space-y-4 text-xs leading-relaxed text-[#dfd0b8]">
              {SITE_INFO.offices.map((off) => (
                <div key={off.id}>
                  <p className="font-semibold text-[#e8be72]">{off.label}</p>
                  <p className="mt-0.5">{off.address}</p>
                </div>
              ))}
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://www.amusegroup.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#e8be72] hover:underline"
                >
                  www.amusegroup.in <ExternalLink size={11} />
                </a>
                <a
                  href="https://www.kiwaad.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#e8be72] hover:underline"
                >
                  www.kiwaad.com <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="brass-groove mt-12 mb-6" aria-hidden="true" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-[#b9a486] sm:flex-row">
          <p>© {year} {SITE_INFO.brand} ({SITE_INFO.legalEntity}). All rights reserved.</p>
          <p>Crafted in smoked walnut &amp; brushed brass · Innovation Today. Legacy Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}
