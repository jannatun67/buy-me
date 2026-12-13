"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { formatBDTPrice } from "@/lib/format-price";
import { ImageScanResult } from "@/types/search.types";
import { ProductImage } from "@/components/ui/product-image";

interface MatchingProductsListProps {
  products: ImageScanResult["matchingProducts"];
}

export function MatchingProductsList({ products }: MatchingProductsListProps) {
  if (!products.length) return null;

  return (
    <div>
      <h3 className="mb-2.5 text-xs font-bold text-slate-900">
        Matching Products
      </h3>

      <div className="space-y-2.5">
        {products.map((item) => (
          <Link
            key={item.id}
            href={ROUTES.PRODUCT_DETAILS(item.slug)}
            className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white p-3 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition hover:border-slate-300"
          >
            <div className="flex items-center gap-3">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-[#F8FAFC] p-1.5">
                <ProductImage
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-contain p-1"
                />
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-900">
                  {item.title}
                </h4>
                <p className="mt-0.5 text-xs font-bold text-[#059669]">
                  {formatBDTPrice(item.price)}{" "}
                  <span className="font-medium text-slate-500">
                    • {item.storeCount} stores
                  </span>
                </p>
              </div>
            </div>

            <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
          </Link>
        ))}
      </div>
    </div>
  );
}
