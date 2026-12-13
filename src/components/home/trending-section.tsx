"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { fetchProductsList } from "@/services/product.api";
import { ProductCard } from "@/components/products/product-card";

export default function TrendingSection() {
  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["trending-products"],
    queryFn: () => fetchProductsList({ sort: "savings", limit: 4 }),
  });

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#172033]">Trending Now</h2>

        <Link href="/trending" className="text-sm font-medium text-[#5935D5]">
          View all
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              key={idx}
              className="h-64 animate-pulse rounded-2xl border border-slate-200 bg-slate-200/70"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 text-center text-xs font-medium text-rose-700">
          Unable to load trending products from backend API.
        </div>
      ) : products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
          No trending products found. Seed the backend database to browse items.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
