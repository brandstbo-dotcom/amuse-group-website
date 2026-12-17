"use client";

import React, { useEffect, useState } from "react";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { TiltWoodCard } from "@/components/ui/TiltWoodCard";
import { WoodenIcon } from "@/components/ui/WoodenIcon";
import { cn } from "@/lib/utils";

const GALLERY_ITEMS = [
  {
    src: "/images/hero-poster.webp",
    title: "Grand Hospitality Lobby",
    category: "Integrated Interiors",
    span: "lg:col-span-7 lg:row-span-2",
  },
  {
    src: "/images/cat-doors.webp",
    title: "Fluted Walnut Pivot Doors",
    category: "Modular Door Systems",
    span: "lg:col-span-5",
  },
  {
    src: "/images/cat-hardware.webp",
    title: "Brushed Brass & Smart Hardware",
    category: "Architectural Details",
    span: "lg:col-span-5",
  },
  {
    src: "/images/cat-kitchens.webp",
    title: "European Bespoke Kitchens",
    category: "Modular Cabinetry",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-wardrobes.webp",
    title: "Walk-In Luxury Wardrobes",
    category: "Tailored Millwork",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-flooring.webp",
    title: "Wide-Plank Engineered Oak",
    category: "Wooden Flooring",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-lighting.webp",
    title: "Sculptural Atrium Chandeliers",
    category: "Custom Lighting",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-signage.webp",
    title: "Illuminated Wayfinding Totems",
    category: "Architectural Signage",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-outdoor.webp",
    title: "Teak Poolside Collections",
    category: "Lifestyle Outdoors",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-cornices.webp",
    title: "Classical PU Cornices & Mouldings",
    category: "Architectural Trims",
    span: "lg:col-span-6",
  },
  {
    src: "/images/cat-marble.webp",
    title: "Imported Exotic Marble Slabs",
    category: "Natural Stone",
    span: "lg:col-span-6",
  },
];

export function SignatureGallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_ITEMS.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const current = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="amber-heading max-w-2xl">
            <p className="text-sm font-medium text-[#f2c97d]">Curated architectural lookbook</p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#f4e6ce]">
              Every surface, every room, one cohesive hand
            </h2>
          </div>
          <p className="amber-heading max-w-sm text-sm text-[#e6d7bf]">
            Select any framed panel to inspect finishes full-screen. All showcase photography is served in high-speed WebP.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => (
            <TiltWoodCard
              key={item.title}
              surface="walnut"
              maxTilt={5}
              className={cn("group p-2", item.span)}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative block h-full min-h-[240px] w-full cursor-pointer overflow-hidden rounded-xl text-left focus-visible:outline-none"
                aria-label={`Inspect ${item.title} — ${item.category}`}
              >
                <img
                  src={item.src}
                  alt={`${item.title} — ${item.category} by Amuse Group`}
                  width={960}
                  height={640}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120905]/90 via-[#120905]/15 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="block text-[11px] font-medium text-[#e8be72]">
                      {item.category}
                    </span>
                    <span className="block font-display text-xl font-semibold leading-tight text-[#f4e6ce] sm:text-2xl">
                      {item.title}
                    </span>
                  </div>
                  <WoodenIcon
                    icon={Expand}
                    size="sm"
                    shape="circle"
                    className="opacity-85 transition-transform duration-200 group-hover:scale-110 group-hover:opacity-100"
                  />
                </div>
              </button>
            </TiltWoodCard>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {current && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#060301]/94 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="surface-walnut wood-panel-extruded relative w-full max-w-5xl overflow-hidden rounded-3xl p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-2">
              <div>
                <p className="text-xs font-medium text-[#d4a14b]">
                  {current.category} · {lightboxIdx + 1} / {GALLERY_ITEMS.length}
                </p>
                <p className="font-display text-2xl font-semibold text-[#f4e6ce]">{current.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="wood-btn-secondary h-10 w-10 rounded-xl p-0"
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-[#d4a14b]/35 bg-[#120905]">
              <img
                src={current.src}
                alt={current.title}
                className="max-h-[72vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                }
                className="wood-btn-secondary absolute left-3 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full p-0"
                aria-label="Previous image"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)}
                className="wood-btn-secondary absolute right-3 top-1/2 h-11 w-11 -translate-y-1/2 rounded-full p-0"
                aria-label="Next image"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
