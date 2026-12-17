"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Globe2, MapPin, UserCheck } from "lucide-react";
import { GLOBAL_HUBS } from "@/lib/data";
import { WoodenIcon } from "@/components/ui/WoodenIcon";

const GlobalSourcingGlobe3D = dynamic(
  () =>
    import("@/components/three/GlobalSourcingGlobe3D").then(
      (m) => m.GlobalSourcingGlobe3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] items-center justify-center sm:h-[440px] lg:h-[500px]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#d4a14b]/30 border-t-[#e8be72]" />
      </div>
    ),
  }
);

export function GlobalNetworkSection() {
  const [activeHub, setActiveHub] = useState(GLOBAL_HUBS[0]);

  return (
    <section id="global-network" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="amber-heading max-w-3xl">
          <p className="text-sm font-medium text-[#f2c97d]">
            Today &amp; tomorrow · Global sourcing footprint
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.2rem,4.5vw,3.65rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#f4e6ce]">
            On-ground partners across eight nations
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#dfd0b8]">
            Rather than relying on distant brokers, Amuse Group places dedicated specialists directly at quarries, kilns, and millworks across India, China, Italy, Spain, Greece, Turkey, Oman, and Malaysia — inspecting every block and batch before dispatch.
          </p>
        </div>

        <div className="surface-walnut wood-panel-extruded brass-corner-pins mt-12 grid min-w-0 grid-cols-1 gap-6 overflow-hidden rounded-3xl p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
          {/* Interactive 3D Carved Walnut Globe */}
          <div className="min-w-0 lg:col-span-6">
            <GlobalSourcingGlobe3D activeHub={activeHub} onSelectHub={setActiveHub} />
            <p className="mt-1 text-center text-xs text-[#b9a486]">
              Drag the carved walnut globe or choose a country tab to trace our direct sourcing arc to India.
            </p>
          </div>

          {/* 3D Wooden Country Tabs + Active On-Ground Team Panel */}
          <div className="perspective-stage min-w-0 lg:col-span-6">
            <div
              role="tablist"
              aria-label="Global sourcing hubs"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            >
              {GLOBAL_HUBS.map((hub) => {
                const isSel = hub.id === activeHub.id;
                const shortName = hub.id === "se-asia" ? "Malaysia" : hub.country;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    role="tab"
                    aria-selected={isSel}
                    data-active={isSel ? "true" : "false"}
                    onClick={() => setActiveHub(hub)}
                    className="wood-tab-3d flex items-center justify-center whitespace-nowrap rounded-xl px-2.5 py-2.5 text-center text-xs font-semibold sm:text-sm"
                  >
                    {shortName}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeHub.id}
                initial={{ opacity: 0, rotateX: -4, y: 6 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 3, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="surface-teak wood-panel-extruded mt-6 rounded-2xl p-6"
              >
                <div className="flex items-start gap-4">
                  <WoodenIcon icon={Globe2} size="md" variant="brass" shape="circle" />
                  <div>
                    <p className="text-xs font-semibold text-[#e8be72]">{activeHub.role}</p>
                    <h3 className="mt-0.5 font-display text-3xl font-semibold text-[#f4e6ce]">
                      {activeHub.country}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#dfd0b8]">{activeHub.focus}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {activeHub.members.map((m) => (
                    <div
                      key={m.name}
                      className="wood-well flex items-center gap-3.5 rounded-2xl p-3"
                    >
                      {m.photo ? (
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#d4a14b]/70 bg-[#1a1009] shadow-[0_4px_12px_rgba(0,0,0,0.75)]">
                          <img
                            src={m.photo}
                            alt={`${m.name} — ${m.title}`}
                            width={56}
                            height={56}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      ) : (
                        <WoodenIcon
                          icon={activeHub.id === "india" ? MapPin : UserCheck}
                          size="lg"
                          variant="walnut"
                          shape="circle"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug text-[#f4e6ce]">{m.name}</p>
                        <p className="text-xs text-[#b9a486]">{m.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
