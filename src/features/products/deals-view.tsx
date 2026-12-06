"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { DealFilterTab } from "@/types/product.types";
import { fetchBestDeals } from "@/services/product.api";
import { DealsHeader } from "@/features/deals/deals-header";
import { DealCard } from "./deal-card";

export function DealsView() {
  const [activeTab, setActiveTab] = useState<DealFilterTab>("todays_best");

  const { data: deals, isLoading } = useQuery({
    queryKey: ["best-deals", activeTab],
    queryFn: () => fetchBestDeals(activeTab),
  });

  return (
    <div className="flex flex-col">
      <DealsHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        notificationCount={3}
      />

      <section className="space-y-3 px-4 pt-3.5 pb-24">
        {isLoading ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Loading best deals...
          </div>
        ) : (
          deals?.map((deal) => <DealCard key={deal.id} deal={deal} />)
        )}
      </section>
    </div>
  );
}
