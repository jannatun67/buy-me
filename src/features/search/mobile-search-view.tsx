"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Camera,
  Heart,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { fetchSearchResults } from "@/services/search.api";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";
import { useWishlistAction } from "@/hooks/use-wishlist-action";
import { useAppBack } from "@/hooks/use-app-back";
import { ROUTES } from "@/constants/routes";
import { formatBDTPrice } from "@/lib/format-price";
import type { SortFilterType } from "@/types/search.types";
import { ProductImage } from "@/components/ui/product-image";
import { cn } from "@/lib/utils";

const FILTER_CHIPS: { label: string; value: SortFilterType }[] = [
  { label: "Lowest Price", value: "lowest_price" },
  { label: "In Stock", value: "in_stock" },
  { label: "New", value: "new" },
];

export function MobileSearchView() {
  const router = useRouter();
  const goBack = useAppBack(ROUTES.HOME);
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q");

  const {
    searchQuery,
    setSearchQuery,
    activeChip,
    setActiveChip,
    categoryFilter,
    minPrice,
    maxPrice,
    setFilterDrawerOpen,
    resetFilters,
  } = useFilterStore();

  const addHistoryQuery = useSearchHistoryStore((state) => state.addQuery);
  const { toggleWishlist, isSaved } = useWishlistAction();

  useEffect(() => {
    if (urlQuery !== null && urlQuery !== searchQuery) {
      setSearchQuery(urlQuery);
      if (urlQuery.trim()) {
        addHistoryQuery(urlQuery);
      }
    }
  }, [urlQuery, searchQuery, setSearchQuery, addHistoryQuery]);

  const parsedMin = minPrice.trim()
    ? Number(minPrice.replace(/,/g, ""))
    : undefined;
  const parsedMax = maxPrice.trim()
    ? Number(maxPrice.replace(/,/g, ""))
    : undefined;

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "mobile-search-products",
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
        limit: 20,
      }),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      addHistoryQuery(trimmed);
      router.replace(`${ROUTES.SEARCH}?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.replace(ROUTES.SEARCH);
    }
  };

  const products = data?.products ?? [];

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-[#F8FAFC] text-[#172033] md:hidden">
      {/* Mobile App Search Top Bar */}
      <header className="sticky top-0 z-40 flex flex-col gap-2.5 border-b border-[#E2E8F0] bg-white px-4 py-3">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <button
            type="button"
            onClick={goBack}
            aria-label="Back"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#E2E8F0] text-[#172033]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex flex-1 items-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 focus-within:border-[#532CD8] focus-within:ring-2 focus-within:ring-[#F4F1FF]">
            <Search className="h-4 w-4 shrink-0 text-[#64748B]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full border-0 bg-transparent p-0 text-[14px] leading-[20px] text-[#172033] placeholder:text-[#64748B] focus:ring-0 focus:outline-none"
            />
            <Link
              href={ROUTES.IMAGE_SEARCH}
              aria-label="Image search"
              className="shrink-0 text-[#532CD8]"
            >
              <Camera className="h-4 w-4" />
            </Link>
          </div>
        </form>

        {/* Filter & Sort Chips */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setFilterDrawerOpen(true)}
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] whitespace-nowrap text-[#172033]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Filters</span>
          </button>

          {FILTER_CHIPS.map((chip) => {
            const isActive = activeChip === chip.value;
            return (
              <button
                key={chip.value}
                type="button"
                onClick={() =>
                  setActiveChip(
                    isActive && chip.value !== "lowest_price"
                      ? "lowest_price"
                      : chip.value
                  )
                }
                className={cn(
                  "shrink-0 rounded-full px-3 py-1.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] whitespace-nowrap transition-colors duration-150",
                  isActive
                    ? "bg-[#F4F1FF] text-[#532CD8]"
                    : "border border-[#E2E8F0] bg-white text-[#172033]"
                )}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-4 px-4 py-4 pb-24">
        <p className="text-[12px] leading-[16px] font-normal text-[#475569] tabular-nums">
          {data?.totalResults ?? 0} results across {data?.totalStores ?? 0}{" "}
          Bangladesh stores
        </p>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-60 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-[16px] border border-rose-200 bg-rose-50 p-4 text-center text-xs font-medium text-rose-700">
            Unable to load search results.
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-[16px] border border-dashed border-[#E2E8F0] bg-white py-12 text-center">
            <p className="text-[14px] leading-[20px] font-semibold text-[#172033]">
              No matching products found
            </p>
            <p className="mt-1 text-[12px] leading-[16px] text-[#475569]">
              Try a different keyword or clear active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                resetFilters();
              }}
              className="mt-3 rounded-[8px] bg-[#532CD8] px-4 py-2 text-[12px] leading-[16px] font-semibold text-white"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 items-stretch gap-2">
            {products.map((product) => {
              const saved = isSaved(product.id);
              return (
                <article
                  key={product.id}
                  className="flex h-full flex-col justify-between gap-2 rounded-[16px] border border-[#E2E8F0] bg-white p-3"
                >
                  <div>
                    <div className="mb-2 rounded-[12px] bg-[#F8FAFC] p-2">
                      <span className="mb-1 inline-flex rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] whitespace-nowrap text-[#14532D]">
                        {product.storeName}
                      </span>
                      <div className="relative h-28 w-full">
                        <ProductImage
                          src={product.image}
                          alt={product.title}
                          fill
                          className="object-contain"
                          sizes="45vw"
                        />
                      </div>
                    </div>

                    <span className="block text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-[#475569]">
                      {product.brand}
                    </span>
                    <h3 className="line-clamp-1 text-[14px] leading-[20px] font-semibold text-[#172033]">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-[16px] leading-[22px] font-semibold text-[#006027] tabular-nums">
                      {formatBDTPrice(product.price)}
                    </p>
                    <span className="block text-[12px] leading-[16px] font-normal text-[#475569]">
                      {product.storeCount} stores
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 pt-1">
                    <Link
                      href={ROUTES.PRODUCT_DETAILS(product.slug)}
                      className="inline-flex flex-1 items-center justify-center rounded-[8px] bg-[#532CD8] py-2 text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-white"
                    >
                      Compare
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Wishlist"
                      className={cn(
                        "flex h-8 w-8 items-center justify-center rounded-[8px] border",
                        saved
                          ? "border-rose-200 bg-rose-50 text-rose-600"
                          : "border-[#E2E8F0] text-[#475569]"
                      )}
                    >
                      <Heart
                        className={cn("h-3.5 w-3.5", saved && "fill-current")}
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
