"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { fetchBestDeals } from "@/services/product.api";
import { formatBDTPrice } from "@/lib/format-price";
import { ROUTES } from "@/constants/routes";
import { ProductImage } from "@/components/ui/product-image";

export default function BestDealSection() {
  const { data: deals = [], isLoading, isError } = useQuery({
    queryKey: ["home-best-deal"],
    queryFn: () => fetchBestDeals("biggest_drops"),
  });

  if (isLoading) {
    return (
      <div className="h-24 animate-pulse rounded-2xl border border-gray-200 bg-slate-200/70" />
    );
  }

  if (isError) {
    return null;
  }

  const topDeal = deals[0];
  if (!topDeal) {
    return null;
  }

  const savings = Math.max(0, topDeal.originalPrice - topDeal.currentPrice);

  return (
    <Link
      href={ROUTES.PRODUCT_DETAILS(topDeal.slug)}
      className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-3 transition hover:shadow-md sm:gap-5 sm:p-5"
    >
      <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-50 sm:h-20 sm:w-24">
        <ProductImage
          src={topDeal.image}
          alt={topDeal.title}
          width={100}
          height={80}
          className="h-full w-full object-contain p-2"
        />
      </div>

      <div className="min-w-0 flex-1">
        <span className="inline-block rounded-full bg-[#E5F9ED] px-2 py-1 text-[10px] font-semibold text-[#167344]">
          {savings > 0 ? `Save ${formatBDTPrice(savings)}` : topDeal.badgeText}
        </span>

        <h3 className="mt-1 truncate text-sm font-semibold text-[#172033]">
          {topDeal.title}
        </h3>

        <p className="text-lg font-bold text-[#087443]">
          {formatBDTPrice(topDeal.currentPrice)}
        </p>
      </div>

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#5935D5]">
        <ChevronRight size={22} />
      </div>
    </Link>
  );
}
