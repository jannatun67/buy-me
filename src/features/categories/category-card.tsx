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
import { CategoryIconKey, CategoryItem } from "@/types/product.types";
import { ROUTES } from "@/constants/routes";

interface CategoryCardProps {
  category: CategoryItem;
}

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

export function CategoryCard({ category }: CategoryCardProps) {
  const Icon = CATEGORY_ICONS[category.iconKey];

  return (
    <Link
      href={ROUTES.CATEGORY_DETAILS(category.slug)}
      className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition hover:border-[#C4B5FD] hover:bg-slate-50/40"
    >
      {/* Left Rounded Icon Container */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#6D28D9]">
        <Icon className="h-5 w-5" />
      </div>

      {/* Category Title & Item Count */}
      <div className="min-w-0 flex-1">
        <h2 className="truncate text-xs font-extrabold text-slate-900">
          {category.name}
        </h2>
        <p className="mt-0.5 text-[11px] font-medium text-slate-500">
          {category.itemCount.toLocaleString("en-US")} items
        </p>
      </div>
    </Link>
  );
}
