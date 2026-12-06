"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TrackedProductItem } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";
import { ROUTES } from "@/constants/routes";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MiniPriceSparkline } from "@/components/charts/mini-price-sparkline";

interface TrackedProductCardProps {
  item: TrackedProductItem;
  onUpdateTarget: (id: string, newTarget: number) => void;
}

export function TrackedProductCard({
  item,
  onUpdateTarget,
}: TrackedProductCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [targetInput, setTargetInput] = useState(String(item.targetPrice));

  const isTargetReached = item.currentPrice <= item.targetPrice;

  const handleSaveTarget = () => {
    const parsed = Number(targetInput);
    if (!Number.isNaN(parsed) && parsed > 0) {
      onUpdateTarget(item.id, parsed);
    }
    setIsEditing(false);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Top Row: Thumbnail + Status Badge + Product Title */}
      <Link
        href={ROUTES.PRODUCT_DETAILS(item.slug)}
        className="flex items-center gap-3"
      >
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-[#F8FAFC] p-1.5">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-contain p-1"
            sizes="56px"
          />
        </div>

        <div className="min-w-0 flex-1">
          {isTargetReached ? (
            <span className="inline-block rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
              Target Reached
            </span>
          ) : (
            <span className="inline-block rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#6D28D9]">
              Tracking Active
            </span>
          )}

          <h2 className="mt-1 line-clamp-1 text-sm font-extrabold text-slate-900">
            {item.title}
          </h2>
        </div>
      </Link>

      {/* 3-Column Price Metrics */}
      <div className="mt-3.5 grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-[#F8FAFC] px-2.5 py-2">
          <p className="text-[11px] font-medium text-slate-500">Current</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#15803D]">
            {formatBDTPrice(item.currentPrice)}
          </p>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] px-2.5 py-2">
          <p className="text-[11px] font-medium text-slate-500">Lowest</p>
          <p className="mt-0.5 text-sm font-extrabold text-slate-900">
            {formatBDTPrice(item.lowestPrice)}
          </p>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] px-2.5 py-2">
          <p className="text-[11px] font-medium text-slate-500">Highest</p>
          <p className="mt-0.5 text-sm font-extrabold text-slate-900">
            {formatBDTPrice(item.highestPrice)}
          </p>
        </div>
      </div>

      {/* Optional Mini Price Sparkline Chart */}
      {item.priceHistory && item.priceHistory.length > 1 && (
        <MiniPriceSparkline data={item.priceHistory} />
      )}

      {/* Divider & Target Price Action Row */}
      <div className="mt-3.5 border-t border-slate-100 pt-3">
        {isEditing ? (
          <div className="flex items-center gap-2">
            <Input
              type="number"
              value={targetInput}
              onChange={(e) => setTargetInput(e.target.value)}
              className="h-9 flex-1 rounded-lg border-slate-200 text-xs font-semibold"
              placeholder="Enter target price"
            />
            <Button
              type="button"
              onClick={handleSaveTarget}
              className="h-9 rounded-lg bg-[#5B21B6] px-3.5 text-xs font-semibold text-white hover:bg-[#4C1D95]"
            >
              Save
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-slate-600">
              Target:{" "}
              <span className="font-bold text-slate-800">
                {formatBDTPrice(item.targetPrice)}
              </span>
            </p>

            {isTargetReached ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="h-8 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
              >
                Edit Target
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="h-8 rounded-lg bg-[#5B21B6] px-3.5 text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
              >
                Set Target Price
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
