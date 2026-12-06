"use client";

import Image from "next/image";
import { ProductDetails } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";

interface ProductHeroCardProps {
  product: ProductDetails;
}

export function ProductHeroCard({ product }: ProductHeroCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Product Image Box */}
      <div className="flex h-48 w-full items-center justify-center rounded-xl bg-[#F8FAFC] p-4">
        <div className="relative h-36 w-36">
          <Image
            src={product.image}
            alt={product.fullTitle}
            fill
            priority
            className="object-contain"
          />
        </div>
      </div>

      {/* Brand, Model & Full Title */}
      <div className="mt-3.5">
        <p className="text-xs font-semibold text-[#6D28D9]">
          {product.brand} • {product.model}
        </p>
        <h2 className="mt-1 text-lg font-extrabold text-slate-900">
          {product.fullTitle}
        </h2>
      </div>

      {/* 3-Column Price Comparison Summary */}
      <div className="mt-3.5 grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-[#DCFCE7]/70 px-2.5 py-2">
          <p className="text-[11px] font-medium text-[#15803D]">Lowest</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#15803D]">
            {formatBDTPrice(product.lowestPrice)}
          </p>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] px-2.5 py-2">
          <p className="text-[11px] font-medium text-slate-500">Highest</p>
          <p className="mt-0.5 text-sm font-extrabold text-slate-800">
            {formatBDTPrice(product.highestPrice)}
          </p>
        </div>

        <div className="rounded-xl bg-[#F3E8FF]/80 px-2.5 py-2">
          <p className="text-[11px] font-medium text-[#6D28D9]">You Save</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#6D28D9]">
            {formatBDTPrice(product.savings)}
          </p>
        </div>
      </div>
    </div>
  );
}
