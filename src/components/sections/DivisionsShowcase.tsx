"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Gem,
  DoorOpen,
  UtensilsCrossed,
  Shirt,
  Layers,
  Signpost,
  LampCeiling,
  Building2,
  Check,
  ArrowUpRight,
  X,
} from "lucide-react";
import { DIVISIONS, type Division, type DivisionId } from "@/lib/data";
import { WoodenIcon } from "@/components/ui/WoodenIcon";
import { cn } from "@/lib/utils";

const MaterialTurntable3D = dynamic(
  () => import("@/components/three/MaterialTurntable3D").then((m) => m.MaterialTurntable3D),
  {
    ssr: false,
    loading: () => (
      <div className="surface-walnut wood-panel-extruded flex min-h-[440px] items-center justify-center rounded-3xl lg:min-h-[600px]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#d4a14b]/30 border-t-[#e8be72]" />
          <p className="mt-3 text-xs text-[#b9a486]">Preparing 3D material turntable…</p>
        </div>
      </div>
    ),
  }
);

const DIVISION_ICONS: Record<DivisionId, typeof Gem> = {
  marble: Gem,
  doors: DoorOpen,
  kitchens: UtensilsCrossed,
  wardrobes: Shirt,
  flooring: Layers,
  signage: Signpost,
  "hardware-lighting": LampCeiling,
  "facades-outdoors": Building2,
};

export function DivisionsShowcase() {
  const [activeId, setActiveId] = useState<DivisionId>("marble");
  const [detailDivision, setDetailDivision] = useState<Division | null>(null);

  const active = DIVISIONS.find((d) => d.id === activeId) ?? DIVISIONS[0];

  // Allow other sections (like Flooring exploded plank CTA) to select a division cleanly
  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<DivisionId>).detail;
      if (id && DIVISIONS.some((d) => d.id === id)) {
        setActiveId(id);
      }
    };
    window.addEventListener("amuse:select-division", handler);
    return () => window.removeEventListener("amuse:select-division", handler);
  }, []);

  useEffect(() => {
    if (!detailDivision) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailDivision(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [detailDivision]);

  return (
    <section id="collections" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="amber-heading max-w-3xl">
          <p className="text-sm font-medium text-[#f2c97d]">Eight integrated architectural divisions</p>
          <h2 className="mt-2 font-display text-[clamp(2.25rem,4.6vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#f4e6ce]">
            Interiors &amp; surfaces crafted with precision
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#dfd0b8] sm:text-lg">
            Select any division below to rotate its interactive 3D architectural model on our walnut-and-brass turntable, or open the complete specification sheet.
          </p>
        </div>

        {/* Main Split Grid: 3D Turntable + 3D Extruded Wooden Division Tabs */}
        <div className="mt-12 grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Sticky 3D Turntable Stage (right on desktop, top on mobile) */}
          <div className="min-w-0 lg:sticky lg:top-24 lg:order-2 lg:col-span-6">
            <MaterialTurntable3D
              activeId={active.id}
              activeIndex={active.index}
              caption={active.turntableCaption}
              detail={active.turntableDetail}
            />
          </div>

          {/* Interactive 3D Wooden Tabs Index + Active 3D Spec Card */}
          <div className="perspective-stage min-w-0 lg:order-1 lg:col-span-6">
            <div
              role="tablist"
              aria-label="Amuse Group architectural divisions"
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {DIVISIONS.map((div) => {
                const isSelected = div.id === active.id;
                const Icon = DIVISION_ICONS[div.id];
                return (
                  <button
                    key={div.id}
                    type="button"
                    role="tab"
                    id={`tab-${div.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${div.id}`}
                    data-active={isSelected ? "true" : "false"}
                    onClick={() => setActiveId(div.id)}
                    onMouseEnter={() => {
                      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                        setActiveId(div.id);
                      }
                    }}
                    className="wood-tab-3d flex items-center gap-3 rounded-2xl px-3.5 py-3 text-left"
                  >
                    <WoodenIcon
                      icon={Icon}
                      size="sm"
                      variant={isSelected ? "oak" : "walnut"}
                    />
                    <div className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block text-[11px] font-semibold tabular-nums",
                          isSelected ? "text-[#341c09]" : "text-[#d4a14b]"
                        )}
                      >
                        {div.index}
                      </span>
                      <span className="block truncate text-sm font-semibold leading-tight">
                        {div.shortTitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* 3D Perspective-Transitioning Active Division Panel */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={active.id}
                role="tabpanel"
                id={`panel-${active.id}`}
                aria-labelledby={`tab-${active.id}`}
                initial={{ opacity: 0, rotateX: -4, y: 8, scale: 0.99 }}
                animate={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
                exit={{ opacity: 0, rotateX: 3, y: -4, scale: 0.99 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="surface-teak wood-panel-extruded mt-6 min-w-0 overflow-hidden rounded-3xl"
                style={{ transformOrigin: "50% 0%" }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#d4a14b]/25">
                  <img
                    src={active.image}
                    alt={active.imageAlt}
                    width={960}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160d07]/85 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap gap-1.5">
                    {active.originsOrTypes.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-[#d4a14b]/35 bg-[#180e08]/85 px-2.5 py-1 text-[11px] font-medium text-[#f4e6ce] backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-xs font-medium text-[#e8be72]">{active.subtitle}</p>
                  <h3 className="mt-1 font-display text-2xl font-semibold leading-tight text-[#f4e6ce] sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#dfd0b8]">
                    {active.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {active.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#f4e6ce] sm:text-sm">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#d4a14b]/60 bg-[#180e08] text-[#e8be72]">
                          <Check size={10} strokeWidth={3} />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#d4a14b]/20 pt-5">
                    <button
                      type="button"
                      onClick={() => setDetailDivision(active)}
                      className="wood-btn-primary rounded-xl px-5 py-2.5 text-sm"
                    >
                      <span>View project references</span>
                      <ArrowUpRight size={15} />
                    </button>
                    <a
                      href="#contact"
                      className="wood-btn-secondary rounded-xl px-4 py-2.5 text-sm"
                    >
                      Enquire for this line
                    </a>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Division Detail Wooden Modal */}
      {detailDivision && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#060301]/88 p-5 sm:p-10 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={detailDivision.title}
          onClick={() => setDetailDivision(null)}
        >
          <div
            className="surface-walnut wood-panel-extruded my-auto max-h-[82vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#d4a14b]">
                  Division {detailDivision.index} · {detailDivision.subtitle}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#f4e6ce]">
                  {detailDivision.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailDivision(null)}
                className="wood-btn-secondary h-10 w-10 shrink-0 rounded-xl p-0"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[#d4a14b]/30">
              <img
                src={detailDivision.image}
                alt={detailDivision.imageAlt}
                width={960}
                height={720}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#dfd0b8]">
              {detailDivision.description}
            </p>

            <div className="wood-well mt-5 rounded-2xl p-4 sm:p-5">
              <h4 className="text-xs font-semibold text-[#e8be72]">
                Range &amp; sourcing origins
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {detailDivision.originsOrTypes.map((o) => (
                  <span
                    key={o}
                    className="surface-teak rounded-lg border border-[#d4a14b]/35 px-3 py-1 text-xs font-medium text-[#f4e6ce]"
                  >
                    {o}
                  </span>
                ))}
              </div>
            </div>

            <div className="wood-well mt-4 rounded-2xl p-4 sm:p-5">
              <h4 className="text-xs font-semibold text-[#e8be72]">
                Landmark developments &amp; applications
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {detailDivision.notableClients.map((c) => (
                  <span
                    key={c}
                    className="rounded-lg border border-[#d4a14b]/25 bg-[#1b110a] px-3 py-1 text-xs text-[#dfd0b8]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDetailDivision(null)}
                className="wood-btn-secondary rounded-xl px-4 py-2.5 text-sm"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setDetailDivision(null)}
                className="wood-btn-primary rounded-xl px-5 py-2.5 text-sm"
              >
                Request samples &amp; pricing
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
