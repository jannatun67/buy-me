"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAppBack } from "@/hooks/use-app-back";

interface PriceTrackerHeaderProps {
  alertCount?: number;
}

export function PriceTrackerHeader({
  alertCount = 3,
}: PriceTrackerHeaderProps) {
  const goBack = useAppBack(ROUTES.WISHLIST);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={goBack}
          className="h-9 w-9 shrink-0 rounded-lg border-slate-200 text-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-base font-extrabold text-slate-900">
          Price Tracker
        </h1>
      </div>

      <Link
        href={ROUTES.NOTIFICATIONS}
        className="text-xs font-bold text-[#6D28D9] transition hover:underline"
      >
        Alerts ({alertCount})
      </Link>
    </header>
  );
}
