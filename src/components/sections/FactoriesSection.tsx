"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Factory, Hammer, Gauge, Check, MapPin } from "lucide-react";
import { FACTORIES } from "@/lib/data";
import { WoodenIcon } from "@/components/ui/WoodenIcon";
import { TiltWoodCard } from "@/components/ui/TiltWoodCard";

const FACTORY_ICONS = [Factory, Hammer, Gauge];

export function FactoriesSection() {
  const [activeId, setActiveId] = useState(FACTORIES[0].id);
  const current = FACTORIES.find((f) => f.id === activeId) ?? FACTORIES[0];

  return (
    <section
      id="factories"
      className="surface-fluted relative border-y border-[#d4a14b]/25 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="amber-heading max-w-xl">
            <p className="text-sm font-medium text-[#f2c97d]">
              Workforce, factories &amp; machinery
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4.2vw,3.45rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#f4e6ce]">
              Strength behind the stone &amp; timber
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#dfd0b8]">
              Owned &amp; dedicated manufacturing power in China and Chittorgarh, Rajasthan — backed by laser-guided on-site floor screeding technology for flawless execution at scale.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Amuse Group factories and machinery"
            className="wood-well inline-flex shrink-0 flex-wrap gap-2 rounded-2xl p-2 lg:flex-nowrap"
          >
            {FACTORIES.map((fac, idx) => {
              const Icon = FACTORY_ICONS[idx];
              const isSel = fac.id === current.id;
              return (
                <button
                  key={fac.id}
                  type="button"
                  role="tab"
                  aria-selected={isSel}
                  data-active={isSel ? "true" : "false"}
                  onClick={() => setActiveId(fac.id)}
                  className="wood-tab-3d inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-semibold sm:text-sm"
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{fac.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="perspective-stage mt-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, rotateX: -4, y: 8 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: 3, y: -4 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="surface-walnut wood-panel-extruded grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d4a14b]/40 bg-[#26170e] px-3.5 py-1 text-xs font-semibold text-[#e8be72]">
                  {current.badge}
                </span>
                <h3 className="mt-3 font-display text-3xl font-semibold text-[#f4e6ce] sm:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-[#b9a486]">
                  <MapPin size={14} className="text-[#d4a14b]" />
                  <span>{current.location}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#dfd0b8] sm:text-base">
                  {current.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#f4e6ce]">
                      <WoodenIcon icon={Check} size="sm" variant="walnut" shape="circle" className="mt-0.5 h-6 w-6" iconClassName="h-3 w-3" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {current.id === "clapa" && (
                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    {[
                      { v: "100 m²/h", k: "Continuous rate" },
                      { v: "30 min", k: "Operator training" },
                      { v: "10–20 m", k: "Laser span" },
                    ].map((stat) => (
                      <div key={stat.k} className="wood-well rounded-xl p-3 text-center">
                        <p className="font-display text-xl font-semibold text-[#e8be72]">{stat.v}</p>
                        <p className="mt-0.5 text-[11px] text-[#b9a486]">{stat.k}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-12 lg:col-span-7">
                <TiltWoodCard surface="teak" className="p-2.5 sm:col-span-8">
                  <img
                    src={current.image}
                    alt={current.title}
                    width={900}
                    height={640}
                    loading="lazy"
                    className={
                      current.id === "clapa"
                        ? "aspect-[4/3] w-full rounded-xl bg-[#20130b] object-contain p-3"
                        : "aspect-[4/3] w-full rounded-xl object-cover"
                    }
                  />
                </TiltWoodCard>
                <TiltWoodCard surface="teak" className="p-2.5 sm:col-span-4">
                  <img
                    src={current.secondaryImage}
                    alt={`${current.title} — facility operations`}
                    width={480}
                    height={640}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full rounded-xl object-cover sm:aspect-auto"
                  />
                </TiltWoodCard>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
