"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTrackedProducts } from "@/services/product.api";
import { PriceTrackerHeader } from "./price-tracker-header";
import { TrackedProductCard } from "./tracked-product-card";

export function PriceTrackerView() {
  const { data, isLoading } = useQuery({
    queryKey: ["tracked-products"],
    queryFn: fetchTrackedProducts,
  });

  const [targetPrices, setTargetPrices] = useState<Record<string, number>>({});
  const items = data?.map((item) => ({
    ...item,
    targetPrice: targetPrices[item.id] ?? item.targetPrice,
  }));

  const handleUpdateTarget = (id: string, newTarget: number) => {
    setTargetPrices((prev) => ({ ...prev, [id]: newTarget }));
  };

  return (
    <div className="flex flex-col">
      <PriceTrackerHeader alertCount={3} />

      <section className="space-y-3.5 px-4 pt-4 pb-24">
        {isLoading ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Loading price tracker...
          </div>
        ) : (
          items?.map((item) => (
            <TrackedProductCard
              key={item.id}
              item={item}
              onUpdateTarget={handleUpdateTarget}
            />
          ))
        )}
      </section>
    </div>
  );
}
