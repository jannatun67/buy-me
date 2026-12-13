"use client";

import Link from "next/link";
import { TrendingDown, Trash2 } from "lucide-react";
import { SavedProductItem } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";
import { ROUTES } from "@/constants/routes";
import { ProductImage } from "@/components/ui/product-image";

interface SavedProductCardProps {
  item: SavedProductItem;
  onRemove: (id: string) => void;
}

export function SavedProductCard({ item, onRemove }: SavedProductCardProps) {
  const hasPriceDrop = item.priceDropAmount > 0;

  return (
    <article className="flex h-full flex-col justify-between gap-4 rounded-[16px] border border-[#E2E8F0] bg-white p-5">
      <div>
        <div className="mb-3 flex items-center justify-between">
          {hasPriceDrop ? (
            <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-[#14532D]">
              <TrendingDown className="h-3 w-3" />
              <span>-{formatBDTPrice(item.priceDropAmount)} this week</span>
            </span>
          ) : (
            <span className="inline-flex whitespace-nowrap rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-[#475569]">
              No change
            </span>
          )}
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={`Remove ${item.title}`}
            className="text-[#64748B] hover:text-[#BA1A1A]"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-3 rounded-[12px] bg-[#F8FAFC] p-4">
          <ProductImage
            src={item.image}
            alt={item.title}
            width={320}
            height={160}
            className="h-40 w-full object-contain"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        <h2 className="text-[16px] leading-[22px] font-semibold text-[#172033]">
          {item.title}
        </h2>
        <p className="mt-1 text-[18px] leading-6 font-semibold text-[#006027] tabular-nums">
          {formatBDTPrice(item.currentPrice)}
        </p>
        <p className="text-[12px] leading-4 text-[#475569]">
          Cheapest at {item.cheapestStore} • {item.offerCount} offers
        </p>
      </div>

      <Link
        href={ROUTES.PRODUCT_DETAILS(item.slug)}
        className="inline-flex w-full items-center justify-center rounded-[8px] bg-[#532CD8] py-2.5 text-[12px] leading-4 font-medium text-white hover:bg-[#6C4CF1]"
      >
        View Comparison
      </Link>
    </article>
  );
}
