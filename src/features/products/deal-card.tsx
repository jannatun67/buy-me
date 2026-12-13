"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { DealItem } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";
import { ROUTES } from "@/constants/routes";
import { ProductImage } from "@/components/ui/product-image";

interface DealCardProps {
  deal: DealItem;
}

export function DealCard({ deal }: DealCardProps) {
  const hasOriginalPrice = deal.originalPrice > deal.currentPrice;

  return (
    <article className="h-full rounded-lg bg-light-surface border border-light-outline-variant p-5 flex flex-col justify-between gap-4 md:rounded-2xl md:border-[#E2E8F0] md:bg-white md:p-5 md:gap-4">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="deal-badge whitespace-nowrap px-2.5 py-0.5 rounded-full bg-cheapest-surface text-on-cheapest-surface font-label text-label-sm">
            {deal.badgeText}
          </span>
          <span className="deal-store font-label text-label-sm text-light-on-surface-variant">
            {deal.storeName}
          </span>
        </div>
        <div className="relative rounded-md bg-light-surface-container-low p-4 mb-3 h-40 w-full md:h-auto md:rounded-xl md:bg-slate-50">
          <ProductImage
            src={deal.image}
            alt={deal.title}
            fill
            className="object-contain md:hidden"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <ProductImage
            src={deal.image}
            alt={deal.title}
            width={320}
            height={160}
            className="hidden h-40 w-full object-contain md:block"
            sizes="(max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <h2 className="font-title text-title-md text-light-on-surface md:text-[16px] md:leading-[22px] md:font-semibold md:text-[#172033]">
          {deal.title}
        </h2>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="deal-current-price font-headline text-headline-md text-light-tertiary tabular-nums md:text-2xl md:leading-8 md:font-semibold">
            {formatBDTPrice(deal.currentPrice)}
          </span>
          {hasOriginalPrice && (
            <span className="font-body text-body-md text-light-outline line-through tabular-nums md:text-sm md:leading-5 md:text-slate-500">
              {formatBDTPrice(deal.originalPrice)}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 pt-3 border-t border-light-outline-variant md:border-[#E2E8F0]">
        <Link
          href={ROUTES.PRODUCT_DETAILS(deal.slug)}
          className="flex-1 inline-flex items-center justify-center py-2 rounded-DEFAULT border border-light-outline-variant font-label text-label-md text-light-on-surface md:rounded-none md:border-[#E2E8F0] md:text-[12px] md:leading-4 md:font-medium md:text-[#172033]"
        >
          Compare {deal.storeCount} stores
        </Link>
        <a
          href={deal.storeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-md whitespace-nowrap md:rounded-none md:bg-[#532CD8] md:px-4 md:py-2 md:text-[12px] md:leading-4 md:font-medium md:text-white"
        >
          <span>Visit Store</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
