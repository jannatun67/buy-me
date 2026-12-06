"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchSavedProducts } from "@/services/wishlist.api";
import { useWishlistStore } from "@/stores/wishlist.store";
import { WishlistHeader } from "./wishlist-header";
import { SavedProductCard } from "./saved-product-card";

export function WishlistView() {
  const { savedIds, removeFromWishlist } = useWishlistStore();

  const { data: allSaved, isLoading } = useQuery({
    queryKey: ["saved-products"],
    queryFn: fetchSavedProducts,
  });

  const visibleItems =
    allSaved?.filter((item) => savedIds.includes(item.id)) ?? [];

  return (
    <div className="flex flex-col">
      <WishlistHeader totalCount={visibleItems.length} />

      <section className="space-y-3 px-4 pt-3.5 pb-24">
        {isLoading ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Loading saved products...
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No saved products yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Save products to track price drops across stores.
            </p>
          </div>
        ) : (
          visibleItems.map((item) => (
            <SavedProductCard
              key={item.id}
              item={item}
              onRemove={removeFromWishlist}
            />
          ))
        )}
      </section>
    </div>
  );
}
