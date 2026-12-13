"use client";

import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useAppBack } from "@/hooks/use-app-back";
import { ROUTES } from "@/constants/routes";
import { fetchCategoryBySlug, fetchProductsList } from "@/services/product.api";
import { ProductCard } from "@/components/products/product-card";

interface CategoryDetailsViewProps {
  slug: string;
}

export function CategoryDetailsView({ slug }: CategoryDetailsViewProps) {
  const goBack = useAppBack(ROUTES.CATEGORIES);

  const { data: category } = useQuery({
    queryKey: ["category", slug],
    queryFn: () => fetchCategoryBySlug(slug),
  });

  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["category-products", slug],
    queryFn: () =>
      fetchProductsList({ categorySlug: slug, sort: "lowest_price", limit: 40 }),
  });

  const displayName =
    category?.name ??
    slug
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");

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
          <div>
            <h1 className="text-base font-extrabold text-slate-900">
              {displayName}
            </h1>
            <p className="text-[11px] font-medium text-slate-500">
              {products.length} products tracked
            </p>
          </div>
        </div>

        <Link
          href={ROUTES.SEARCH}
          aria-label="Search products"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
        >
          <Search className="h-4 w-4" />
        </Link>
      </header>

      <section className="px-4 pt-3.5 pb-24">
        {isLoading ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Loading {displayName}...
          </div>
        ) : isError ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center text-xs font-medium text-rose-700">
            Unable to load products for this category.
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No products in {displayName} yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Browse all categories or search across stores.
            </p>
            <Link
              href={ROUTES.SEARCH}
              className="mt-3 inline-flex rounded-lg bg-[#5B21B6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4C1D95]"
            >
              Browse All Products
            </Link>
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
