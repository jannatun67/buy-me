"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import { fetchAllCategories } from "@/services/product.api";
import { fetchSearchResults } from "@/services/search.api";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";
import { useWishlistAction } from "@/hooks/use-wishlist-action";
import { ROUTES } from "@/constants/routes";
import { formatBDTPrice } from "@/lib/format-price";
import type { DesktopSortOption } from "@/types/search.types";
import { DesktopNavbar } from "@/components/layout/desktop-navbar";
import { ProductImage } from "@/components/ui/product-image";
import { cn } from "@/lib/utils";

const BRAND_OPTIONS = ["Apple", "Samsung", "Sony", "ASUS"];

export function DesktopSearchView() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q");

  const {
    searchQuery,
    setSearchQuery,
    sortOption,
    setSortOption,
    selectedCategories,
    toggleCategory,
    selectedBrands,
    toggleBrand,
    inStockOnly,
    setInStockOnly,
    condition,
    setCondition,
    minPrice,
    maxPrice,
    setPriceRange,
    page,
    setPage,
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

  const { data: categories = [] } = useQuery({
    queryKey: ["all-categories"],
    queryFn: fetchAllCategories,
  });

  const parsedMin = minPrice.trim()
    ? Number(minPrice.replace(/,/g, ""))
    : undefined;
  const parsedMax = maxPrice.trim()
    ? Number(maxPrice.replace(/,/g, ""))
    : undefined;

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "desktop-search-products",
      searchQuery,
      sortOption,
      selectedCategories,
      selectedBrands,
      inStockOnly,
      condition,
      parsedMin,
      parsedMax,
      page,
    ],
    queryFn: () =>
      fetchSearchResults({
        query: searchQuery,
        sort: sortOption,
        category: selectedCategories.join(",") || undefined,
        brand: selectedBrands.join(",") || undefined,
        inStock: inStockOnly ? true : undefined,
        isNew:
          condition === "new" ? true : condition === "used" ? false : undefined,
        minPrice: parsedMin,
        maxPrice: parsedMax,
        page,
        limit: 9,
      }),
  });

  const products = data?.products ?? [];
  const totalResults = data?.totalResults ?? 0;
  const totalStores = data?.totalStores ?? 0;
  const totalPages = data?.meta?.totalPages ?? 1;
  const preferredOrder = ["smartphones", "laptops", "tablets", "headphones"];
  const visibleCategories = [...categories]
    .sort((a, b) => {
      const aHasItems = a.itemCount > 0 ? 0 : 1;
      const bHasItems = b.itemCount > 0 ? 0 : 1;
      if (aHasItems !== bHasItems) return aHasItems - bHasItems;
      const aPref = preferredOrder.indexOf(a.slug);
      const bPref = preferredOrder.indexOf(b.slug);
      if (aPref !== -1 && bPref !== -1) return aPref - bPref;
      if (aPref !== -1) return -1;
      if (bPref !== -1) return 1;
      return b.itemCount - a.itemCount;
    })
    .slice(0, 4);

  return (
    <div className="hidden min-h-screen flex-col bg-[#F8FAFC] text-[#172033] md:flex">
      <DesktopNavbar searchWidthClass="max-w-md" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Top Results Header & Sort */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-[24px] leading-[32px] font-bold tracking-[-0.4px] text-[#172033] sm:text-[32px] sm:leading-[40px] sm:tracking-[-0.6px]">
              {searchQuery.trim()
                ? `Results for "${searchQuery.trim()}"`
                : "All Verified Products"}
            </h1>
            <p className="mt-1 text-[14px] leading-[20px] font-normal text-[#475569] tabular-nums">
              Showing {totalResults} verified products across {totalStores}{" "}
              Bangladesh stores
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-select"
              className="text-[12px] leading-[16px] font-medium tracking-[0.1px] text-[#475569]"
            >
              Sort by:
            </label>
            <select
              id="sort-select"
              value={sortOption}
              onChange={(e) =>
                setSortOption(e.target.value as DesktopSortOption)
              }
              className="rounded-[8px] border border-[#E2E8F0] bg-white px-3 py-2 text-[12px] leading-[16px] font-medium tracking-[0.1px] text-[#172033] focus:border-[#532CD8] focus-visible:ring-2 focus-visible:ring-[#532CD8] focus:outline-none"
            >
              <option value="lowest_price">Lowest Price</option>
              <option value="highest_price">Highest Price</option>
              <option value="popular">Most Popular</option>
              <option value="newest">Recently Added</option>
            </select>
          </div>
        </div>

        {/* Sidebar Filters + Product Grid */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Sidebar Filters */}
          <aside className="flex flex-col gap-6 rounded-[16px] border border-[#E2E8F0] bg-white p-5 lg:col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] leading-[22px] font-semibold text-[#172033]">
                Filters
              </h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-[12px] leading-[16px] font-medium tracking-[0.1px] text-[#532CD8] hover:underline"
              >
                Reset all
              </button>
            </div>

            <div>
              <h3 className="mb-2.5 text-[14px] leading-[20px] font-semibold text-[#172033]">
                Category
              </h3>
              <div className="flex flex-col gap-2 text-[14px] leading-[20px] font-normal text-[#172033]">
                {visibleCategories.map((cat) => (
                  <label
                    key={cat.id}
                    className="flex cursor-pointer items-center gap-2"
                  >
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.slug)}
                      onChange={() => toggleCategory(cat.slug)}
                      className="design-checkbox"
                    />
                    <span>
                      {cat.name} ({cat.itemCount})
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] pt-4">
              <h3 className="mb-2.5 text-[14px] leading-[20px] font-semibold text-[#172033]">
                Price Range (BDT)
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Min ৳"
                  value={minPrice}
                  onChange={(e) =>
                    setPriceRange(e.target.value.replace(/[^\d,]/g, ""), maxPrice)
                  }
                  className="w-full rounded-[8px] border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[12px] leading-[16px] text-[#172033] tabular-nums placeholder:text-[#64748B] focus:border-[#532CD8] focus:ring-1 focus:ring-[#532CD8] focus:outline-none"
                />
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Max ৳"
                  value={maxPrice}
                  onChange={(e) =>
                    setPriceRange(minPrice, e.target.value.replace(/[^\d,]/g, ""))
                  }
                  className="w-full rounded-[8px] border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[12px] leading-[16px] text-[#172033] tabular-nums placeholder:text-[#64748B] focus:border-[#532CD8] focus:ring-1 focus:ring-[#532CD8] focus:outline-none"
                />
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] pt-4">
              <h3 className="mb-2.5 text-[14px] leading-[20px] font-semibold text-[#172033]">
                Brand
              </h3>
              <div className="flex flex-col gap-2 text-[14px] leading-[20px] font-normal text-[#172033]">
                {BRAND_OPTIONS.map((brand) => (
                  <label
                    key={brand}
                    className="flex cursor-pointer items-center gap-2"
                  >
                    <input
                      type="checkbox"
                      checked={selectedBrands.includes(brand)}
                      onChange={() => toggleBrand(brand)}
                      className="design-checkbox"
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] pt-4">
              <h3 className="mb-2.5 text-[14px] leading-[20px] font-semibold text-[#172033]">
                Availability &amp; Condition
              </h3>
              <div className="flex flex-col gap-2 text-[14px] leading-[20px] font-normal text-[#172033]">
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="design-checkbox"
                  />
                  <span>In Stock Only</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="desktop-cond"
                    checked={condition === "new"}
                    onChange={() => setCondition("new")}
                    onClick={() => {
                      if (condition === "new") setCondition("all");
                    }}
                    className="design-radio"
                  />
                  <span>New</span>
                </label>

                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="desktop-cond"
                    checked={condition === "used"}
                    onChange={() => setCondition("used")}
                    onClick={() => {
                      if (condition === "used") setCondition("all");
                    }}
                    className="design-radio"
                  />
                  <span>Used / Refurbished</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <section className="lg:col-span-9">
            {isLoading ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-80 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70"
                  />
                ))}
              </div>
            ) : isError ? (
              <div className="rounded-[16px] border border-rose-200 bg-rose-50 p-6 text-center text-[13px] font-medium text-rose-700">
                Unable to load search results. Please make sure the backend
                server is running.
              </div>
            ) : products.length === 0 ? (
              <div className="rounded-[16px] border border-dashed border-[#E2E8F0] bg-white py-16 text-center">
                <p className="text-[16px] font-semibold text-[#172033]">
                  No matching products found
                </p>
                <p className="mt-1 text-[13px] text-[#475569]">
                  Try adjusting your search query or resetting active filters.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    resetFilters();
                  }}
                  className="mt-4 rounded-[8px] bg-[#532CD8] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#6C4CF1]"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 items-stretch gap-4 md:grid-cols-3">
                {products.map((product) => {
                  const saved = isSaved(product.id);
                  return (
                    <article
                      key={product.id}
                      className="flex h-full flex-col justify-between gap-4 rounded-[16px] border border-[#E2E8F0] bg-white p-4 transition-colors duration-150 hover:border-[#532CD8]"
                    >
                      <div>
                        <div className="mb-3 rounded-[12px] bg-[#F8FAFC] p-3">
                          <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] whitespace-nowrap text-[#14532D]">
                            {product.storeName}
                          </span>
                          <div className="relative h-40 w-full">
                            <ProductImage
                              src={product.image}
                              alt={product.title}
                              fill
                              className="object-contain"
                              sizes="(max-width: 1024px) 45vw, 240px"
                            />
                          </div>
                        </div>

                        <span className="block text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-[#475569]">
                          {product.brand}
                        </span>
                        <h3 className="mt-0.5 line-clamp-1 text-[16px] leading-[22px] font-semibold text-[#172033]">
                          {product.title}
                        </h3>
                        <div className="mt-2 flex items-baseline justify-between gap-2">
                          <span className="text-[18px] leading-[24px] font-semibold tracking-[-0.1px] text-[#006027] tabular-nums">
                            {formatBDTPrice(product.price)}
                          </span>
                          <span className="text-[12px] leading-[16px] font-normal text-[#475569] tabular-nums">
                            {product.storeCount} stores
                          </span>
                        </div>
                      </div>

                      <footer className="flex items-center gap-2 border-t border-[#E2E8F0] pt-2">
                        <Link
                          href={ROUTES.PRODUCT_DETAILS(product.slug)}
                          className="inline-flex flex-1 items-center justify-center rounded-[8px] bg-[#532CD8] px-3 py-2 text-[12px] leading-[16px] font-medium tracking-[0.1px] text-white transition-colors duration-150 hover:bg-[#6C4CF1]"
                        >
                          Compare Prices
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label="Save to wishlist"
                          className={cn(
                            "inline-flex h-9 w-9 items-center justify-center rounded-[8px] border transition-colors duration-150",
                            saved
                              ? "border-rose-200 bg-rose-50 text-rose-600"
                              : "border-[#E2E8F0] text-[#475569] hover:text-[#532CD8]"
                          )}
                        >
                          <Heart
                            className={cn("h-4 w-4", saved && "fill-current")}
                          />
                        </button>
                      </footer>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            <div className="mt-8 flex items-center justify-between border-t border-[#E2E8F0] pt-5">
              <span className="text-[12px] leading-[16px] font-normal text-[#475569] tabular-nums">
                Page {page} of {totalPages}
              </span>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage(Math.max(1, page - 1))}
                  className={cn(
                    "rounded-[8px] border border-[#E2E8F0] px-3 py-1.5 text-[12px] leading-[16px] font-medium tracking-[0.1px]",
                    page <= 1
                      ? "cursor-not-allowed text-[#64748B]"
                      : "bg-white text-[#172033] hover:bg-[#F8FAFC]"
                  )}
                >
                  Previous
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setPage(pageNum)}
                      className={cn(
                        "rounded-[8px] px-3 py-1.5 text-[12px] leading-[16px] font-medium tracking-[0.1px] tabular-nums",
                        pageNum === page
                          ? "bg-[#532CD8] text-white"
                          : "border border-[#E2E8F0] bg-white text-[#172033] hover:bg-[#F8FAFC]"
                      )}
                    >
                      {pageNum}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  className={cn(
                    "rounded-[8px] border border-[#E2E8F0] px-3 py-1.5 text-[12px] leading-[16px] font-medium tracking-[0.1px]",
                    page >= totalPages
                      ? "cursor-not-allowed text-[#64748B]"
                      : "bg-white text-[#172033] hover:bg-[#F8FAFC]"
                  )}
                >
                  Next
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Shared Footer */}
      <footer className="mt-auto border-t border-[#E2E8F0] bg-[#172033] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-[12px] leading-[16px] text-[#94A3B8] sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 BUY ME Bangladesh. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href={ROUTES.HOME} className="hover:text-white">
              About Buy Me
            </Link>
            <Link href={`${ROUTES.HOME}#how-it-works`} className="hover:text-white">
              How It Works
            </Link>
            <Link href={ROUTES.HELP} className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href={ROUTES.HELP} className="hover:text-white">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
