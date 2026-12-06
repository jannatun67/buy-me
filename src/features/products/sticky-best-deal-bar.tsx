"use client";

import { ExternalLink } from "lucide-react";
import { StoreOffer } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";

interface StickyBestDealBarProps {
  bestOffer?: StoreOffer;
}

export function StickyBestDealBar({ bestOffer }: StickyBestDealBarProps) {
  if (!bestOffer) return null;

  return (
    <div className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white px-4 py-3">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium text-slate-500">
            Best Total at {bestOffer.storeName}
          </p>
          <p className="text-lg font-extrabold text-[#15803D]">
            {formatBDTPrice(bestOffer.totalPrice)}
          </p>
        </div>

        <a
          href={bestOffer.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 items-center justify-center gap-2 rounded-xl bg-[#5B21B6] px-5 text-sm font-semibold text-white transition hover:bg-[#4C1D95]"
        >
          <span>Visit {bestOffer.storeName}</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
