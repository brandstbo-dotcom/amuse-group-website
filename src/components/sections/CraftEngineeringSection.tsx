"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScanSearch,
  Wind,
  Scissors,
  Flame,
  Sparkles,
  PackageCheck,
  DoorOpen,
  Layers,
  Building2,
  Check,
  Rotate3d,
} from "lucide-react";
import {
  MARBLE_C2S_STEPS,
  DOOR_SPECS_TABS,
  FLOORING_TYPES,
  FACADE_TABS,
  type DivisionId,
} from "@/lib/data";
import { WoodenIcon } from "@/components/ui/WoodenIcon";
import { TiltWoodCard } from "@/components/ui/TiltWoodCard";
import { cn } from "@/lib/utils";

const STEP_ICONS = [ScanSearch, Wind, Scissors, Flame, Sparkles, PackageCheck];

const FLOOR_SWATCHES = [
  { name: "Grey Oak", color: "#8d8a84", accent: "#6d6a64" },
  { name: "Rustic Brown", color: "#5e4a3d", accent: "#3f3026" },
  { name: "Natural Oak", color: "#9c7c57", accent: "#73583a" },
  { name: "Smoked Walnut", color: "#362216", accent: "#1e120b" },
];

export function CraftEngineeringSection() {
  const [marbleStep, setMarbleStep] = useState(0);
  const [pillarTab, setPillarTab] = useState<"doors" | "flooring" | "facades">("doors");
  const [doorSubTab, setDoorSubTab] = useState(DOOR_SPECS_TABS[0].id);
  const [facadeSubTab, setFacadeSubTab] = useState(FACADE_TABS[0].id);
  const [selectedSwatch, setSelectedSwatch] = useState(FLOOR_SWATCHES[2].name);

  const activeMarble = MARBLE_C2S_STEPS[marbleStep];
  const activeDoor = DOOR_SPECS_TABS.find((t) => t.id === doorSubTab) ?? DOOR_SPECS_TABS[0];
  const activeFacade = FACADE_TABS.find((t) => t.id === facadeSubTab) ?? FACADE_TABS[0];

  const jumpToTurntable = (id: DivisionId) => {
    window.dispatchEvent(new CustomEvent("amuse:select-division", { detail: id }));
    document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="engineering"
      className="surface-fluted relative border-y border-[#d4a14b]/25 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ============================================================
            PART A: THE MARBLE JOURNEY — CUT-TO-SIZE (C2S) 6-STAGE FLOW
           ============================================================ */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="amber-heading lg:col-span-8">
            <p className="text-sm font-medium text-[#f2c97d]">
              The marble journey · From quarry to tile
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.15rem,4.4vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#f4e6ce]">
              Precision Cut-to-Size (C2S) model
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#dfd0b8]">
              Engineered to compress project timelines and eliminate site wastage. Using proactive block size verification and water-cooled CNC cutting, Botticino and exotic marble arrives calibrated and ready to lay.
            </p>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => jumpToTurntable("marble")}
              className="wood-btn-secondary rounded-xl px-4 py-2.5 text-sm"
            >
              <Rotate3d size={16} className="text-[#e8be72]" />
              <span>Inspect 3D marble rack</span>
            </button>
          </div>
        </div>

        {/* 6 Interactive 3D Wooden Step Tabs */}
        <div className="perspective-stage mt-10">
          <div
            role="tablist"
            aria-label="Marble Cut-to-Size stages"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {MARBLE_C2S_STEPS.map((st, idx) => {
              const active = idx === marbleStep;
              const Icon = STEP_ICONS[idx];
              return (
                <button
                  key={st.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active ? "true" : "false"}
                  onClick={() => setMarbleStep(idx)}
                  className="wood-tab-3d flex flex-col items-start gap-2.5 rounded-2xl p-3.5 text-left"
                >
                  <div className="flex w-full items-center justify-between">
                    <WoodenIcon icon={Icon} size="sm" variant={active ? "oak" : "walnut"} />
                    <span
                      className={cn(
                        "font-display text-lg font-semibold tabular-nums",
                        active ? "text-[#2c1707]" : "text-[#d4a14b]"
                      )}
                    >
                      {st.step}
                    </span>
                  </div>
                  <div>
                    <span className="block text-sm font-semibold leading-tight">{st.title}</span>
                    <span
                      className={cn(
                        "mt-0.5 block text-[11px] leading-snug",
                        active ? "text-[#3a200b]" : "text-[#b9a486]"
                      )}
                    >
                      {st.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 3D Perspective Stage Detail Panel */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeMarble.step}
              initial={{ opacity: 0, rotateX: -4, y: 6 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: 3, y: -4 }}
              transition={{ duration: 0.15, ease: [0.23, 1, 0.32, 1] }}
              className="surface-walnut wood-panel-extruded mt-6 grid gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              style={{ transformOrigin: "50% 0%" }}
            >
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d4a14b]/40 bg-[#26170e] px-3.5 py-1 text-xs font-semibold text-[#e8be72]">
                  Stage {activeMarble.step} of 06 · {activeMarble.metric}
                </div>
                <h3 className="mt-3 font-display text-3xl font-semibold text-[#f4e6ce] sm:text-4xl">
                  {activeMarble.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#d4a14b]">
                  {activeMarble.subtitle}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#dfd0b8]">
                  {activeMarble.summary}
                </p>
                <div className="wood-well mt-5 inline-flex items-center gap-3 rounded-xl px-4 py-3 text-xs text-[#f4e6ce] sm:text-sm">
                  <WoodenIcon icon={Check} size="sm" variant="brass" shape="circle" />
                  <span>{activeMarble.detail}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#d4a14b]/30">
                  <img
                    src="/images/cat-marble.webp"
                    alt="Selected exotic marble slabs racked in Amuse Group gallery"
                    width={520}
                    height={390}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#d4a14b]/30">
                  <img
                    src="/images/authentic/marble-onyx-project.webp"
                    alt="Installed backlit natural onyx marble feature wall by Amuse Group"
                    width={520}
                    height={390}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full object-cover"
                  />
                </div>
                <div className="wood-well col-span-2 flex items-center justify-between rounded-xl px-4 py-2.5 text-xs text-[#dfd0b8]">
                  <span>Stage progression</span>
                  <div className="flex items-center gap-1.5">
                    {MARBLE_C2S_STEPS.map((s, i) => (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => setMarbleStep(i)}
                        aria-label={`Go to stage ${s.step}: ${s.title}`}
                        className={cn(
                          "h-2 cursor-pointer rounded-full transition-all duration-200",
                          i === marbleStep ? "w-7 bg-[#e8be72]" : i < marbleStep ? "w-2.5 bg-[#8e6728]" : "w-2.5 bg-[#4a2f1c]"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="brass-groove my-16 sm:my-20" aria-hidden="true" />

        {/* ============================================================
            PART B: 3D-TABBED ARCHITECTURAL ENGINEERING EXPLORER
           ============================================================ */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="amber-heading max-w-2xl">
            <p className="text-sm font-medium text-[#f2c97d]">
              Inside the specification
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#f4e6ce]">
              Doors, timber flooring &amp; facade systems
            </h2>
          </div>

          {/* Master 3-Way 3D Wooden Switcher */}
          <div
            role="tablist"
            aria-label="Engineering deep-dive categories"
            className="wood-well inline-flex shrink-0 flex-wrap gap-2 rounded-2xl p-2 lg:flex-nowrap"
          >
            {[
              { id: "doors" as const, label: "Door Engineering", icon: DoorOpen },
              { id: "flooring" as const, label: "Wooden Flooring", icon: Layers },
              { id: "facades" as const, label: "Facade Systems", icon: Building2 },
            ].map((t) => {
              const active = pillarTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active ? "true" : "false"}
                  onClick={() => setPillarTab(t.id)}
                  className="wood-tab-3d inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-semibold sm:text-sm"
                >
                  <t.icon size={15} aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="perspective-stage mt-8">
          <AnimatePresence mode="wait" initial={false}>
            {pillarTab === "doors" && (
              <motion.div
                key="doors"
                initial={{ opacity: 0, rotateX: -4, y: 6 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 3, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="surface-walnut wood-panel-extruded rounded-3xl p-5 sm:p-8"
              >
                <div className="flex flex-wrap gap-2.5">
                  {DOOR_SPECS_TABS.map((sub) => {
                    const isSel = sub.id === activeDoor.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        data-active={isSel ? "true" : "false"}
                        onClick={() => setDoorSubTab(sub.id)}
                        className="wood-tab-3d rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-3xl font-semibold text-[#f4e6ce]">
                      {activeDoor.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#dfd0b8] sm:text-base">
                      {activeDoor.description}
                    </p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {activeDoor.specs.map((sp) => (
                        <div
                          key={sp.name}
                          className="surface-teak wood-panel rounded-2xl p-4"
                        >
                          <p className="text-sm font-semibold text-[#e8be72]">{sp.name}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#dfd0b8]">{sp.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                    <TiltWoodCard surface="teak" className="p-2">
                      <img
                        src={activeDoor.image}
                        alt={`${activeDoor.title} — factory detail`}
                        width={640}
                        height={480}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                      />
                    </TiltWoodCard>
                    <TiltWoodCard surface="teak" className="p-2">
                      <img
                        src={activeDoor.imageSecondary}
                        alt={`${activeDoor.title} — cross-section and fabrication`}
                        width={640}
                        height={480}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                      />
                    </TiltWoodCard>
                    <p className="text-xs text-[#b9a486] sm:col-span-2">
                      Authentic fabrication &amp; profile photography from Amuse Group&apos;s modular door millworks.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {pillarTab === "flooring" && (
              <motion.div
                key="flooring"
                initial={{ opacity: 0, rotateX: -4, y: 6 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 3, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="space-y-6"
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {FLOORING_TYPES.map((fl) => (
                    <TiltWoodCard key={fl.id} surface="teak" className="flex flex-col p-5">
                      <span className="inline-block w-fit rounded-lg border border-[#d4a14b]/40 bg-[#180e08] px-2.5 py-1 text-[11px] font-semibold text-[#e8be72]">
                        {fl.badge}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#f4e6ce]">
                        {fl.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#dfd0b8]">{fl.summary}</p>
                      <ul className="mt-4 space-y-2 border-t border-[#d4a14b]/20 pt-3">
                        {fl.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2 text-xs text-[#f4e6ce]">
                            <Check size={13} className="mt-0.5 shrink-0 text-[#d4a14b]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </TiltWoodCard>
                  ))}
                </div>

                {/* Timber Finish Swatch Bar + Jump to 3D Exploded 3-Ply Plank */}
                <div className="surface-walnut wood-panel-extruded flex flex-col items-start justify-between gap-5 rounded-3xl p-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-xs font-semibold text-[#d4a14b]">
                      Popular architectural timber tones · Selected: <span className="text-[#f4e6ce]">{selectedSwatch}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {FLOOR_SWATCHES.map((sw) => {
                        const isSel = selectedSwatch === sw.name;
                        return (
                          <button
                            key={sw.name}
                            type="button"
                            onClick={() => setSelectedSwatch(sw.name)}
                            className={cn(
                              "inline-flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all",
                              isSel
                                ? "border-[#e8be72] bg-[#342013] text-[#f4e6ce] shadow-[0_0_0_1px_#e8be72]"
                                : "border-[#d4a14b]/25 bg-[#1a1009] text-[#dfd0b8] hover:border-[#d4a14b]/60"
                            )}
                          >
                            <span
                              className="h-4 w-4 rounded-full border border-white/25"
                              style={{ background: `linear-gradient(135deg, ${sw.color}, ${sw.accent})` }}
                            />
                            {sw.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToTurntable("flooring")}
                    className="wood-btn-primary shrink-0 rounded-xl px-5 py-3 text-sm"
                  >
                    <Rotate3d size={16} />
                    <span>Inspect 3D exploded 3-ply plank</span>
                  </button>
                </div>
              </motion.div>
            )}

            {pillarTab === "facades" && (
              <motion.div
                key="facades"
                initial={{ opacity: 0, rotateX: -4, y: 6 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 3, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="surface-walnut wood-panel-extruded rounded-3xl p-5 sm:p-8"
              >
                <div className="flex flex-wrap gap-2.5">
                  {FACADE_TABS.map((sub) => {
                    const isSel = sub.id === activeFacade.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        data-active={isSel ? "true" : "false"}
                        onClick={() => setFacadeSubTab(sub.id)}
                        className="wood-tab-3d rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-3xl font-semibold text-[#f4e6ce]">
                      {activeFacade.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#dfd0b8] sm:text-base">
                      {activeFacade.description}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {activeFacade.specs.map((s) => (
                        <li key={s} className="wood-well flex items-start gap-3 rounded-xl px-4 py-3 text-xs text-[#f4e6ce] sm:text-sm">
                          <Check size={15} className="mt-0.5 shrink-0 text-[#e8be72]" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-7">
                    <TiltWoodCard surface="teak" className="p-2.5">
                      <img
                        src={activeFacade.image}
                        alt={activeFacade.title}
                        width={960}
                        height={720}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-xl object-cover"
                      />
                    </TiltWoodCard>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
