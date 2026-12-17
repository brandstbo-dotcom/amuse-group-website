"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface TiltWoodCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  surface?: "walnut" | "teak" | "fluted" | "oak";
  extruded?: boolean;
  className?: string;
}

/**
 * Hardware-accelerated 3D wooden tilt card.
 * Updates transform directly on the element (no CSS-var cascade or React re-render),
 * gated strictly to fine pointer hover devices so touch scrolling stays silky.
 */
export function TiltWoodCard({
  children,
  maxTilt = 6,
  surface = "teak",
  extruded = true,
  className,
  ...rest
}: TiltWoodCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - py) * 2 * maxTilt;
    el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-3px)`;
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "1";
      sheenRef.current.style.background = `radial-gradient(360px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(244, 208, 134, 0.16), transparent 62%)`;
    }
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "relative overflow-hidden rounded-2xl will-change-transform",
        "transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
        surface === "walnut" && "surface-walnut",
        surface === "teak" && "surface-teak",
        surface === "fluted" && "surface-fluted",
        surface === "oak" && "surface-oak",
        extruded ? "wood-panel-extruded" : "wood-panel",
        className
      )}
      {...rest}
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300"
      />
      {children}
    </div>
  );
}
