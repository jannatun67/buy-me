"use client";

import Link from "next/link";
import {
  Smartphone,
  Laptop,
  Monitor,
  Tablet,
  Watch,
  Headphones,
  Camera,
  Tv,
  Refrigerator,
  Gamepad2,
  Shirt,
  Cpu,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchAllCategories } from "@/services/product.api";
import { ROUTES } from "@/constants/routes";
import type { CategoryIconKey } from "@/types/product.types";

const CATEGORY_ICONS: Record<CategoryIconKey, React.ElementType> = {
  smartphone: Smartphone,
  laptop: Laptop,
  monitor: Monitor,
  tablet: Tablet,
  watch: Watch,
  headphones: Headphones,
  camera: Camera,
  tv: Tv,
  refrigerator: Refrigerator,
  gamepad: Gamepad2,
  shirt: Shirt,
  cpu: Cpu,
};

export default function CategoriesSection() {
  const {
    data: categories = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["all-categories"],
    queryFn: fetchAllCategories,
  });

  const visibleCategories = categories.slice(0, 4);

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#172033]">Categories</h2>

        <Link
          href={ROUTES.CATEGORIES}
          className="text-sm font-medium text-[#5935D5]"
        >
          See all
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-24 animate-pulse rounded-xl border border-gray-200 bg-slate-200/70"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-center text-xs font-medium text-rose-700">
          Unable to load categories from backend API.
        </div>
      ) : visibleCategories.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-200 bg-white p-4 text-center text-xs text-gray-500">
          No categories available yet.
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2 sm:gap-4">
          {visibleCategories.map((category) => {
            const Icon = CATEGORY_ICONS[category.iconKey] ?? Cpu;

            return (
              <Link
                href={ROUTES.CATEGORY_DETAILS(category.slug)}
                key={category.id}
                className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-1 py-3 transition hover:border-[#5935D5]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#5935D5]">
                  <Icon size={19} />
                </div>

                <span className="truncate px-1 text-xs font-semibold text-[#172033] sm:text-sm">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
