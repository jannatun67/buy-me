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
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E2E8F0] bg-white px-4">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={goBack}
          className="h-9 w-9 shrink-0 rounded-[8px] border-[#E2E8F0] text-[#172033]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-[16px] leading-[22px] font-semibold text-[#172033]">
          Price Tracker
        </h1>
      </div>

      <Link
        href={ROUTES.NOTIFICATIONS}
        className="text-[12px] leading-[16px] font-medium text-[#532CD8] transition hover:underline"
      >
        Alerts ({alertCount})
      </Link>
    </header>
  );
}
