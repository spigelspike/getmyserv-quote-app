"use client";

import Image from "next/image";
import { useMemo } from "react";
import {
  CATEGORY_GROUPS,
  type CategoryGroup,
  type CategoryGroupSlug,
  getGroupForCategory,
  type RequestItem,
} from "@/lib/api";

export interface CategoryStripProps {
  requests: RequestItem[];
  onSelectGroup: (group: CategoryGroup) => void;
  id?: string;
}

interface GroupVisualMeta {
  shortLabel: string;
  iconSrc: string;
}

const GROUP_VISUAL_META: Record<CategoryGroupSlug, GroupVisualMeta> = {
  home: {
    shortLabel: "Home",
    iconSrc: "/hub/icons/home.png",
  },
  cars: {
    shortLabel: "Cars",
    iconSrc: "/hub/icons/cars.png",
  },
  moving: {
    shortLabel: "Moving",
    iconSrc: "/hub/icons/moving.png",
  },
  tech: {
    shortLabel: "Tech",
    iconSrc: "/hub/icons/tech.png",
  },
  events: {
    shortLabel: "Events",
    iconSrc: "/hub/icons/events.png",
  },
  wellness: {
    shortLabel: "Pets",
    iconSrc: "/hub/icons/pets.png",
  },
};

export function CategoryStrip({
  requests,
  onSelectGroup,
  id,
}: CategoryStripProps): React.JSX.Element {
  const countsByGroup = useMemo(() => {
    const counts = new Map<string, number>();
    for (const group of CATEGORY_GROUPS) {
      counts.set(group.name, 0);
    }
    for (const req of requests) {
      const groupName = counts.has(req.categoryGroup)
        ? req.categoryGroup
        : getGroupForCategory(req.category);
      if (groupName && counts.has(groupName)) {
        counts.set(groupName, (counts.get(groupName) ?? 0) + 1);
      }
    }
    return counts;
  }, [requests]);

  return (
    <section id={id} aria-label="Service categories">
      <div className="grid grid-cols-3 gap-x-3 gap-y-3 lg:flex lg:items-center lg:justify-between lg:gap-3">
        {CATEGORY_GROUPS.map((group) => {
          const meta = GROUP_VISUAL_META[group.slug];
          const count = countsByGroup.get(group.name) ?? 0;

          return (
            <button
              key={group.slug}
              type="button"
              onClick={() => onSelectGroup(group.name)}
              aria-label={`${group.name}, ${count} open ${
                count === 1 ? "request" : "requests"
              }`}
              className="group flex min-w-0 flex-col items-center rounded-2xl text-center transition-all duration-150 active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EC4E14] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] lg:flex-1 lg:flex-row lg:items-center lg:gap-3 lg:px-3 lg:py-2.5 lg:text-left lg:hover:bg-[#F7F8FA]"
            >
              <span className="relative h-[62px] w-[62px] shrink-0 overflow-hidden rounded-[18px] shadow-[0_2px_10px_rgba(20,28,43,0.06)] transition-shadow duration-150 group-hover:shadow-[0_6px_16px_rgba(20,28,43,0.1)] min-[390px]:h-[66px] min-[390px]:w-[66px] lg:h-[52px] lg:w-[52px] lg:rounded-[14px]">
                <Image
                  src={meta.iconSrc}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 52px, (min-width: 390px) 66px, 62px"
                  className="object-cover"
                />
              </span>
              <span className="mt-1.5 flex min-w-0 flex-col lg:mt-0">
                <span className="truncate text-[13px] font-bold leading-tight tracking-[-0.015em] text-[#141C2B]">
                  {meta.shortLabel}
                </span>
                <span className="mt-0.5 truncate text-[11px] font-medium text-[#64748B] tabular-nums">
                  {count} open
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
