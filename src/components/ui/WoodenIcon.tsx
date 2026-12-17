"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface WoodenIconProps {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
  variant?: "walnut" | "oak" | "brass";
  shape?: "rounded" | "circle";
  className?: string;
  iconClassName?: string;
}

const SIZE_MAP = {
  sm: { box: "h-8 w-8", glyph: 15 },
  md: { box: "h-11 w-11", glyph: 19 },
  lg: { box: "h-14 w-14", glyph: 24 },
};

/**
 * Tactile carved wooden medallion housing every UI icon across the site.
 * Uses real wood-grain textures, recessed chisel shadows, and inlaid brass glyphs
 * so no raw naked vector icon sits flat on the layout.
 */
export function WoodenIcon({
  icon: Icon,
  size = "md",
  variant = "walnut",
  shape = "rounded",
  className,
  iconClassName,
}: WoodenIconProps) {
  const { box, glyph } = SIZE_MAP[size];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "shrink-0 select-none transition-transform duration-200",
        box,
        shape === "circle" ? "rounded-full" : "rounded-xl",
        variant === "walnut" && "wood-icon-medallion text-[#e8be72]",
        variant === "oak" && "wood-icon-medallion wood-icon-medallion-light text-[#fff2d6]",
        variant === "brass" &&
          "surface-brass-inlay inline-flex items-center justify-center border border-[#f5d593] text-[#1a0f07] shadow-[inset_0_1px_1px_rgba(255,250,235,0.85),0_3px_0_#5b3b12,0_6px_12px_-4px_rgba(0,0,0,0.75)]",
        className
      )}
    >
      <Icon
        size={glyph}
        strokeWidth={1.75}
        className={cn(
          variant === "brass"
            ? "drop-shadow-[0_1px_0_rgba(255,244,210,0.65)]"
            : "drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]",
          iconClassName
        )}
      />
    </span>
  );
}

/**
 * Shared SVG gradient/pattern defs rendered once in the page shell
 * for engraved timber-and-brass architectural ornaments.
 */
export function WoodSvgDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <linearGradient id="amuse-brass-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f7dca0" />
          <stop offset="48%" stopColor="#d4a14b" />
          <stop offset="100%" stopColor="#8e6728" />
        </linearGradient>
        <pattern id="amuse-wood-grain" width="160" height="160" patternUnits="userSpaceOnUse">
          <image href="/textures/teak-veneer.webp" width="160" height="160" preserveAspectRatio="xMidYMid slice" />
        </pattern>
      </defs>
    </svg>
  );
}
