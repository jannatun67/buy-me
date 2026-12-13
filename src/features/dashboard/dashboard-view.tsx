"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Bell, Heart, TrendingDown, User } from "lucide-react";
import {
  fetchTrackedProducts,
  fetchUnreadNotificationCount,
} from "@/services/product.api";
import { useAuthStore } from "@/stores/auth.store";
import { useWishlistStore } from "@/stores/wishlist.store";
import { ROUTES } from "@/constants/routes";
import { DesktopNavbar } from "@/components/layout/desktop-navbar";
import { BottomNav } from "@/components/navbar/bottom-nav";

export function DashboardView() {
  const { user, accessToken, hasHydrated } = useAuthStore();
  const savedIds = useWishlistStore((state) => state.savedIds);

  const { data: trackedItems = [], isLoading: isTrackedLoading } = useQuery({
    queryKey: ["price-tracker"],
    queryFn: fetchTrackedProducts,
    enabled: Boolean(accessToken),
  });

  const { data: unreadCount = 0, isLoading: isUnreadLoading } = useQuery({
    queryKey: ["notifications-unread-count"],
    queryFn: fetchUnreadNotificationCount,
    enabled: Boolean(accessToken),
  });

  const stats = [
    {
      label: "Saved Wishlist",
      value: String(savedIds.length),
      href: ROUTES.WISHLIST,
      icon: Heart,
    },
    {
      label: "Price Tracker",
      value: isTrackedLoading ? "..." : String(trackedItems.length),
      href: ROUTES.PRICE_TRACKER,
      icon: TrendingDown,
    },
    {
      label: "Unread Alerts",
      value: isUnreadLoading ? "..." : String(unreadCount),
      href: ROUTES.NOTIFICATIONS,
      icon: Bell,
    },
    {
      label: "Profile",
      value: user ? user.name : "Sign in",
      href: accessToken ? ROUTES.PROFILE : ROUTES.LOGIN,
      icon: User,
    },
  ];

  const greeting = user ? `Welcome back, ${user.name}` : "Your dashboard";

  return (
    <>
      {/* Mobile layout */}
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-[#F8FAFC] text-[#172033] md:hidden">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E2E8F0] bg-white px-4">
          <h1 className="text-[16px] leading-[22px] font-semibold text-[#172033]">
            Dashboard
          </h1>
          <Link
            href={ROUTES.NOTIFICATIONS}
            className="text-[12px] leading-[16px] font-medium text-[#532CD8] transition hover:underline"
          >
            Alerts ({unreadCount})
          </Link>
        </header>

        <main className="flex flex-1 flex-col gap-4 px-4 py-4 pb-24">
          {!hasHydrated ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white py-8 text-center text-sm text-slate-500">
              Loading dashboard...
            </div>
          ) : (
            <>
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  {greeting}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Your saved items, price alerts, and account shortcuts.
                </p>
              </div>

              {!accessToken && (
                <div className="rounded-2xl border border-slate-200/80 bg-white p-5 text-center">
                  <p className="text-sm font-semibold text-slate-800">
                    Sign in to sync your dashboard across devices.
                  </p>
                  <Link
                    href={`${ROUTES.LOGIN}?redirect=${encodeURIComponent(
                      ROUTES.DASHBOARD
                    )}`}
                    className="mt-3 inline-flex h-9 items-center justify-center rounded-lg bg-[#5B21B6] px-5 text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
                  >
                    Sign In
                  </Link>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <Link
                      key={stat.label}
                      href={stat.href}
                      className="rounded-2xl border border-slate-200/80 bg-white p-4"
                    >
                      <Icon className="h-5 w-5 text-[#6D28D9]" />
                      <p className="mt-3 truncate text-sm font-extrabold text-slate-900">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {stat.label}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </>
          )}
        </main>

        <BottomNav />
      </div>

      {/* Desktop layout */}
      <div className="hidden min-h-[1024px] flex-col bg-[#F8FAFC] text-[#172033] md:flex">
        <DesktopNavbar activeNav="none" />

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
          {!hasHydrated ? (
            <div className="rounded-[16px] border border-[#E2E8F0] bg-white py-8 text-center text-[14px] leading-5 text-[#475569]">
              Loading dashboard...
            </div>
          ) : (
            <>
              <div>
                <h1 className="text-[24px] leading-8 font-bold tracking-[-0.4px] text-[#172033] sm:text-[32px] sm:leading-10 sm:tracking-[-0.6px]">
                  {greeting}
                </h1>
                <p className="mt-1 text-[14px] leading-5 text-[#475569]">
                  Your saved items, price alerts, and account shortcuts.
                </p>
              </div>

              {!accessToken && (
                <div className="flex items-center justify-between gap-3 rounded-[16px] border border-[#E2E8F0] bg-white px-5 py-4">
                  <p className="text-sm font-medium text-slate-700">
                    Sign in to sync your dashboard across devices.
                  </p>
                  <Link
                    href={`${ROUTES.LOGIN}?redirect=${encodeURIComponent(
                      ROUTES.DASHBOARD
                    )}`}
                    className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-[#5B21B6] px-5 text-xs font-semibold text-white transition hover:bg-[#4C1D95]"
                  >
                    Sign In
                  </Link>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <Link
                      key={stat.label}
                      href={stat.href}
                      className="rounded-[16px] border border-[#E2E8F0] bg-white p-5 transition hover:border-[#DDD6FE]"
                    >
                      <Icon className="h-6 w-6 text-[#6D28D9]" />
                      <p className="mt-4 truncate text-lg font-extrabold text-slate-900">
                        {stat.value}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-500">
                        {stat.label}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}
