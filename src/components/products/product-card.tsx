"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { Product } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";
import { useWishlistStore } from "@/stores/wishlist.store";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { toggleWishlist, isSaved } = useWishlistStore();
  const saved = isSaved(product.id);

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Image Box with Store Badge */}
      <div>
        <div className="relative mb-3 flex aspect-square w-full items-center justify-center rounded-xl bg-[#F8FAFC] p-3">
          <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
            {product.storeName}
          </span>

          <div className="relative h-28 w-28">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 45vw, 200px"
            />
          </div>
        </div>

        {/* Product Info */}
        <p className="text-[11px] font-medium text-slate-500">{product.brand}</p>
        <h3 className="mt-0.5 line-clamp-1 text-sm font-bold text-slate-900">
          {product.title}
        </h3>
        <p className="mt-1 text-base font-extrabold text-[#059669]">
          {formatBDTPrice(product.price)}
        </p>
        <p className="mt-0.5 text-[11px] text-slate-500">
          {product.storeCount} stores
        </p>
      </div>

      {/* Bottom Actions: Compare & Wishlist */}
      <div className="mt-3 flex items-center gap-2">
        <Link
          href={ROUTES.PRODUCT_DETAILS(product.slug)}
          className="flex h-9 flex-1 items-center justify-center rounded-lg bg-[#5B21B6] text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
        >
          Compare
        </Link>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label="Save to wishlist"
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition",
            saved
              ? "border-rose-200 bg-rose-50 text-rose-600"
              : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
          )}
        >
          <Heart className={cn("h-4 w-4", saved && "fill-current")} />
        </button>
      </div>
    </div>
  );
}
