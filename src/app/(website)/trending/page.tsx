"use client";

import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useAppBack } from "@/hooks/use-app-back";
import { ROUTES } from "@/constants/routes";
import { fetchProductsList } from "@/services/product.api";
import { ProductCard } from "@/components/products/product-card";

export default function TrendingPage() {
  const goBack = useAppBack(ROUTES.HOME);

  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["all-trending-products"],
    queryFn: () => fetchProductsList({ sort: "savings", limit: 24 }),
  });

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={goBack}
            className="h-9 w-9 shrink-0 rounded-lg border-slate-200 text-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-base font-extrabold text-slate-900">
            Trending Products
          </h1>
        </div>

        <Link
          href={ROUTES.SEARCH}
          aria-label="Search"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
        >
          <Search className="h-4 w-4" />
        </Link>
      </header>

      <section className="px-4 pt-3.5 pb-24">
        {isLoading ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Loading trending products...
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center text-xs font-medium text-rose-700">
            Unable to load trending products.
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center text-xs text-slate-500">
            No trending products found.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
