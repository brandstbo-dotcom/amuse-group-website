"use client";

import React from "react";
import { ESTEEMED_CLIENTS } from "@/lib/data";

export function ClientsMarquee() {
  const rowA = ESTEEMED_CLIENTS.slice(0, 10);
  const rowB = ESTEEMED_CLIENTS.slice(10);

  return (
    <section
      aria-label="Esteemed clients"
      className="surface-fluted relative overflow-hidden border-y border-[#d4a14b]/30 py-12 sm:py-16"
    >
      <div className="amber-heading amber-heading-center mx-auto mb-8 max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-[#f2c97d]">Esteemed partners &amp; developments</p>
        <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#f4e6ce] sm:text-4xl">
          Trusted by India&apos;s most iconic real estate &amp; hospitality names
        </h2>
      </div>

      {/* Transparent edge fade mask so plaques dissolve straight into the live liquid-amber background */}
      <div
        className="relative"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)",
        }}
      >

        {/* Row 1 */}
        <div className="animate-marquee gap-4 py-1.5">
          {[...rowA, ...rowA].map((client, idx) => (
            <div
              key={`a-${idx}`}
              className="surface-walnut wood-panel mx-2 flex min-w-[200px] flex-col items-center justify-center rounded-2xl px-6 py-4 text-center sm:min-w-[228px]"
            >
              <span className="font-display text-2xl font-semibold tracking-[0.06em] text-[#e8be72]">
                {client.name}
              </span>
              <span className="mt-0.5 text-[11px] text-[#b9a486]">{client.subtitle}</span>
            </div>
          ))}
        </div>

        {/* Row 2 */}
        <div className="animate-marquee-reverse mt-3 gap-4 py-1.5">
          {[...rowB, ...rowB].map((client, idx) => (
            <div
              key={`b-${idx}`}
              className="surface-teak wood-panel mx-2 flex min-w-[200px] flex-col items-center justify-center rounded-2xl px-6 py-4 text-center sm:min-w-[228px]"
            >
              <span className="font-display text-2xl font-semibold tracking-[0.06em] text-[#f4e6ce]">
                {client.name}
              </span>
              <span className="mt-0.5 text-[11px] text-[#d4a14b]">{client.subtitle}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
