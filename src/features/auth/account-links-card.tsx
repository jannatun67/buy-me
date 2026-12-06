"use client";

import Link from "next/link";
import { TrendingDown, Heart, History, ChevronRight } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const ACCOUNT_MENU_ITEMS = [
  {
    label: "Price Tracker & Alerts",
    href: ROUTES.PRICE_TRACKER,
    icon: TrendingDown,
  },
  {
    label: "Saved Wishlist",
    href: ROUTES.WISHLIST,
    icon: Heart,
  },
  {
    label: "Search History",
    href: ROUTES.HISTORY,
    icon: History,
  },
];

export function AccountLinksCard() {
  return (
    <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {ACCOUNT_MENU_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center justify-between px-4 py-3.5 transition hover:bg-slate-50/80"
          >
            <div className="flex items-center gap-3">
              <Icon className="h-4 w-4 text-[#6D28D9]" />
              <span className="text-xs font-semibold text-slate-800">
                {item.label}
              </span>
            </div>

            <ChevronRight className="h-4 w-4 text-slate-400" />
          </Link>
        );
      })}
    </div>
  );
}
