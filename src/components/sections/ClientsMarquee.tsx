"use client";

import React from "react";
import { asset } from "@/lib/utils";

interface ClientLogo {
  name: string;
  src: string;
  /** Subtle per-mark optical height tuning so tall crests and wide wordmarks read with equal visual weight */
  maxH?: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { name: "DLF — Building India", src: "/images/clients/dlf.webp", maxH: "max-h-10 sm:max-h-11" },
  { name: "Emaar India", src: "/images/clients/emaar.webp", maxH: "max-h-10 sm:max-h-12" },
  { name: "The Oberoi Group", src: "/images/clients/oberoi.webp", maxH: "max-h-12 sm:max-h-14" },
  { name: "The Leela Palaces, Hotels & Resorts", src: "/images/clients/the-leela.webp", maxH: "max-h-14 sm:max-h-16" },
  { name: "Godrej Properties", src: "/images/clients/godrej.webp", maxH: "max-h-[68px] sm:max-h-[82px]" },
  { name: "Brookfield India Real Estate Trust", src: "/images/clients/brookfield.webp", maxH: "max-h-11 sm:max-h-12" },
  { name: "Hines", src: "/images/clients/hines.webp", maxH: "max-h-8 sm:max-h-9" },
  { name: "Elan Group — Building the Future", src: "/images/clients/elan.webp", maxH: "max-h-11 sm:max-h-12" },
  { name: "Whiteland Corporation", src: "/images/clients/whiteland.webp", maxH: "max-h-9 sm:max-h-10" },
  { name: "Krisumi Corporation", src: "/images/clients/krisumi.webp", maxH: "max-h-11 sm:max-h-12" },
  { name: "M3M India", src: "/images/clients/m3m.webp", maxH: "max-h-11 sm:max-h-12" },
  { name: "Kalpataru", src: "/images/clients/kalpataru.webp", maxH: "max-h-9 sm:max-h-10" },
  { name: "Hero Homes", src: "/images/clients/hero-homes.webp", maxH: "max-h-12 sm:max-h-14" },
  { name: "IREO — The Big Multiplier", src: "/images/clients/ireo.webp", maxH: "max-h-10 sm:max-h-11" },
  { name: "Amrita Hospital Faridabad", src: "/images/clients/amrita.webp", maxH: "max-h-11 sm:max-h-12" },
  { name: "Blackstone", src: "/images/clients/blackstone.webp", maxH: "max-h-10 sm:max-h-11" },
];

export function ClientsMarquee() {
  return (
    <section
      id="clients"
      aria-label="Esteemed clients"
      className="surface-band relative py-16 sm:py-22 lg:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Esteemed partners &amp; developments</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.15rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#14100c]">
              Trusted by India&apos;s most iconic real estate &amp; hospitality names
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#574f47]">
            Official developers, institutional portfolios, five-star hotel groups, and flagship institutions supplied by Amuse Group.
          </p>
        </div>

        {/* Crisp 4x4 Swiss-Italian Architectural Logo Matrix (2x8 on mobile) */}
        <div className="mt-10 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#14100c]/10 bg-[#14100c]/10 gap-px shadow-[0_18px_40px_-30px_rgba(20,15,10,0.2)] sm:mt-12 md:grid-cols-4">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.name}
              className="group flex h-28 items-center justify-center bg-white/95 px-6 py-5 transition-colors duration-200 hover:bg-white sm:h-32 sm:px-8 lg:h-36"
            >
              <img
                src={asset(client.src)}
                alt={client.name}
                title={client.name}
                loading="lazy"
                className={`${client.maxH ?? "max-h-11"} w-auto max-w-[82%] object-contain opacity-92 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05] group-hover:opacity-100`}
              />
            </div>
          ))}
        </div>

        <p className="mt-5 text-center text-xs tracking-[0.01em] text-[#645c53] sm:text-left">
          Additional signature supplies include Trident Hotels, Le Méridien, Radisson Blu, and 32nd Milestone Gurugram.
        </p>
      </div>
    </section>
  );
}
