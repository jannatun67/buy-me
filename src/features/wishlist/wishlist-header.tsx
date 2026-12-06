"use client";

import Link from "next/link";
import { ROUTES } from "@/constants/routes";

interface WishlistHeaderProps {
  totalCount: number;
}

export function WishlistHeader({ totalCount }: WishlistHeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3.5">
      <h1 className="text-lg font-extrabold text-slate-900">
        Saved Products ({totalCount})
      </h1>

      <Link
        href={ROUTES.PRICE_TRACKER}
        className="text-xs font-bold text-[#6D28D9] transition hover:underline"
      >
        Price Tracker
      </Link>
    </header>
  );
}
