"use client";

import { SlidersHorizontal } from "lucide-react";
import { useFilterStore } from "@/stores/filter.store";
import { SortFilterType } from "@/types/search.types";
import { cn } from "@/lib/utils";

const FILTER_OPTIONS: { label: string; value: SortFilterType }[] = [
  { label: "Lowest Price", value: "lowest_price" },
  { label: "In Stock", value: "in_stock" },
  { label: "New", value: "new" },
];

export function FilterChips() {
  const { activeChip, setActiveChip, setFilterDrawerOpen } = useFilterStore();

  return (
    <div className="no-scrollbar flex items-center gap-2 overflow-x-auto border-b border-slate-100 bg-white px-4 py-2.5">
      <button
        type="button"
        onClick={() => setFilterDrawerOpen(true)}
        className="flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
      >
        <SlidersHorizontal className="h-3.5 w-3.5" />
        <span>Filters</span>
      </button>

      {FILTER_OPTIONS.map((item) => {
        const isActive = activeChip === item.value;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => setActiveChip(item.value)}
            className={cn(
              "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
              isActive
                ? "border-[#DDD6FE] bg-[#F3E8FF] text-[#6D28D9]"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
