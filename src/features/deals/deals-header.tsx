"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { DealFilterTab } from "@/types/product.types";
import { cn } from "@/lib/utils";

const DEAL_TABS: { label: string; value: DealFilterTab }[] = [
  { label: "Today's Best", value: "todays_best" },
  { label: "Biggest Drops", value: "biggest_drops" },
  { label: "Cheapest", value: "cheapest" },
  { label: "Trending", value: "trending" },
];

interface DealsHeaderProps {
  activeTab: DealFilterTab;
  onTabChange: (tab: DealFilterTab) => void;
  notificationCount?: number;
}

export function DealsHeader({
  activeTab,
  onTabChange,
  notificationCount = 3,
}: DealsHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white pt-3 pb-3">
      {/* Top Title & Notification Button */}
      <div className="flex items-center justify-between px-4">
        <h1 className="text-lg font-extrabold text-slate-900">Best Deals</h1>

        <Link
          href={ROUTES.NOTIFICATIONS}
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
        >
          <Bell className="h-4 w-4" />
          {notificationCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#5B21B6] px-1 text-[10px] font-bold text-white">
              {notificationCount}
            </span>
          )}
        </Link>
      </div>

      {/* Horizontal Scrollable Filter Pills */}
      <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto px-4">
        {DEAL_TABS.map((tab) => {
          const isActive = activeTab === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => onTabChange(tab.value)}
              className={cn(
                "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
                isActive
                  ? "border-[#5B21B6] bg-[#5B21B6] text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </header>
  );
}
