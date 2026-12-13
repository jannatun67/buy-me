"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { DealFilterTab } from "@/types/product.types";
import {
  fetchBestDeals,
} from "@/services/product.api";
import { DesktopSiteNavbar } from "@/components/layout/desktop-site-navbar";
import { DesktopFooter } from "@/features/products/desktop-footer";
import { BottomNav } from "@/components/navbar/bottom-nav";
import { DealsHeader } from "@/features/deals/deals-header";
import { ProductImage } from "@/components/ui/product-image";
import { formatBDTPrice } from "@/lib/format-price";
import { ROUTES } from "@/constants/routes";
import { DealCard } from "./deal-card";

const DEAL_TABS: { label: string; value: DealFilterTab }[] = [
  { label: "All Deals", value: "todays_best" },
  { label: "Biggest Drops", value: "biggest_drops" },
  { label: "Trending", value: "trending" },
];

export function DealsView() {
  const [activeTab, setActiveTab] = useState<DealFilterTab>("todays_best");

  const { data: deals = [], isLoading, isError } = useQuery({
    queryKey: ["best-deals", activeTab],
    queryFn: () => fetchBestDeals(activeTab),
  });

  return (
    <div className="relative flex min-h-screen flex-col bg-[#F8FAFC]">
      {/* Mobile app layout */}
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-[#F8FAFC] md:hidden">
        <DealsHeader activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="flex flex-1 flex-col gap-4 px-4 py-4 pb-24">
          {isLoading ? (
            <div className="py-8 text-center text-sm text-[#64748B]">
              Loading best deals...
            </div>
          ) : isError ? (
            <div className="rounded-lg border border-[#FEE2E2] bg-[#FEE2E2] p-4 text-center text-xs font-medium text-[#991B1B]">
              Failed to load deals from the backend API.
            </div>
          ) : deals.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#E2E8F0] bg-white py-12 text-center">
              <p className="text-sm font-semibold text-[#172033]">No deals available yet</p>
              <p className="mt-1 px-4 text-xs text-[#475569]">
                Verified store price drops will appear here once products are indexed.
              </p>
            </div>
          ) : (
            deals.map((deal) => {
              const hasOriginalPrice = deal.originalPrice > deal.currentPrice;
              return (
                <article
                  key={deal.id}
                  className="flex flex-col gap-3 rounded-[16px] border border-[#E2E8F0] bg-white p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="relative h-20 w-20 shrink-0 rounded-[12px] bg-[#F8FAFC] p-2">
                      <ProductImage
                        src={deal.image}
                        alt={deal.title}
                        fill
                        className="object-contain"
                        sizes="80px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="whitespace-nowrap rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-[#14532D]">
                          {deal.badgeText}
                        </span>
                        <span className="text-[12px] leading-[16px] text-[#475569]">
                          {deal.storeName}
                        </span>
                      </div>
                      <h2 className="mt-1.5 line-clamp-2 text-[16px] leading-[22px] font-semibold text-[#172033]">
                        {deal.title}
                      </h2>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-[18px] leading-[24px] font-semibold text-[#006027] tabular-nums">
                          {formatBDTPrice(deal.currentPrice)}
                        </span>
                        {hasOriginalPrice && (
                          <span className="text-[12px] leading-[16px] text-[#64748B] line-through tabular-nums">
                            {formatBDTPrice(deal.originalPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border-t border-[#E2E8F0] pt-2">
                    <Link
                      href={ROUTES.PRODUCT_DETAILS(deal.slug)}
                      className="inline-flex flex-1 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-white py-2 text-[12px] leading-[16px] font-medium text-[#172033]"
                    >
                      Compare {deal.storeCount} stores
                    </Link>
                    <a
                      href={deal.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] bg-[#532CD8] px-4 py-2 text-[12px] leading-[16px] font-medium text-white"
                    >
                      <span>Visit Store</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })
          )}
        </main>

        <BottomNav />
      </div>

      {/* Desktop layout */}
      <div className="hidden min-h-[1024px] flex-col md:flex">
        <DesktopSiteNavbar activeNav="deals" />

        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-[32px] px-4 py-8 sm:px-6 lg:px-8">
        {/* Deals Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-secondary md:text-[32px] md:leading-10 md:font-bold md:tracking-[-0.6px] md:text-[#172033]">
              Today&apos;s Best Deals
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1 md:text-[14px] md:leading-5 md:text-[#475569]">
              Verified price drops and lowest recorded offers across Bangladesh stores.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {DEAL_TABS.map((tab) => {
              const isActive = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setActiveTab(tab.value)}
                  className={`px-3.5 py-2 rounded-full font-label text-label-md whitespace-nowrap transition-colors duration-state-change md:text-[12px] md:leading-4 md:font-medium ${
                    isActive
                      ? "bg-light-primary text-light-on-primary md:bg-[#532CD8] md:text-white"
                      : "border border-light-outline-variant bg-light-surface text-light-on-surface md:border-[#E2E8F0] md:bg-white md:text-[#172033]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Deals Grid */}
        {isLoading ? (
          <div className="py-8 text-center text-sm text-[#64748B]">
            Loading best deals...
          </div>
        ) : isError ? (
          <div className="rounded-lg border border-[#FEE2E2] bg-[#FEE2E2] p-4 text-center text-xs font-medium text-[#991B1B]">
            Failed to load deals from the backend API.
          </div>
        ) : deals.length === 0 ? (
          <div className="rounded-lg border border-dashed border-light-outline-variant bg-white py-12 text-center">
            <p className="text-sm font-semibold text-[#172033]">
              No deals available yet
            </p>
            <p className="mt-1 text-xs text-[#475569]">
              Verified store price drops will appear here once products are
              indexed.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch md:gap-4">
            {deals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
        )}
      </main>

        <DesktopFooter compact />
      </div>
    </div>
  );
}
