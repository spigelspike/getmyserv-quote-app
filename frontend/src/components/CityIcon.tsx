"use client";

import Image from "next/image";
import { getCityMeta } from "@/lib/cityIcons";

export interface CityIconProps {
  city?: string | null;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<CityIconProps["size"]>, string> = {
  xs: "h-5 w-5 rounded-[6px]",
  sm: "h-6 w-6 rounded-[8px]",
  md: "h-10 w-10 rounded-[12px]",
  lg: "h-11 w-11 rounded-[12px]",
};

const SIZE_PX: Record<NonNullable<CityIconProps["size"]>, number> = {
  xs: 20,
  sm: 24,
  md: 40,
  lg: 44,
};

export function CityIcon({
  city,
  size = "md",
  className = "",
}: CityIconProps): React.JSX.Element {
  const meta = getCityMeta(city) ?? getCityMeta("All")!;
  const px = SIZE_PX[size];

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-black/[0.04] ${SIZE_CLASSES[size]} ${className}`}
      style={{ backgroundColor: meta.bgTint }}
    >
      <Image
        src={meta.iconSrc}
        alt=""
        width={px}
        height={px}
        sizes={`${px}px`}
        className="h-full w-full object-cover"
        aria-hidden="true"
      />
    </span>
  );
}
