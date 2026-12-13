"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BOTTOM_NAV_ITEMS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

export function BottomNav({ isStatic = false }: { isStatic?: boolean }) {
  const pathname = usePathname();

  if (pathname?.startsWith("/product/")) {
    return null;
  }

  return (
    <nav
      aria-label="Bottom Navigation"
      className={cn(
        "right-0 bottom-0 left-0 z-40 mx-auto grid max-w-md grid-cols-5 border-t border-[#E2E8F0] bg-white px-2 py-2",
        isStatic ? "w-full" : "fixed"
      )}
    >
      {BOTTOM_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          pathname === item.href ||
          (item.href === ROUTES.WISHLIST &&
            pathname === ROUTES.PRICE_TRACKER) ||
          (item.href === ROUTES.SEARCH &&
            pathname?.startsWith(ROUTES.CATEGORIES));

        if (item.isCenter) {
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-0.5",
                isActive ? "text-[#532CD8]" : "text-[#475569]"
              )}
            >
              <span className="-mt-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#532CD8] text-white shadow-sm transition-colors duration-150 hover:bg-[#6C4CF1]">
                <Icon className="h-4 w-4" />
              </span>
              <span className="text-[11px] leading-[14px] font-semibold tracking-[0.2px]">
                {item.label}
              </span>
            </Link>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-0.5",
              isActive ? "text-[#532CD8]" : "text-[#475569]"
            )}
          >
            <Icon className="h-5 w-5" />
            <span className="text-[11px] leading-[14px] font-semibold tracking-[0.2px]">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
