"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchAllCategories } from "@/services/product.api";
import { useFilterStore } from "@/stores/filter.store";
import type { SortFilterType } from "@/types/search.types";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const SORT_OPTIONS: { label: string; value: SortFilterType }[] = [
  { label: "Lowest Price", value: "lowest_price" },
  { label: "In Stock Only", value: "in_stock" },
  { label: "New Releases", value: "new" },
  { label: "All Products", value: "all" },
];

export function FilterDrawer() {
  const {
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    activeChip,
    setActiveChip,
    categoryFilter,
    setCategoryFilter,
    minPrice,
    maxPrice,
    setPriceRange,
    resetFilters,
  } = useFilterStore();

  const { data: categories = [] } = useQuery({
    queryKey: ["all-categories"],
    queryFn: fetchAllCategories,
  });

  return (
    <Sheet open={isFilterDrawerOpen} onOpenChange={setFilterDrawerOpen}>
      <SheetContent side="bottom" className="mx-auto max-w-md rounded-t-2xl border-[#E2E8F0] bg-white">
        <SheetHeader className="border-b border-[#E2E8F0] pb-3">
          <SheetTitle className="text-[16px] leading-[22px] font-semibold text-[#172033]">
            Filter & Sort
          </SheetTitle>
          <SheetDescription className="text-[12px] leading-[16px] text-[#475569]">
            Narrow down products by availability, category, and BDT budget.
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-4 px-4 py-2">
          <div>
            <p className="mb-2 text-[12px] leading-[16px] font-semibold text-[#172033]">Sort & Availability</p>
            <div className="grid grid-cols-2 gap-2">
              {SORT_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setActiveChip(option.value)}
                  className={cn(
                    "rounded-[8px] border px-3 py-2 text-[12px] leading-[16px] font-medium transition-colors duration-150",
                    activeChip === option.value
                      ? "border-[#532CD8] bg-[#F4F1FF] text-[#532CD8]"
                      : "border-[#E2E8F0] bg-white text-[#172033] hover:bg-[#F8FAFC]"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="filter-category"
              className="mb-1.5 block text-[12px] leading-[16px] font-semibold text-[#172033]"
            >
              Category
            </label>
            <select
              id="filter-category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-10 w-full rounded-[8px] border border-[#E2E8F0] bg-white px-3 text-[12px] font-medium text-[#172033] outline-none focus:border-[#532CD8]"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <p className="mb-1.5 text-[12px] leading-[16px] font-semibold text-[#172033]">
              Price Range (BDT ৳)
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Input
                type="text"
                inputMode="numeric"
                value={minPrice}
                onChange={(e) =>
                  setPriceRange(e.target.value.replace(/[^\d,]/g, ""), maxPrice)
                }
                placeholder="Min price"
                className="h-9 rounded-[8px] border-[#E2E8F0] text-[12px] tabular-nums"
              />
              <Input
                type="text"
                inputMode="numeric"
                value={maxPrice}
                onChange={(e) =>
                  setPriceRange(minPrice, e.target.value.replace(/[^\d,]/g, ""))
                }
                placeholder="Max price"
                className="h-9 rounded-[8px] border-[#E2E8F0] text-[12px] tabular-nums"
              />
            </div>
          </div>
        </div>

        <SheetFooter className="flex-row gap-2.5 border-t border-[#E2E8F0] pt-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              resetFilters();
              setFilterDrawerOpen(false);
            }}
            className="h-10 flex-1 rounded-[8px] border-[#E2E8F0] text-[12px] font-semibold text-[#172033]"
          >
            Reset
          </Button>
          <Button
            type="button"
            onClick={() => setFilterDrawerOpen(false)}
            className="h-10 flex-1 rounded-[8px] bg-[#532CD8] text-[12px] font-semibold text-white hover:bg-[#6C4CF1]"
          >
            Apply Filters
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
