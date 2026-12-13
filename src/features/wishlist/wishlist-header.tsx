"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/routes";

interface WishlistHeaderProps {
  totalCount: number;
}

export function WishlistHeader({ totalCount }: WishlistHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#E2E8F0] bg-white px-4">
      <h1 className="text-[18px] leading-[24px] font-semibold text-[#172033]">
        Saved Products ({totalCount})
      </h1>

      <Link
        href={ROUTES.PRICE_TRACKER}
        className="text-[12px] leading-[16px] font-medium text-[#532CD8]"
      >
        Price Tracker
      </Link>
    </header>
  );
}
