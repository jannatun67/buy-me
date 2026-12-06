"use client";

import Image from "next/image";
import Link from "next/link";
import { TrendingDown, Trash2 } from "lucide-react";
import { SavedProductItem } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";
import { ROUTES } from "@/constants/routes";

interface SavedProductCardProps {
  item: SavedProductItem;
  onRemove: (id: string) => void;
}

export function SavedProductCard({ item, onRemove }: SavedProductCardProps) {
  const hasPriceDrop = item.priceDropAmount > 0;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Top Info Row */}
      <div className="flex items-start gap-3">
        {/* Product Image */}
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-[#F8FAFC] p-2">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-contain p-1.5"
            sizes="80px"
          />
        </div>

        {/* Badge, Delete Action, Title, Price & Store Summary */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            {hasPriceDrop ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
                <TrendingDown className="h-3 w-3" />
                <span>-{formatBDTPrice(item.priceDropAmount)}</span>
              </span>
            ) : (
              <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                No change
              </span>
            )}

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label={`Remove ${item.title}`}
              className="p-1 text-slate-400 transition hover:text-rose-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>

          <h2 className="mt-1 line-clamp-1 text-sm font-bold text-slate-900">
            {item.title}
          </h2>

          <p className="mt-0.5 text-base font-extrabold text-[#15803D]">
            {formatBDTPrice(item.currentPrice)}
          </p>

          <p className="mt-0.5 text-[11px] font-medium text-slate-500">
            Cheapest at {item.cheapestStore} • {item.offerCount} offers
          </p>
        </div>
      </div>

      {/* Primary CTA Button */}
      <Link
        href={ROUTES.PRODUCT_DETAILS(item.slug)}
        className="mt-3.5 flex h-9 w-full items-center justify-center rounded-lg bg-[#5B21B6] text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
      >
        View Comparison
      </Link>
    </div>
  );
}
