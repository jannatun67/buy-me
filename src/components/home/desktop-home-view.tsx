"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Bell,
  Camera,
  CheckCircle2,
  ChevronDown,
  Cpu,
  ExternalLink,
  Heart,
  Menu,
  Scale,
  Search,
  ShieldCheck,
  Tags,
  Upload,
  X,
} from "lucide-react";
import {
  fetchAllCategories,
  fetchBestDeals,
  fetchProductsList,
  fetchUnreadNotificationCount,
} from "@/services/product.api";
import { useAuthStore } from "@/stores/auth.store";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";
import { useWishlistAction } from "@/hooks/use-wishlist-action";
import { ROUTES } from "@/constants/routes";
import { formatBDTPrice } from "@/lib/format-price";
import { CATEGORY_ICONS } from "@/lib/category-icons";
import { ProductImage } from "@/components/ui/product-image";
import { cn } from "@/lib/utils";

const POPULAR_SEARCHES = [
  "iPhone 15 Pro Max",
  "MacBook Air M3",
  "Sony WH-1000XM5",
  "Galaxy S24 Ultra",
];

const SUPPORTED_STORES = [
  "Daraz",
  "Pickaboo",
  "Star Tech",
  "Ryans",
  "Gadget & Gear",
];

const POPULAR_BRANDS = [
  "Apple",
  "Samsung",
  "Sony",
  "ASUS",
  "Xiaomi",
  "Lenovo",
];

export function DesktopHomeView() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [navSearch, setNavSearch] = useState("");
  const [heroSearch, setHeroSearch] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const { user, accessToken } = useAuthStore();
  const { setSearchQuery, setPendingScanFile } = useFilterStore();
  const addHistoryQuery = useSearchHistoryStore((state) => state.addQuery);
  const { toggleWishlist, isSaved } = useWishlistAction();

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ["all-categories"],
    queryFn: fetchAllCategories,
  });

  const { data: trendingProducts = [], isLoading: productsLoading } = useQuery({
    queryKey: ["trending-products"],
    queryFn: () => fetchProductsList({ sort: "savings", limit: 4 }),
  });

  const { data: deals = [], isLoading: dealsLoading } = useQuery({
    queryKey: ["desktop-best-deals"],
    queryFn: () => fetchBestDeals("todays_best"),
  });

  const { data: unreadCount = 0 } = useQuery({
    queryKey: ["notifications-unread-count"],
    queryFn: fetchUnreadNotificationCount,
    enabled: Boolean(accessToken),
  });

  const navigateToSearch = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) {
      router.push(ROUTES.SEARCH);
      return;
    }
    setSearchQuery(trimmed);
    addHistoryQuery(trimmed);
    router.push(`${ROUTES.SEARCH}?q=${encodeURIComponent(trimmed)}`);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPendingScanFile(file);
      router.push(ROUTES.IMAGE_SEARCH);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  const popularCategories = categories.slice(0, 6);
  const topDeals = deals.slice(0, 2);

  return (
    <div className="hidden min-h-screen flex-col bg-[#F8FAFC] text-[#172033] md:flex">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E2E8F0] text-[#172033] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href={ROUTES.HOME} className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#532CD8] text-white">
                <Tags className="h-5 w-5" />
              </span>
              <span className="text-[18px] leading-[24px] font-semibold tracking-tight text-[#172033]">
                BUY ME
              </span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              <Link
                href={ROUTES.HOME}
                className="rounded-[8px] bg-[#F4F1FF] px-3 py-2 text-[14px] leading-[20px] font-medium text-[#532CD8]"
              >
                Home
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setCategoriesOpen(true)}
                onMouseLeave={() => setCategoriesOpen(false)}
              >
                <Link
                  href={ROUTES.CATEGORIES}
                  onClick={() => setCategoriesOpen(false)}
                  className="inline-flex items-center gap-1 rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#172033]"
                >
                  <span>Categories</span>
                  <ChevronDown className="h-4 w-4" />
                </Link>

                {categoriesOpen && (
                  <div className="absolute top-full left-0 z-50 w-60 pt-1.5">
                    <div className="rounded-[12px] border border-[#E2E8F0] bg-white p-2 shadow-lg">
                      {categories.slice(0, 8).map((cat) => {
                        const Icon = CATEGORY_ICONS[cat.iconKey] ?? Cpu;
                        return (
                          <Link
                            key={cat.id}
                            href={ROUTES.CATEGORY_DETAILS(cat.slug)}
                            onClick={() => setCategoriesOpen(false)}
                            className="flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-[13px] font-medium text-[#172033] hover:bg-[#F4F1FF] hover:text-[#532CD8]"
                          >
                            <Icon className="h-4 w-4 text-[#532CD8]" />
                            <span className="truncate">{cat.name}</span>
                          </Link>
                        );
                      })}
                      <Link
                        href={ROUTES.CATEGORIES}
                        onClick={() => setCategoriesOpen(false)}
                        className="mt-1 block border-t border-[#E2E8F0] px-3 pt-2 pb-1 text-[12px] font-semibold text-[#532CD8] hover:underline"
                      >
                        View all categories
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href={ROUTES.DEALS}
                className="rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#172033]"
              >
                Deals
              </Link>
              <Link
                href={ROUTES.PRICE_TRACKER}
                className="rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#172033]"
              >
                Price Tracker
              </Link>
              <Link
                href={ROUTES.WISHLIST}
                className="rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F8FAFC] hover:text-[#172033]"
              >
                Wishlist
              </Link>
            </nav>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigateToSearch(navSearch);
            }}
            className="hidden max-w-sm flex-1 md:flex"
          >
            <div className="relative flex w-full items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748B]" />
              <input
                type="search"
                value={navSearch}
                onChange={(e) => setNavSearch(e.target.value)}
                placeholder="Search products or brands..."
                className="w-full rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-10 pl-9 text-[14px] leading-[20px] text-[#172033] placeholder:text-[#64748B] focus:border-[#532CD8] focus:bg-white focus:ring-2 focus:ring-[#F4F1FF] focus:outline-none"
              />
              <Link
                href={ROUTES.IMAGE_SEARCH}
                aria-label="Search by image"
                className="absolute right-2.5 text-[#64748B] hover:text-[#532CD8]"
              >
                <Camera className="h-4 w-4" />
              </Link>
            </div>
          </form>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href={ROUTES.NOTIFICATIONS}
              aria-label="Notifications"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-white text-[#172033] transition-colors duration-150 hover:bg-[#F8FAFC]"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#532CD8] px-1 text-[11px] font-semibold text-white tabular-nums">
                  {unreadCount}
                </span>
              )}
            </Link>

            {user ? (
              <Link
                href={ROUTES.PROFILE}
                className="inline-flex items-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-white px-3 py-1.5 text-[14px] font-medium text-[#172033] transition-colors duration-150 hover:bg-[#F8FAFC]"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F4F1FF] text-[12px] font-semibold text-[#532CD8]">
                  {user.initials}
                </span>
                <span className="hidden sm:inline">{user.name}</span>
              </Link>
            ) : (
              <>
                <Link
                  href={ROUTES.LOGIN}
                  className="hidden items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-white px-3.5 py-2 text-[14px] leading-[20px] font-medium text-[#172033] transition-colors duration-150 hover:bg-[#F8FAFC] sm:inline-flex"
                >
                  Login
                </Link>
                <Link
                  href={`${ROUTES.LOGIN}?mode=register`}
                  className="inline-flex items-center justify-center rounded-[8px] bg-[#532CD8] px-4 py-2 text-[14px] leading-[20px] font-medium text-white transition-colors duration-150 hover:bg-[#6C4CF1]"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Tablet Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-[#0F172A]/40 lg:hidden">
          <div className="flex min-h-screen w-72 flex-col gap-6 border-r border-[#E2E8F0] bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-[18px] font-semibold text-[#172033]">
                BUY ME
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E2E8F0]"
                aria-label="Close menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-col gap-1">
              <Link
                href={ROUTES.HOME}
                onClick={() => setDrawerOpen(false)}
                className="rounded-[8px] bg-[#F4F1FF] px-3 py-2.5 text-[14px] font-medium text-[#532CD8]"
              >
                Home
              </Link>
              <Link
                href={ROUTES.CATEGORIES}
                onClick={() => setDrawerOpen(false)}
                className="rounded-[8px] px-3 py-2.5 text-[14px] font-medium text-[#172033]"
              >
                Categories
              </Link>
              <Link
                href={ROUTES.DEALS}
                onClick={() => setDrawerOpen(false)}
                className="rounded-[8px] px-3 py-2.5 text-[14px] font-medium text-[#172033]"
              >
                Deals
              </Link>
              <Link
                href={ROUTES.PRICE_TRACKER}
                onClick={() => setDrawerOpen(false)}
                className="rounded-[8px] px-3 py-2.5 text-[14px] font-medium text-[#172033]"
              >
                Price Tracker
              </Link>
              <Link
                href={ROUTES.WISHLIST}
                onClick={() => setDrawerOpen(false)}
                className="rounded-[8px] px-3 py-2.5 text-[14px] font-medium text-[#172033]"
              >
                Wishlist
              </Link>
            </nav>
          </div>
        </div>
      )}

      <main className="flex-1">
        {/* Hero Section */}
        <section className="border-b border-[#E2E8F0] bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 text-center sm:px-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F4F1FF] px-3 py-1 text-[12px] leading-[16px] font-medium text-[#3B1FA8]">
              <ShieldCheck className="h-4 w-4" />
              <span>Comparing 18+ verified Bangladesh online stores</span>
            </div>

            <h1 className="text-[30px] leading-[36px] font-bold tracking-[-0.5px] text-balance text-[#172033] sm:text-[48px] sm:leading-[56px] sm:tracking-[-0.96px]">
              Find the Best Price. Save More.
            </h1>

            <p className="max-w-2xl text-[16px] leading-[24px] text-pretty text-[#475569]">
              Search products, compare prices across stores, and discover the
              best deals.
            </p>

            <div className="mt-2 w-full max-w-3xl">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigateToSearch(heroSearch);
                }}
                className="flex flex-col items-stretch gap-2 rounded-[16px] border border-[#E2E8F0] bg-white p-2 shadow-sm focus-within:border-[#532CD8] focus-within:ring-2 focus-within:ring-[#F4F1FF] sm:flex-row"
              >
                <div className="flex flex-1 items-center gap-2 px-3">
                  <Search className="h-5 w-5 shrink-0 text-[#64748B]" />
                  <input
                    type="search"
                    value={heroSearch}
                    onChange={(e) => setHeroSearch(e.target.value)}
                    placeholder="Search iPhone 15 Pro, MacBook Air M3, Sony WH-1000XM5..."
                    className="w-full border-0 bg-transparent py-2.5 text-[16px] leading-[24px] text-[#172033] placeholder:text-[#64748B] focus:ring-0 focus:outline-none"
                  />
                  <Link
                    href={ROUTES.IMAGE_SEARCH}
                    title="Search by Image"
                    aria-label="Search by Image"
                    className="rounded-[8px] p-2 text-[#475569] transition-colors duration-150 hover:bg-[#F4F1FF] hover:text-[#532CD8]"
                  >
                    <Camera className="h-5 w-5" />
                  </Link>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-[14px] leading-[20px] font-medium text-[#172033] transition-colors duration-150 hover:bg-[#F1F5F9]"
                  >
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    <span>Upload Image</span>
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#532CD8] px-6 py-3 text-[14px] leading-[20px] font-medium text-white transition-colors duration-150 hover:bg-[#6C4CF1]"
                  >
                    <span>Compare</span>
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </form>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#475569]">
                <span>Popular:</span>
                {POPULAR_SEARCHES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => navigateToSearch(term)}
                    className="rounded-full bg-[#F1F5F9] px-3 py-1 text-[12px] font-medium text-[#172033] transition-colors duration-150 hover:bg-[#F4F1FF] hover:text-[#532CD8]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-[#475569]">
              <span className="text-[12px] font-medium">
                Comparing live prices from:
              </span>
              {SUPPORTED_STORES.map((store) => (
                <span
                  key={store}
                  className="text-[14px] font-semibold text-[#172033]"
                >
                  {store}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Popular Categories */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[24px] leading-[32px] font-semibold tracking-[-0.3px] text-[#172033]">
                Popular Categories
              </h2>
              <p className="mt-1 text-[14px] leading-[20px] text-[#475569]">
                Browse tracked products across top tech and lifestyle categories
              </p>
            </div>
            <Link
              href={ROUTES.CATEGORIES}
              className="shrink-0 text-[14px] font-medium text-[#532CD8] hover:underline"
            >
              All Categories
            </Link>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-28 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {popularCategories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.iconKey] ?? Cpu;
                return (
                  <Link
                    key={cat.id}
                    href={ROUTES.CATEGORY_DETAILS(cat.slug)}
                    className="flex flex-col gap-2 rounded-[16px] border border-[#E2E8F0] bg-white p-4 transition-colors duration-150 hover:border-[#532CD8] hover:bg-[#F4F1FF]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#F4F1FF] text-[#532CD8]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[14px] leading-[20px] font-semibold text-[#172033]">
                        {cat.name}
                      </h3>
                      <p className="text-[12px] leading-[16px] text-[#475569] tabular-nums">
                        {cat.itemCount.toLocaleString("en-US")} items
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Trending Products */}
        <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[24px] leading-[32px] font-semibold tracking-[-0.3px] text-[#172033]">
                Trending Products
              </h2>
              <p className="mt-1 text-[14px] leading-[20px] text-[#475569]">
                Most compared items in Bangladesh this week
              </p>
            </div>
            <Link
              href="/trending"
              className="shrink-0 text-[14px] font-medium text-[#532CD8] hover:underline"
            >
              View All
            </Link>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-80 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 items-stretch gap-4 lg:grid-cols-4">
              {trendingProducts.map((product) => {
                const saved = isSaved(product.id);
                return (
                  <article
                    key={product.id}
                    className="flex h-full flex-col justify-between gap-4 rounded-[16px] border border-[#E2E8F0] bg-white p-4 transition-colors duration-150 hover:border-[#532CD8]"
                  >
                    <div>
                      <div className="relative mb-3 rounded-[12px] bg-[#F8FAFC] p-3">
                        <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
                          Best: {product.storeName}
                        </span>
                        <div className="relative h-44 w-full">
                          <ProductImage
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-contain"
                            sizes="(max-width: 1024px) 45vw, 240px"
                          />
                        </div>
                      </div>

                      <span className="text-[11px] font-semibold text-[#475569]">
                        {product.brand}
                      </span>
                      <h3 className="mt-0.5 line-clamp-1 text-[16px] leading-[22px] font-semibold text-[#172033]">
                        {product.title}
                      </h3>
                      <div className="mt-2 flex items-baseline justify-between gap-2">
                        <span className="text-[18px] leading-[24px] font-semibold text-[#006027] tabular-nums">
                          {formatBDTPrice(product.price)}
                        </span>
                        <span className="text-[12px] text-[#475569] tabular-nums">
                          {product.storeCount} stores
                        </span>
                      </div>
                    </div>

                    <footer className="flex items-center gap-2 border-t border-[#E2E8F0] pt-2">
                      <Link
                        href={ROUTES.PRODUCT_DETAILS(product.slug)}
                        className="inline-flex flex-1 items-center justify-center rounded-[8px] bg-[#532CD8] px-3 py-2 text-[12px] font-medium text-white transition-colors duration-150 hover:bg-[#6C4CF1]"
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
        </section>

        {/* Best Deals & Popular Brands */}
        <section
          id="best-deals"
          className="border-y border-[#E2E8F0] bg-white py-12"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-[24px] leading-[32px] font-semibold tracking-[-0.3px] text-[#172033]">
                  Today&apos;s Best Deals
                </h2>
                <p className="mt-1 text-[14px] leading-[20px] text-[#475569]">
                  Verified price drops detected across monitored stores
                </p>
              </div>
              <Link
                href={ROUTES.DEALS}
                className="shrink-0 text-[14px] font-medium text-[#532CD8] hover:underline"
              >
                See All Deals
              </Link>
            </div>

            {dealsLoading ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="h-32 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70" />
                <div className="h-32 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70" />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {topDeals.map((deal) => {
                  const savings = Math.max(
                    0,
                    deal.originalPrice - deal.currentPrice
                  );
                  return (
                    <div
                      key={deal.id}
                      className="flex items-center gap-4 rounded-[16px] border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                    >
                      <div className="relative h-24 w-24 shrink-0 rounded-[12px] bg-white p-2">
                        <ProductImage
                          src={deal.image}
                          alt={deal.title}
                          fill
                          className="object-contain p-1.5"
                          sizes="96px"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
                          {savings > 0
                            ? `Save ${formatBDTPrice(savings)} vs avg`
                            : deal.badgeText}
                        </span>
                        <h3 className="mt-1 line-clamp-1 text-[16px] leading-[22px] font-semibold text-[#172033]">
                          {deal.title}
                        </h3>
                        <p className="mt-0.5 text-[12px] text-[#475569]">
                          {deal.storeName} • Verified Offer
                        </p>
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <span className="text-[18px] font-semibold text-[#006027] tabular-nums">
                            {formatBDTPrice(deal.currentPrice)}
                          </span>
                          <Link
                            href={ROUTES.PRODUCT_DETAILS(deal.slug)}
                            className="text-[12px] font-medium text-[#532CD8] hover:underline"
                          >
                            Compare {deal.storeCount} offers
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Popular Brands */}
            <div className="mt-10 border-t border-[#E2E8F0] pt-8">
              <h3 className="mb-4 text-[16px] font-semibold text-[#172033]">
                Popular Brands
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {POPULAR_BRANDS.map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => navigateToSearch(brand)}
                    className="rounded-[12px] border border-[#E2E8F0] bg-white px-4 py-3 text-center text-[14px] font-semibold text-[#172033] transition-colors duration-150 hover:border-[#532CD8]"
                  >
                    {brand}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How Buy Me Works & Why Choose Buy Me */}
        <section
          id="how-it-works"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 sm:p-8">
              <h2 className="mb-2 text-[24px] leading-[32px] font-semibold tracking-[-0.3px] text-[#172033]">
                How Buy Me Works
              </h2>
              <p className="mb-6 text-[14px] text-[#475569]">
                Three steps to never overpay online in Bangladesh.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[#F4F1FF] text-[#532CD8]">
                    <Search className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#172033]">
                      Search by Name or Photo
                    </h3>
                    <p className="mt-0.5 text-[12px] text-[#475569]">
                      Type a product model or upload a screenshot to identify
                      the exact item.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[#F4F1FF] text-[#532CD8]">
                    <Scale className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#172033]">
                      Compare Total Cost with Delivery
                    </h3>
                    <p className="mt-0.5 text-[12px] text-[#475569]">
                      See product price plus Dhaka or nationwide delivery fees
                      side by side.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[#F4F1FF] text-[#532CD8]">
                    <ExternalLink className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#172033]">
                      Buy Directly on the Store
                    </h3>
                    <p className="mt-0.5 text-[12px] text-[#475569]">
                      Click Visit Store to complete your purchase safely on the
                      merchant&apos;s website.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-[16px] border border-[#E2E8F0] bg-white p-6 sm:p-8">
              <div>
                <h2 className="mb-2 text-[24px] leading-[32px] font-semibold tracking-[-0.3px] text-[#172033]">
                  Why Choose Buy Me
                </h2>
                <p className="mb-6 text-[14px] text-[#475569]">
                  Built for transparent, unbiased price discovery.
                </p>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    "Unbiased store ranking",
                    "90-day price history",
                    "Instant target price alerts",
                    "No hidden markups",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-[14px] text-[#172033]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#006027]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[12px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <h3 className="mb-1 text-[14px] font-semibold text-[#172033]">
                  Weekly Price Drop Digest
                </h3>
                {subscribed ? (
                  <p className="mt-2 text-[12px] font-medium text-[#006027]">
                    Subscribed! You will receive weekly verified price drops.
                  </p>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="mt-2 flex flex-col gap-2 sm:flex-row"
                  >
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 rounded-[8px] border border-[#E2E8F0] bg-white px-3 py-2 text-[14px] text-[#172033] placeholder:text-[#64748B] focus:border-[#532CD8] focus:ring-2 focus:ring-[#532CD8]/20 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-[8px] bg-[#532CD8] px-4 py-2 text-[12px] font-medium text-white transition-colors duration-150 hover:bg-[#6C4CF1]"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Consistent Footer */}
      <footer className="border-t border-[#E2E8F0] bg-[#172033] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            <div className="col-span-2 md:col-span-1">
              <div className="mb-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-[12px] bg-[#6C4CF1] text-white">
                  <Tags className="h-4 w-4" />
                </span>
                <span className="text-[18px] font-semibold">BUY ME</span>
              </div>
              <p className="text-[12px] leading-[18px] text-[#94A3B8]">
                Smart product discovery and price comparison across trusted
                Bangladesh online stores.
              </p>
            </div>

            <div>
              <h4 className="mb-3 text-[14px] font-semibold">Platform</h4>
              <ul className="flex flex-col gap-2 text-[12px] text-[#94A3B8]">
                <li>
                  <Link href={ROUTES.DEALS} className="hover:text-white">
                    Best Deals
                  </Link>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white">
                    How It Works
                  </a>
                </li>
                <li>
                  <Link href={ROUTES.HELP} className="hover:text-white">
                    Help &amp; FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-[14px] font-semibold">
                Popular Categories
              </h4>
              <ul className="flex flex-col gap-2 text-[12px] text-[#94A3B8]">
                <li>
                  <Link
                    href={ROUTES.CATEGORY_DETAILS("smartphones")}
                    className="hover:text-white"
                  >
                    Smartphones
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.CATEGORY_DETAILS("laptops")}
                    className="hover:text-white"
                  >
                    Laptops
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.CATEGORY_DETAILS("headphones")}
                    className="hover:text-white"
                  >
                    Headphones
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-[14px] font-semibold">Account</h4>
              <ul className="flex flex-col gap-2 text-[12px] text-[#94A3B8]">
                <li>
                  <Link href={ROUTES.PRICE_TRACKER} className="hover:text-white">
                    Price Tracker
                  </Link>
                </li>
                <li>
                  <Link href={ROUTES.WISHLIST} className="hover:text-white">
                    Saved Wishlist
                  </Link>
                </li>
                <li>
                  <Link href={ROUTES.PROFILE} className="hover:text-white">
                    Account Settings
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#334155] pt-6 text-[12px] text-[#94A3B8] sm:flex-row">
            <span>© 2026 BUY ME Bangladesh. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <a href="#top" aria-label="Facebook" className="hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a href="#top" aria-label="Instagram" className="hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a href="#top" aria-label="YouTube" className="hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
