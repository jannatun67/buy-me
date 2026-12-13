import Link from "next/link";
import { Tags } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: ROUTES.HOME },
  { label: "Categories", href: ROUTES.CATEGORIES },
  { label: "Deals", href: ROUTES.DEALS },
  { label: "Price Tracker", href: ROUTES.PRICE_TRACKER },
  { label: "Wishlist", href: ROUTES.WISHLIST },
];

export function DesktopPriceTrackerHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href={ROUTES.HOME} className="flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#532CD8] text-white">
              <Tags className="h-5 w-5" />
            </span>
            <span className="text-[18px] leading-6 font-semibold tracking-tight text-[#172033]">
              BUY ME
            </span>
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Primary"
          >
            {NAV_ITEMS.map(({ label, href }) => {
              const isActive = href === ROUTES.PRICE_TRACKER;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-[8px] px-3 py-2 text-[14px] leading-5 font-medium transition-colors",
                    isActive
                      ? "bg-[#F4F1FF] text-[#532CD8]"
                      : "text-[#475569] hover:text-[#172033]"
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>

        <Link
          href={ROUTES.NOTIFICATIONS}
          className="shrink-0 rounded-[8px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-[14px] leading-5 font-medium text-[#172033]"
        >
          Alert Settings
        </Link>
      </div>
    </header>
  );
}
