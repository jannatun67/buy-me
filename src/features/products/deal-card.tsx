"use client";

import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { DealItem } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";
import { ROUTES } from "@/constants/routes";

interface DealCardProps {
  deal: DealItem;
}

export function DealCard({ deal }: DealCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Top Info Row */}
      <div className="flex items-start gap-3">
        {/* Product Thumbnail */}
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-[#F8FAFC] p-2">
          <Image
            src={deal.image}
            alt={deal.title}
            fill
            className="object-contain p-1.5"
            sizes="80px"
          />
        </div>

        {/* Badge, Store, Title & Prices */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
              {deal.badgeText}
            </span>
            <span className="shrink-0 text-[11px] font-medium text-slate-500">
              {deal.storeName}
            </span>
          </div>

          <h2 className="mt-1.5 line-clamp-1 text-sm font-bold text-slate-900">
            {deal.title}
          </h2>

          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-base font-extrabold text-[#15803D]">
              {formatBDTPrice(deal.currentPrice)}
            </span>
            <span className="text-xs font-medium text-slate-400 line-through">
              {formatBDTPrice(deal.originalPrice)}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="mt-3.5 flex items-center gap-2.5">
        <Link
          href={ROUTES.PRODUCT_DETAILS(deal.slug)}
          className="flex h-9 flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
        >
          Compare {deal.storeCount} stores
        </Link>

        <a
          href={deal.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#5B21B6] px-4 text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
        >
          <span>Visit Store</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
