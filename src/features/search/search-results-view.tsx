"use client";

import { useQuery } from "@tanstack/react-query";
import { useFilterStore } from "@/stores/filter.store";
import { fetchSearchResults } from "@/services/search.api";
import { ProductCard } from "@/components/products/product-card";

export function SearchResultsView() {
  const { searchQuery, activeChip } = useFilterStore();

  const { data, isLoading } = useQuery({
    queryKey: ["search-products", searchQuery, activeChip],
    queryFn: () => fetchSearchResults(searchQuery, activeChip),
  });

  if (isLoading) {
    return (
      <div className="px-4 py-6 text-center text-sm text-slate-500">
        Loading products...
      </div>
    );
  }

  return (
    <section className="px-4 pt-3 pb-24">
      <p className="mb-3 text-xs font-medium text-slate-600">
        {data?.totalResults ?? 0} results across {data?.totalStores ?? 0}{" "}
        Bangladesh stores
      </p>

      <div className="grid grid-cols-2 gap-3">
        {data?.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
