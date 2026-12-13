"use client";

import { useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchWishlist, removeWishlistApi } from "@/services/wishlist.api";
import { fetchProductsList } from "@/services/product.api";
import { useAuthStore } from "@/stores/auth.store";
import { useWishlistStore } from "@/stores/wishlist.store";
import { ROUTES } from "@/constants/routes";
import type { SavedProductItem } from "@/types/product.types";
import Link from "next/link";
import { DesktopSiteNavbar } from "@/components/layout/desktop-site-navbar";
import { DesktopFooter } from "@/features/products/desktop-footer";
import { BottomNav } from "@/components/navbar/bottom-nav";
import { WishlistHeader } from "./wishlist-header";
import { Trash2, TrendingDown } from "lucide-react";
import { formatBDTPrice } from "@/lib/format-price";
import { ProductImage } from "@/components/ui/product-image";
import { SavedProductCard } from "./saved-product-card";

export function WishlistView() {
  const queryClient = useQueryClient();
  const accessToken = useAuthStore((state) => state.accessToken);
  const { savedIds, setSavedIds, removeFromWishlist } = useWishlistStore();

  const { data: authWishlist, isLoading: isAuthLoading } = useQuery({
    queryKey: ["wishlist"],
    queryFn: fetchWishlist,
    enabled: Boolean(accessToken),
  });

  useEffect(() => {
    if (accessToken && authWishlist?.savedIds) {
      setSavedIds(authWishlist.savedIds);
    }
  }, [accessToken, authWishlist, setSavedIds]);

  const { data: guestCatalog = [], isLoading: isGuestLoading } = useQuery({
    queryKey: ["guest-wishlist-catalog"],
    queryFn: () => fetchProductsList({ limit: 50 }),
    enabled: !accessToken && savedIds.length > 0,
  });

  const removeMutation = useMutation({
    mutationFn: removeWishlistApi,
    onSuccess: (_data, productId) => {
      removeFromWishlist(productId);
      void queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });

  const guestItems: SavedProductItem[] = guestCatalog
    .filter((product) => savedIds.includes(product.id))
    .map((product) => ({
      id: product.id,
      slug: product.slug,
      title: product.title,
      priceDropAmount: 0,
      currentPrice: product.price,
      cheapestStore: product.storeName,
      offerCount: product.storeCount,
      image: product.image,
    }));

  const visibleItems = accessToken ? authWishlist?.items ?? [] : guestItems;
  const isLoading = accessToken ? isAuthLoading : isGuestLoading;

  const handleRemove = (id: string) => {
    if (accessToken) {
      removeMutation.mutate(id);
    } else {
      removeFromWishlist(id);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#F8FAFC]">
      {/* Mobile app layout */}
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-[#F8FAFC] md:hidden">
        <WishlistHeader totalCount={visibleItems.length} />

        <main className="flex flex-1 flex-col gap-4 px-4 py-4 pb-24">
          {isLoading ? (
            <div className="py-8 text-center text-sm text-[#64748B]">
              Loading saved products...
            </div>
          ) : visibleItems.length === 0 ? (
            <div className="rounded-[16px] border border-dashed border-[#E2E8F0] bg-white py-12 text-center">
              <p className="text-sm font-semibold text-[#172033]">No saved products yet</p>
              <p className="mt-1 px-4 text-xs text-[#475569]">
                Save products to track price drops across stores.
              </p>
            </div>
          ) : (
            visibleItems.map((item) => {
              const hasPriceDrop = item.priceDropAmount > 0;
              return (
                <article
                  key={item.id}
                  className="flex flex-col gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative h-20 w-20 shrink-0 rounded-[12px] bg-[#F8FAFC] p-2">
                      <ProductImage
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-contain"
                        sizes="80px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        {hasPriceDrop ? (
                          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-[#14532D]">
                            <TrendingDown className="h-3 w-3" />
                            <span>-{formatBDTPrice(item.priceDropAmount)}</span>
                          </span>
                        ) : (
                          <span className="inline-flex whitespace-nowrap rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-[#475569]">
                            No change
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemove(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="flex h-4 w-4 items-center justify-center text-[#64748B] hover:text-[#BA1A1A]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <h2 className="mt-1 line-clamp-2 text-[16px] leading-[22px] font-semibold text-[#172033]">
                        {item.title}
                      </h2>
                      <p className="mt-0.5 text-[16px] leading-[22px] font-semibold text-[#006027] tabular-nums">
                        {formatBDTPrice(item.currentPrice)}
                      </p>
                      <p className="text-[12px] leading-[16px] text-[#475569]">
                        Cheapest at {item.cheapestStore} • {item.offerCount} offers
                      </p>
                    </div>
                  </div>
                  <Link
                    href={ROUTES.PRODUCT_DETAILS(item.slug)}
                    className="inline-flex w-full items-center justify-center rounded-[8px] bg-[#532CD8] py-2 text-[12px] leading-[16px] font-medium text-white"
                  >
                    View Comparison
                  </Link>
                </article>
              );
            })
          )}
        </main>

        <BottomNav />
      </div>

      {/* Desktop layout */}
      <div className="hidden min-h-[1024px] flex-col md:flex">
        <DesktopSiteNavbar activeNav="wishlist" />

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-[24px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Wishlist Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[24px] leading-8 font-bold tracking-[-0.4px] text-[#172033] sm:text-[32px] sm:leading-10 sm:tracking-[-0.6px]">
              Saved Wishlist ({visibleItems.length})
            </h1>
            <p className="mt-1 text-[14px] leading-5 text-[#475569]">
              Track live price changes and compare offers on your saved products.
            </p>
          </div>
          <Link
            href={ROUTES.PRICE_TRACKER}
            className="rounded-[8px] border border-[#E2E8F0] bg-white px-4 py-2 text-[12px] leading-4 font-medium text-[#172033]"
          >
            Open Price Tracker
          </Link>
        </div>

        {/* Sign-in prompt (guest only) */}
        {!accessToken && (
          <div className="flex items-center justify-between gap-3 rounded-DEFAULT border border-light-primary-tint bg-light-primary-tint px-3.5 py-2.5 md:hidden">
            <p className="text-[11px] font-medium text-light-primary">
              Sign in to sync your saved wishlist across devices.
            </p>
            <Link
              href={`${ROUTES.LOGIN}?redirect=${encodeURIComponent(
                ROUTES.WISHLIST
              )}`}
              className="shrink-0 rounded-DEFAULT bg-light-primary px-3 py-1.5 text-[11px] font-semibold text-light-on-primary hover:bg-light-primary-container"
            >
              Sign In
            </Link>
          </div>
        )}

        {/* Wishlist Grid */}
        {isLoading ? (
          <div className="py-8 text-center text-sm text-light-on-surface-variant">
            Loading saved products...
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="rounded-lg border border-dashed border-light-outline-variant bg-white py-12 text-center">
            <p className="text-sm font-semibold text-light-secondary">
              No saved products yet
            </p>
            <p className="mt-1 text-xs text-light-on-surface-variant">
              Save products to track price drops across stores.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-3">
            {visibleItems.map((item) => (
              <SavedProductCard
                key={item.id}
                item={item}
                onRemove={handleRemove}
              />
            ))}
          </div>
        )}
      </main>

        <DesktopFooter compact />
      </div>
    </div>
  );
}
