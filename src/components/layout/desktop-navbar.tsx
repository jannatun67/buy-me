"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Bell,
  Camera,
  ChevronDown,
  Cpu,
  Menu,
  Search,
  Tags,
  X,
} from "lucide-react";
import {
  fetchAllCategories,
  fetchUnreadNotificationCount,
} from "@/services/product.api";
import { useAuthStore } from "@/stores/auth.store";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";
import { ROUTES } from "@/constants/routes";
import { CATEGORY_ICONS } from "@/lib/category-icons";
import { cn } from "@/lib/utils";

interface DesktopNavbarProps {
  searchWidthClass?: string;
  activeNav?:
    | "home"
    | "search"
    | "categories"
    | "deals"
    | "price-tracker"
    | "wishlist"
    | "none";
}

export function DesktopNavbar({
  searchWidthClass = "max-w-md",
  activeNav = "none",
}: DesktopNavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const { user, accessToken } = useAuthStore();
  const { searchQuery, setSearchQuery } = useFilterStore();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const addHistoryQuery = useSearchHistoryStore((state) => state.addQuery);
  const inputValue = pathname === ROUTES.SEARCH ? searchQuery : localSearch;

  const { data: categories = [] } = useQuery({
    queryKey: ["all-categories"],
    queryFn: fetchAllCategories,
  });

  const { data: unreadCount = 0 } = useQuery({
    queryKey: ["notifications-unread-count"],
    queryFn: fetchUnreadNotificationCount,
    enabled: Boolean(accessToken),
  });

  const resolvedActive =
    activeNav !== "none"
      ? activeNav
      : pathname === ROUTES.HOME
        ? "home"
        : pathname?.startsWith(ROUTES.CATEGORIES)
          ? "categories"
          : pathname?.startsWith(ROUTES.DEALS)
            ? "deals"
            : pathname?.startsWith(ROUTES.PRICE_TRACKER)
              ? "price-tracker"
              : pathname?.startsWith(ROUTES.WISHLIST)
                ? "wishlist"
                : "none";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    setSearchQuery(trimmed);
    if (trimmed) {
      addHistoryQuery(trimmed);
      router.push(`${ROUTES.SEARCH}?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push(ROUTES.SEARCH);
    }
  };

  return (
    <>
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
                className={cn(
                  "rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium transition-colors duration-150",
                  resolvedActive === "home"
                    ? "bg-[#F4F1FF] text-[#532CD8]"
                    : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#172033]"
                )}
              >
                Home
              </Link>

              <div
                className="relative"
                onMouseEnter={() => setCategoriesOpen(true)}
                onMouseLeave={() => setCategoriesOpen(false)}
              >
                <Link
                  href="/categories"
                  onClick={() => setCategoriesOpen(false)}
                  className={cn(
                    "inline-flex items-center gap-1 rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium transition-colors duration-150",
                    resolvedActive === "categories"
                      ? "bg-[#F4F1FF] text-[#532CD8]"
                      : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#172033]"
                  )}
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
                className={cn(
                  "rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium transition-colors duration-150",
                  resolvedActive === "deals"
                    ? "bg-[#F4F1FF] text-[#532CD8]"
                    : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#172033]"
                )}
              >
                Deals
              </Link>
              <Link
                href={ROUTES.PRICE_TRACKER}
                className={cn(
                  "rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium transition-colors duration-150",
                  resolvedActive === "price-tracker"
                    ? "bg-[#F4F1FF] text-[#532CD8]"
                    : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#172033]"
                )}
              >
                Price Tracker
              </Link>
              <Link
                href={ROUTES.WISHLIST}
                className={cn(
                  "rounded-[8px] px-3 py-2 text-[14px] leading-[20px] font-medium transition-colors duration-150",
                  resolvedActive === "wishlist"
                    ? "bg-[#F4F1FF] text-[#532CD8]"
                    : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#172033]"
                )}
              >
                Wishlist
              </Link>
            </nav>
          </div>

          <form
            onSubmit={handleSubmit}
            className={cn("hidden flex-1 md:flex", searchWidthClass)}
          >
            <div className="relative flex w-full items-center">
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#64748B]" />
              <input
                type="search"
                value={inputValue}
                onChange={(e) => {
                  setLocalSearch(e.target.value);
                  if (pathname === ROUTES.SEARCH) {
                    setSearchQuery(e.target.value);
                  }
                }}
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
                className={cn(
                  "rounded-[8px] px-3 py-2.5 text-[14px] font-medium",
                  pathname === ROUTES.HOME
                    ? "bg-[#F4F1FF] text-[#532CD8]"
                    : "text-[#172033]"
                )}
              >
                Home
              </Link>
              <Link
                href={ROUTES.SEARCH}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  "rounded-[8px] px-3 py-2.5 text-[14px] font-medium",
                  pathname === ROUTES.SEARCH
                    ? "bg-[#F4F1FF] text-[#532CD8]"
                    : "text-[#172033]"
                )}
              >
                Search Results
              </Link>
              <Link
                href={ROUTES.CATEGORIES}
                onClick={() => setDrawerOpen(false)}
                className={cn(
                  "rounded-[8px] px-3 py-2.5 text-[14px] font-medium",
                  pathname?.startsWith(ROUTES.CATEGORIES)
                    ? "bg-[#F4F1FF] text-[#532CD8]"
                    : "text-[#172033]"
                )}
              >
                Categories
              </Link>
              <Link
                href={ROUTES.IMAGE_SEARCH}
                onClick={() => setDrawerOpen(false)}
                className="rounded-[8px] px-3 py-2.5 text-[14px] font-medium text-[#172033]"
              >
                Image Search
              </Link>
              <Link
                href={ROUTES.DEALS}
                onClick={() => setDrawerOpen(false)}
                className="rounded-[8px] px-3 py-2.5 text-[14px] font-medium text-[#172033]"
              >
                Deals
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
    </>
  );
}
