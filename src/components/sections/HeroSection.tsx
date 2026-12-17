"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX, Pause, X, Compass, ArrowDown } from "lucide-react";
import { HERO_METRICS } from "@/lib/data";
import { WoodenIcon } from "@/components/ui/WoodenIcon";

export function HeroSection() {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [cinemaOpen, setCinemaOpen] = useState(false);

  const toggleMute = () => {
    const v = bgVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    v.volume = 1;
    setMuted(v.muted);
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    }
  };

  const togglePlay = () => {
    const v = bgVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const openCinema = () => {
    bgVideoRef.current?.pause();
    setPlaying(false);
    setCinemaOpen(true);
  };

  const closeCinema = () => {
    setCinemaOpen(false);
    const v = bgVideoRef.current;
    if (v) {
      v.muted = true;
      setMuted(true);
      v.play().catch(() => {});
      setPlaying(true);
    }
  };

  useEffect(() => {
    if (!cinemaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCinema();
    };
    window.addEventListener("keydown", onKey);
    const mv = modalVideoRef.current;
    if (mv) {
      mv.currentTime = 0;
      mv.volume = 1;
      mv.muted = false;
      mv.play().catch(() => {
        mv.muted = true;
        mv.play().catch(() => {});
      });
    }
    return () => window.removeEventListener("keydown", onKey);
  }, [cinemaOpen]);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-[92px] pb-10 sm:pt-[104px] sm:pb-14 lg:pb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Monumental Carved Smoked-Walnut & Brass Video Proscenium Frame */}
        <div className="surface-walnut wood-panel-extruded brass-corner-pins relative overflow-hidden rounded-[28px] p-2 sm:p-3">
          <div className="relative flex min-h-[78vh] w-full flex-col justify-between overflow-hidden rounded-[20px] border border-[#d4a14b]/35 bg-[#120905] sm:min-h-[82vh]">
            {/* Full-bleed compressed homepage intro video (instant WebP poster for fast LCP) */}
            <video
              ref={bgVideoRef}
              className="absolute inset-0 h-full w-full object-cover object-center"
              src="/video/amuse-intro.mp4?v=2"
              poster="/images/hero-poster.webp"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-label="Amuse Group 45-second architectural showcase intro video"
            >
              <track
                kind="captions"
                src="/video/amuse-intro.vtt?v=2"
                srcLang="en"
                label="English captions"
              />
            </video>

            {/* Rich warm architectural espresso vignette keeping typography crisp */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,9,5,0.68) 0%, rgba(16,9,5,0.28) 38%, rgba(14,8,4,0.68) 72%, rgba(12,6,3,0.92) 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 70% 60% at 18% 72%, rgba(18,10,5,0.72) 0%, transparent 65%)",
              }}
            />

            {/* Top subtle bar inside proscenium: presence tag + video audio controls */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-5 pt-5 sm:px-9 sm:pt-7">
              <div className="surface-teak wood-panel inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium text-[#f4e6ce]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#e8be72] shadow-[0_0_8px_#e8be72]" />
                <span>Strategic sourcing across India, Europe, China &amp; the Middle East</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="wood-btn-secondary h-10 w-10 rounded-full p-0"
                  aria-label={playing ? "Pause background video" : "Play background video"}
                  title={playing ? "Pause reel" : "Play reel"}
                >
                  {playing ? <Pause size={15} /> : <Play size={15} className="translate-x-[1px]" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="wood-btn-secondary inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-xs"
                  aria-label={muted ? "Unmute intro video voiceover" : "Mute intro video"}
                >
                  {muted ? <VolumeX size={15} className="text-[#e8be72]" /> : <Volume2 size={15} className="text-[#e8be72]" />}
                  <span className="hidden sm:inline">{muted ? "Unmute film" : "Sound on"}</span>
                </button>
              </div>
            </div>

            {/* Center/Bottom Editorial Headline & Mechanical Wooden CTAs */}
            <div className="relative z-10 mt-auto grid items-end gap-8 px-5 pb-7 pt-16 sm:px-9 sm:pb-10 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-8">
                <h1 className="font-display text-[clamp(2.85rem,6.4vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.025em] text-[#f4e6ce] drop-shadow-[0_6px_28px_rgba(4,2,1,0.85)]">
                  Building Tomorrow&apos;s Luxury Today
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#e9dbc3] drop-shadow-[0_2px_10px_rgba(4,2,1,0.9)] sm:text-lg">
                  Amuse Group curates rare imported marble, pre-assembled modular wooden doors, bespoke European kitchens, wardrobes, engineered flooring, architectural signage, lighting, and facades for India&apos;s landmark developments.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={openCinema}
                    className="wood-btn-primary rounded-xl px-6 py-3.5 text-sm sm:text-base"
                  >
                    <Play size={17} fill="currentColor" aria-hidden="true" />
                    <span>Watch brand film with voiceover</span>
                  </button>
                  <a
                    href="#collections"
                    className="wood-btn-secondary rounded-xl px-6 py-3.5 text-sm sm:text-base"
                  >
                    <Compass size={17} className="text-[#e8be72]" aria-hidden="true" />
                    <span>Explore 3D collections</span>
                  </a>
                </div>
              </div>

              {/* Right floating carved oak scroll cue card */}
              <div className="hidden justify-end lg:col-span-4 lg:flex">
                <a
                  href="#collections"
                  className="surface-teak wood-panel-extruded group flex max-w-[260px] items-center gap-4 rounded-2xl p-4 transition-transform duration-200 hover:-translate-y-1"
                >
                  <WoodenIcon icon={ArrowDown} size="md" variant="brass" shape="circle" />
                  <div>
                    <p className="font-display text-lg font-semibold leading-tight text-[#f4e6ce]">
                      Interactive 3D Atelier
                    </p>
                    <p className="mt-0.5 text-xs text-[#dfd0b8]">
                      Rotate marble slabs, pivot doors &amp; 3-ply flooring below
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Carved Timber Key Metrics Bar */}
        <div className="mt-6 grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-4">
          {HERO_METRICS.map((item) => (
            <div
              key={item.label}
              className="surface-teak wood-panel-extruded rounded-2xl px-5 py-4 sm:px-6 sm:py-5"
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-[#e8be72] sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-[#dfd0b8] sm:text-sm">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Full-Screen 3D Wooden Cinema Modal (Unmuted 45s Reel + Controls) */}
      {cinemaOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#060301]/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Amuse Group brand film"
          onClick={closeCinema}
        >
          <div
            className="surface-walnut wood-panel-extruded relative w-full max-w-5xl overflow-hidden rounded-3xl p-2.5 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between px-2">
              <div className="flex items-center gap-3">
                <img
                  src="/images/amuse-emblem.webp"
                  alt=""
                  width={28}
                  height={16}
                  className="h-auto w-7 object-contain"
                />
                <span className="font-display text-lg font-semibold text-[#f4e6ce] sm:text-xl">
                  Amuse Group — Strategic Sourcing Film
                </span>
              </div>
              <button
                type="button"
                onClick={closeCinema}
                className="wood-btn-secondary h-10 w-10 rounded-xl p-0"
                aria-label="Close video player"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[#d4a14b]/40 bg-black">
              <video
                ref={modalVideoRef}
                className="h-full w-full object-contain"
                src="/video/amuse-intro.mp4?v=2"
                poster="/images/hero-poster.webp"
                autoPlay
                controls
                playsInline
              >
                <track
                  kind="captions"
                  src="/video/amuse-intro.vtt?v=2"
                  srcLang="en"
                  label="English"
                  default
                />
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
