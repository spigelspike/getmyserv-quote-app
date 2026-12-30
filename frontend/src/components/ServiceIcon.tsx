"use client";

import Image from "next/image";
import { useState } from "react";
import { resolveServiceIcon } from "@/lib/serviceIconResolver";
import type { CategoryGroup } from "@/lib/api";

export interface ServiceIconProps {
  title?: string | null;
  category?: string | null;
  categoryGroup?: CategoryGroup | string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { box: "h-11 w-11 rounded-[12px]", px: 44 },
  md: { box: "h-[52px] w-[52px] rounded-[14px]", px: 52 },
  lg: { box: "h-[60px] w-[60px] rounded-[16px]", px: 60 },
} as const;

export function ServiceIcon({
  title,
  category,
  categoryGroup,
  size = "md",
  className = "",
}: ServiceIconProps): React.JSX.Element {
  const resolved = resolveServiceIcon({ title, category, categoryGroup });
  const [useFallback, setUseFallback] = useState(false);

  const dims = SIZE_MAP[size];
  const imageSrc = useFallback ? resolved.fallbackSrc : resolved.src;

  return (
    <span
      style={{ backgroundColor: resolved.surfaceBg }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-black/[0.04] shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${dims.box} ${className}`}
    >
      <Image
        key={imageSrc}
        src={imageSrc}
        alt={resolved.label}
        width={dims.px}
        height={dims.px}
        sizes={`${dims.px}px`}
        onError={() => {
          if (!useFallback && resolved.src !== resolved.fallbackSrc) {
            setUseFallback(true);
          }
        }}
        className="h-full w-full object-cover select-none"
      />
    </span>
  );
}
