"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BOTTOM_NAV_ITEMS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const pathname = usePathname();

  // Hide global bottom nav on product details page (uses StickyBestDealBar instead)
  if (pathname?.startsWith("/product/")) {
    return null;
  }

  return (
    <nav className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white px-2 pt-1.5 pb-2">
      <div className="mx-auto flex max-w-md items-end justify-around">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            pathname === item.href ||
            (item.href === ROUTES.WISHLIST && pathname === ROUTES.PRICE_TRACKER) ||
            (item.href === ROUTES.SEARCH && pathname?.startsWith(ROUTES.CATEGORIES));

          if (item.isCenter) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex flex-col items-center gap-1"
              >
                <div className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#5B21B6] text-white shadow-md ring-4 ring-white transition hover:bg-[#4C1D95]">
                  <Icon className="h-5 w-5" />
                </div>
      <span
        className={cn(
          "text-[11px]",
          isActive ? "font-semibold text-[#5B21B6]" : "font-medium text-slate-600"
        )}
      >
        {item.label}
      </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-1 py-0.5"
            >
              <Icon
                className={cn(
                  "h-5 w-5 transition",
                  isActive ? "text-[#5B21B6]" : "text-slate-500"
                )}
              />
              <span
                className={cn(
                  "text-[11px] font-medium",
                  isActive ? "font-semibold text-[#5B21B6]" : "text-slate-600"
                )}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
