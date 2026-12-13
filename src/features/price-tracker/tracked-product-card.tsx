"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { TrackedProductItem } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";
import { ROUTES } from "@/constants/routes";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MiniPriceSparkline } from "@/components/charts/mini-price-sparkline";
import { ProductImage } from "@/components/ui/product-image";
import { cn } from "@/lib/utils";

interface TrackedProductCardProps {
  item: TrackedProductItem;
  isSaving?: boolean;
  onUpdateTarget: (id: string, newTarget: number) => void;
  onRemove?: (id: string) => void;
}

export function TrackedProductCard({
  item,
  isSaving = false,
  onUpdateTarget,
  onRemove,
}: TrackedProductCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [targetInput, setTargetInput] = useState(String(item.targetPrice));

  const isTargetReached = item.currentPrice <= item.targetPrice;

  const handleSaveTarget = () => {
    const parsed = Number(targetInput);
    if (Number.isNaN(parsed) || parsed <= 0) {
      return;
    }
    onUpdateTarget(item.id, parsed);
    setIsEditing(false);
  };

  return (
    <article className="group relative flex flex-col gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-4 md:gap-4 md:p-6">
      <div className="flex items-center gap-3 md:gap-4">
        <Link
          href={ROUTES.PRODUCT_DETAILS(item.slug)}
          className="flex min-w-0 flex-1 items-center gap-3 md:gap-4"
        >
          <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-[8px] bg-[#F8FAFC] p-1.5">
            <ProductImage
              src={item.image}
              alt={item.title}
              fill
              className="object-contain p-1.5"
              sizes="64px"
            />
          </div>

          <div className="min-w-0 flex-1">
            {isTargetReached ? (
              <span className="inline-flex whitespace-nowrap rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D] md:px-2.5">
                Target Reached
              </span>
            ) : (
              <span className="inline-flex whitespace-nowrap rounded-full bg-[#F4F1FF] px-2 py-0.5 text-[11px] leading-[14px] font-semibold text-[#3B1FA8] md:px-2.5">
                Tracking Active
              </span>
            )}

            <h2 className="mt-1 line-clamp-1 text-[16px] leading-[22px] font-semibold text-[#172033]">
              {item.title}
            </h2>
          </div>
        </Link>

        {onRemove && (
          <button
            type="button"
            onClick={() => onRemove(item.id)}
            aria-label={`Stop tracking ${item.title}`}
            className="absolute top-3 right-3 p-1 text-[#64748B] opacity-0 transition hover:text-rose-600 focus-visible:opacity-100 group-hover:opacity-100 md:top-4 md:right-4"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 md:gap-3">
        <div className="rounded-[8px] bg-[#F8FAFC] p-2.5 md:p-3">
          <span className="block text-[11px] leading-[14px] font-semibold text-[#475569]">
            Current
          </span>
          <span className="text-[14px] leading-[20px] font-semibold text-[#006027] md:text-[16px] md:leading-[22px]">
            {formatBDTPrice(item.currentPrice)}
          </span>
        </div>

        <div className="rounded-[8px] bg-[#F8FAFC] p-2.5 md:p-3">
          <span className="block text-[11px] leading-[14px] font-semibold text-[#475569]">
            Lowest
          </span>
          <span className="text-[14px] leading-[20px] font-semibold text-[#172033] md:text-[16px] md:leading-[22px]">
            {formatBDTPrice(item.lowestPrice)}
          </span>
        </div>

        <div className="rounded-[8px] bg-[#F8FAFC] p-2.5 md:p-3">
          <span className="block text-[11px] leading-[14px] font-semibold text-[#475569]">
            Highest
          </span>
          <span className="text-[14px] leading-[20px] font-semibold text-[#172033] md:text-[16px] md:leading-[22px]">
            {formatBDTPrice(item.highestPrice)}
          </span>
        </div>
      </div>

      {item.priceHistory && item.priceHistory.length > 1 && (
        <MiniPriceSparkline data={item.priceHistory} />
      )}

      <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-2 md:pt-3">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={1}
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              className="h-9 flex-1 rounded-[8px] border-[#E2E8F0] text-xs font-semibold"
              placeholder="Enter target price"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setTargetInput(String(item.targetPrice));
                setIsEditing(false);
              }}
              className="h-9 rounded-[8px] border-[#E2E8F0] px-3 text-xs font-semibold"
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={isSaving}
              onClick={handleSaveTarget}
              className="h-9 rounded-[8px] bg-[#532CD8] px-3.5 text-xs font-semibold text-white hover:bg-[#6C4CF1]"
            >
              Save
            </Button>
          </div>
        ) : (
          <>
            <p className="text-[12px] leading-[16px] font-normal text-[#475569] tabular-nums md:text-[14px] md:leading-[20px]">
              <span className="md:hidden">Target: </span>
              <span className="hidden md:inline">Target Price: </span>
              {formatBDTPrice(item.targetPrice)}
            </p>

            <button
              type="button"
              onClick={() => {
                setTargetInput(String(item.targetPrice));
                setIsEditing(true);
              }}
              className={cn(
                "rounded-[8px] px-3.5 py-1.5 text-[11px] leading-[14px] font-semibold md:px-4 md:py-2 md:text-[12px] md:leading-[16px] md:font-medium",
                isTargetReached
                  ? "border border-[#E2E8F0] bg-white text-[#172033] hover:bg-slate-50 md:border-transparent md:bg-[#532CD8] md:text-white md:hover:bg-[#6C4CF1]"
                  : "bg-[#532CD8] text-white transition hover:bg-[#6C4CF1]"
              )}
            >
              {isTargetReached ? (
                <>
                  <span className="md:hidden">Edit Target</span>
                  <span className="hidden md:inline">Set Target Price</span>
                </>
              ) : (
                "Set Target Price"
              )}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
