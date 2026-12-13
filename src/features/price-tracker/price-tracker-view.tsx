"use client";

import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchTrackedProducts,
  fetchUnreadNotificationCount,
  untrackProduct,
  updateTrackedTargetPrice,
} from "@/services/product.api";
import { useAuthStore } from "@/stores/auth.store";
import { ROUTES } from "@/constants/routes";
import { DesktopPriceTrackerHeader } from "./desktop-price-tracker-header";
import { PriceTrackerHeader } from "./price-tracker-header";
import { TrackedProductCard } from "./tracked-product-card";

export function PriceTrackerView() {
  const queryClient = useQueryClient();
  const { accessToken, hasHydrated } = useAuthStore();

  const { data: items = [], isLoading } = useQuery({
    queryKey: ["tracked-products"],
    queryFn: fetchTrackedProducts,
    enabled: Boolean(accessToken),
  });

  const { data: unreadCount = 0 } = useQuery({
    queryKey: ["notifications-unread-count"],
    queryFn: fetchUnreadNotificationCount,
    enabled: Boolean(accessToken),
  });

  const updateTargetMutation = useMutation({
    mutationFn: ({
      productId,
      targetPrice,
    }: {
      productId: string;
      targetPrice: number;
    }) => updateTrackedTargetPrice(productId, targetPrice),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["tracked-products"] });
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
      void queryClient.invalidateQueries({
        queryKey: ["notifications-unread-count"],
      });
    },
  });

  const removeMutation = useMutation({
    mutationFn: untrackProduct,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["tracked-products"] });
    },
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#172033] md:min-h-[1024px]">
      <div className="md:hidden">
        <PriceTrackerHeader alertCount={unreadCount} />
      </div>
      <div className="hidden md:block">
        <DesktopPriceTrackerHeader />
      </div>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 py-4 pb-24 sm:px-6 md:gap-6 md:py-8 md:pb-8 lg:px-8">
        <div className="hidden md:block">
          <h1 className="text-[32px] leading-[40px] font-bold tracking-[-0.6px] text-[#172033]">
            Price Tracker Dashboard
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] text-[#475569]">
            Monitor historical lows, highs, and automated target price alerts.
          </p>
        </div>

        <section className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-6">
          {!hasHydrated ? (
            <div className="rounded-[16px] border border-[#E2E8F0] bg-white py-8 text-center text-[14px] leading-5 text-[#475569]">
              Loading price tracker...
            </div>
          ) : !accessToken ? (
            <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 text-center">
              <h2 className="text-[14px] leading-5 font-semibold text-[#172033]">
                Sign in to track product prices
              </h2>
              <p className="mt-1 text-[12px] leading-4 text-[#475569]">
                Set target prices in BDT and get alerted when any Bangladesh
                store drops below your target.
              </p>
              <Link
                href={`${ROUTES.LOGIN}?redirect=${encodeURIComponent(
                  ROUTES.PRICE_TRACKER
                )}`}
                className="mt-4 inline-flex h-9 items-center justify-center rounded-[8px] bg-[#532CD8] px-5 text-[12px] leading-4 font-semibold text-white hover:bg-[#6C4CF1]"
              >
                Sign In
              </Link>
            </div>
          ) : isLoading ? (
            <div className="rounded-[16px] border border-[#E2E8F0] bg-white py-8 text-center text-[14px] leading-5 text-[#475569]">
              Loading price tracker...
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-[16px] border border-dashed border-[#E2E8F0] bg-white py-12 text-center">
              <p className="text-[14px] leading-5 font-semibold text-[#172033]">
                No tracked products yet
              </p>
              <p className="mt-1 text-[12px] leading-4 text-[#475569]">
                Tap the Bell icon on any product comparison page to start
                tracking price drops.
              </p>
              <Link
                href={ROUTES.SEARCH}
                className="mt-3 inline-flex rounded-[8px] bg-[#532CD8] px-4 py-2 text-[12px] leading-4 font-semibold text-white hover:bg-[#6C4CF1]"
              >
                Explore Products
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <TrackedProductCard
                key={item.id}
                item={item}
                isSaving={updateTargetMutation.isPending}
                onUpdateTarget={(id, newTarget) =>
                  updateTargetMutation.mutate({
                    productId: id,
                    targetPrice: newTarget,
                  })
                }
                onRemove={(id) => removeMutation.mutate(id)}
              />
            ))
          )}
        </section>
      </main>

      <footer className="mt-auto hidden border-t border-[#E2E8F0] bg-[#172033] text-white md:block">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-[12px] leading-4 text-[#94A3B8] sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 BUY ME Bangladesh. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href={ROUTES.HOME} className="hover:text-white">
              About Buy Me
            </Link>
            <Link
              href={`${ROUTES.HOME}#how-it-works`}
              className="hover:text-white"
            >
              How It Works
            </Link>
            <Link href={ROUTES.HELP} className="hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
