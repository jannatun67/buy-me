"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Bell,
  Camera,
  ChevronRight,
  Cpu,
  Heart,
  Home,
  Percent,
  Search,
  Tags,
  Upload,
  User,
} from "lucide-react";
import {
  fetchAllCategories,
  fetchBestDeals,
  fetchProductsList,
  fetchUnreadNotificationCount,
} from "@/services/product.api";
import { useAuthStore } from "@/stores/auth.store";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";
import { ROUTES } from "@/constants/routes";
import { formatBDTPrice } from "@/lib/format-price";
import { CATEGORY_ICONS } from "@/lib/category-icons";
import { ProductImage } from "@/components/ui/product-image";

export function MobileHomeView() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");

  const { user, accessToken } = useAuthStore();
  const { setSearchQuery, setPendingScanFile } = useFilterStore();
  const addHistoryQuery = useSearchHistoryStore((state) => state.addQuery);

  const { data: categories = [], isLoading: categoriesLoading } = useQuery({
    queryKey: ["all-categories"],
    queryFn: fetchAllCategories,
  });

  const { data: trendingProducts = [], isLoading: productsLoading } = useQuery({
    queryKey: ["trending-products"],
    queryFn: () => fetchProductsList({ sort: "savings", limit: 4 }),
  });

  const { data: deals = [], isLoading: dealsLoading } = useQuery({
    queryKey: ["home-best-deal"],
    queryFn: () => fetchBestDeals("biggest_drops"),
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

  const mobileCategories = categories.slice(0, 4);
  const topDeal = deals[0];
  const topDealSavings = topDeal
    ? Math.max(0, topDeal.originalPrice - topDeal.currentPrice)
    : 0;

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-[#F8FAFC] text-[#172033] md:hidden">
      {/* Mobile App Top Bar */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#E2E8F0] bg-white px-4">
        <Link href={ROUTES.HOME} className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-[12px] bg-[#532CD8] text-white">
            <Tags className="h-4 w-4" />
          </span>
          <span className="text-[16px] leading-[22px] font-semibold text-[#172033]">
            BUY ME
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11px] leading-[14px] font-semibold text-[#475569]">
            BDT ৳
          </span>

          <Link
            href={ROUTES.NOTIFICATIONS}
            aria-label="Notifications"
            className="relative flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-white text-[#172033]"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#532CD8] px-1 text-[11px] font-semibold text-white tabular-nums">
                {unreadCount}
              </span>
            )}
          </Link>

          <Link
            href={user ? ROUTES.PROFILE : ROUTES.LOGIN}
            aria-label={user ? "Account" : "Sign In"}
            className="flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-white text-[#172033]"
          >
            {user ? (
              <span className="text-[11px] font-bold text-[#532CD8]">
                {user.initials}
              </span>
            ) : (
              <User className="h-4 w-4" />
            )}
          </Link>
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-6 px-4 py-5 pb-24">
        {/* App Hero Search */}
        <section className="flex flex-col gap-4 rounded-[16px] border border-[#E2E8F0] bg-white p-4">
          <div>
            <h1 className="text-[30px] leading-[36px] font-bold tracking-[-0.5px] text-balance text-[#172033]">
              Find the Best Price. Save More.
            </h1>
            <p className="mt-1 text-[12px] leading-[16px] text-[#475569]">
              Compare 18+ Bangladesh stores including delivery.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              navigateToSearch(search);
            }}
            className="flex items-center gap-2 rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 focus-within:border-[#532CD8] focus-within:ring-2 focus-within:ring-[#F4F1FF]"
          >
            <Search className="h-4 w-4 shrink-0 text-[#64748B]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search iPhone, MacBook, Sony..."
              className="w-full border-0 bg-transparent p-0 text-[14px] leading-[20px] text-[#172033] placeholder:text-[#64748B] focus:ring-0 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Search by image"
              className="shrink-0 rounded-[4px] bg-[#F4F1FF] p-1.5 text-[#532CD8]"
            >
              <Camera className="h-4 w-4" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/*"
              className="hidden"
              onChange={handleImageUpload}
            />
          </form>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#532CD8] px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap text-white"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Upload Photo</span>
            </button>
            <button
              type="button"
              onClick={() => navigateToSearch("iPhone 15 Pro")}
              className="shrink-0 rounded-full bg-[#F1F5F9] px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap text-[#172033]"
            >
              iPhone 15 Pro
            </button>
            <button
              type="button"
              onClick={() => navigateToSearch("MacBook M3")}
              className="shrink-0 rounded-full bg-[#F1F5F9] px-3 py-1.5 text-[11px] font-semibold whitespace-nowrap text-[#172033]"
            >
              MacBook M3
            </button>
          </div>
        </section>

        {/* Categories Horizontal Strip */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[16px] leading-[22px] font-semibold text-[#172033]">
              Categories
            </h2>
            <Link
              href={ROUTES.CATEGORIES}
              className="text-[12px] font-medium text-[#532CD8]"
            >
              See all
            </Link>
          </div>

          {categoriesLoading ? (
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-20 animate-pulse rounded-[12px] border border-[#E2E8F0] bg-slate-200/70"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {mobileCategories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.iconKey] ?? Cpu;
                return (
                  <Link
                    key={cat.id}
                    href={ROUTES.CATEGORY_DETAILS(cat.slug)}
                    className="flex flex-col items-center gap-1.5 rounded-[12px] border border-[#E2E8F0] bg-white p-2.5 text-center"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-[#F4F1FF] text-[#532CD8]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="line-clamp-1 text-[11px] font-semibold text-[#172033]">
                      {cat.name}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        {/* Trending Products (2-col App Grid) */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-[16px] leading-[22px] font-semibold text-[#172033]">
              Trending Now
            </h2>
            <Link
              href="/trending"
              className="text-[12px] font-medium text-[#532CD8]"
            >
              View all
            </Link>
          </div>

          {productsLoading ? (
            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-60 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 items-stretch gap-2">
              {trendingProducts.map((product) => (
                <article
                  key={product.id}
                  className="flex h-full flex-col justify-between gap-2 rounded-[16px] border border-[#E2E8F0] bg-white p-3"
                >
                  <div>
                    <div className="mb-2 rounded-[12px] bg-[#F8FAFC] p-2">
                      <span className="mb-1 inline-flex rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-[#14532D]">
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
                    <h3 className="line-clamp-1 text-[14px] leading-[20px] font-semibold text-[#172033]">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-[16px] leading-[22px] font-semibold text-[#006027] tabular-nums">
                      {formatBDTPrice(product.price)}
                    </p>
                    <span className="text-[12px] text-[#475569]">
                      {product.storeCount} stores
                    </span>
                  </div>
                  <Link
                    href={ROUTES.PRODUCT_DETAILS(product.slug)}
                    className="inline-flex w-full items-center justify-center rounded-[8px] bg-[#532CD8] py-2 text-[11px] font-semibold text-white"
                  >
                    Compare
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Today's Best Deal Banner */}
        {dealsLoading ? (
          <div className="h-24 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70" />
        ) : topDeal ? (
          <section className="flex items-center gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-4">
            <div className="relative h-16 w-16 shrink-0 rounded-[12px] bg-[#F8FAFC] p-1.5">
              <ProductImage
                src={topDeal.image}
                alt={topDeal.title}
                fill
                className="object-contain p-1"
                sizes="64px"
              />
            </div>

            <div className="min-w-0 flex-1">
              <span className="inline-flex rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-semibold text-[#14532D]">
                {topDealSavings > 0
                  ? `Save ${formatBDTPrice(topDealSavings)}`
                  : topDeal.badgeText}
              </span>
              <h3 className="mt-1 truncate text-[14px] leading-[20px] font-semibold text-[#172033]">
                {topDeal.title}
              </h3>
              <p className="text-[16px] leading-[22px] font-semibold text-[#006027] tabular-nums">
                {formatBDTPrice(topDeal.currentPrice)}
              </p>
            </div>

            <Link
              href={ROUTES.PRODUCT_DETAILS(topDeal.slug)}
              aria-label="View deal"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#F4F1FF] text-[#532CD8]"
            >
              <ChevronRight className="h-5 w-5" />
            </Link>
          </section>
        ) : null}
      </main>

      {/* Bottom App Navigation Bar */}
      <nav
        aria-label="Bottom Navigation"
        className="fixed right-0 bottom-0 left-0 z-40 mx-auto grid max-w-md grid-cols-5 border-t border-[#E2E8F0] bg-white px-2 py-2"
      >
        <Link
          href={ROUTES.HOME}
          className="flex flex-col items-center gap-0.5 text-[#532CD8]"
        >
          <Home className="h-5 w-5" />
          <span className="text-[11px] font-semibold">Home</span>
        </Link>
        <Link
          href={ROUTES.SEARCH}
          className="flex flex-col items-center gap-0.5 text-[#475569]"
        >
          <Search className="h-5 w-5" />
          <span className="text-[11px] font-semibold">Search</span>
        </Link>
        <Link
          href={ROUTES.IMAGE_SEARCH}
          className="flex flex-col items-center gap-0.5 text-[#475569]"
        >
          <span className="-mt-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#532CD8] text-white shadow-sm">
            <Camera className="h-4 w-4" />
          </span>
          <span className="text-[11px] font-semibold">Scan</span>
        </Link>
        <Link
          href={ROUTES.DEALS}
          className="flex flex-col items-center gap-0.5 text-[#475569]"
        >
          <Percent className="h-5 w-5" />
          <span className="text-[11px] font-semibold">Deals</span>
        </Link>
        <Link
          href={ROUTES.WISHLIST}
          className="flex flex-col items-center gap-0.5 text-[#475569]"
        >
          <Heart className="h-5 w-5" />
          <span className="text-[11px] font-semibold">Saved</span>
        </Link>
      </nav>
    </div>
  );
}
