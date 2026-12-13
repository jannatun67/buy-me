"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";
import { fetchSearchResults } from "@/services/search.api";
import { ProductCard } from "@/components/products/product-card";

export function SearchResultsView() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q");
  const {
    searchQuery,
    setSearchQuery,
    activeChip,
    categoryFilter,
    minPrice,
    maxPrice,
    resetFilters,
  } = useFilterStore();
  const addHistoryQuery = useSearchHistoryStore((state) => state.addQuery);

  useEffect(() => {
    if (urlQuery !== null && urlQuery !== searchQuery) {
      setSearchQuery(urlQuery);
      if (urlQuery.trim()) {
        addHistoryQuery(urlQuery);
      }
    }
  }, [urlQuery, searchQuery, setSearchQuery, addHistoryQuery]);

  const parsedMin = minPrice.trim() ? Number(minPrice) : undefined;
  const parsedMax = maxPrice.trim() ? Number(maxPrice) : undefined;

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "search-products",
      searchQuery,
      activeChip,
      categoryFilter,
      parsedMin,
      parsedMax,
    ],
    queryFn: () =>
      fetchSearchResults({
        query: searchQuery,
        filter: activeChip,
        category: categoryFilter || undefined,
        minPrice: parsedMin,
        maxPrice: parsedMax,
      }),
  });

  if (isLoading) {
    return (
      <div className="px-4 py-6 text-center text-sm text-slate-500">
        Loading products...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-4 my-6 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center text-xs font-medium text-rose-700">
        Unable to load search results. Please make sure the backend server is
        running.
      </div>
    );
  }

  const products = data?.products ?? [];

  return (
    <section className="px-4 pt-3 pb-24">
      <p className="mb-3 text-xs font-medium text-slate-600">
        {data?.totalResults ?? 0} results across {data?.totalStores ?? 0}{" "}
        Bangladesh stores
      </p>

      {products.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center">
          <p className="text-sm font-semibold text-slate-700">
            No matching products found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try a different keyword or reset your active filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              resetFilters();
            }}
            className="mt-3 rounded-lg bg-[#5B21B6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4C1D95]"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
