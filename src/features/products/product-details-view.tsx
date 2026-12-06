"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProductBySlug } from "@/services/product.api";
import { ProductDetailsHeader } from "./product-details-header";
import { ProductHeroCard } from "./product-hero-card";
import { StoreOffersList } from "./store-offers-list";
import { PriceHistoryChart } from "@/components/charts/price-history-chart";
import { StickyBestDealBar } from "./sticky-best-deal-bar";

interface ProductDetailsViewProps {
  slug: string;
}

export function ProductDetailsView({ slug }: ProductDetailsViewProps) {
  const { data: product, isLoading } = useQuery({
    queryKey: ["product-details", slug],
    queryFn: () => fetchProductBySlug(slug),
  });

  if (isLoading || !product) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Loading product comparison...
      </div>
    );
  }

  const bestOffer =
    product.offers.find((o) => o.isBestPrice) ?? product.offers[0];

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] pb-24">
      <ProductDetailsHeader productId={product.id} title={product.title} />

      <div className="space-y-4 px-4 pt-3">
        <ProductHeroCard product={product} />
        <StoreOffersList offers={product.offers} />
        <PriceHistoryChart
          rangeLabel={product.priceHistoryRange}
          data={product.priceHistory}
        />
      </div>

      <StickyBestDealBar bestOffer={bestOffer} />
    </div>
  );
}
