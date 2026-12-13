"use client";

import { useState } from "react";
import { AdminLayout } from "./admin-layout";
import { formatBDTPrice } from "@/lib/format-price";

type Timeframe = "Last 30 Days" | "Last 7 Days" | "Last 90 Days";
type PriceChange = {
  id: string;
  product: string;
  shop: string;
  previous: number;
  current: number;
  delta: string;
  change: "drop" | "spike";
  recorded: string;
};

const chartSeries: Record<
  Timeframe,
  { purple: string; green: string; label: string }
> = {
  "Last 30 Days": {
    purple: "20,45 140,52 260,48 380,68 500,60 620,64",
    green: "20,60 140,72 260,88 380,82 500,110 620,124",
    label: "30 days",
  },
  "Last 7 Days": {
    purple: "20,38 140,48 260,44 380,60 500,52 620,58",
    green: "20,54 140,68 260,82 380,78 500,102 620,116",
    label: "7 days",
  },
  "Last 90 Days": {
    purple: "20,32 140,42 260,54 380,48 500,68 620,76",
    green: "20,52 140,62 260,80 380,94 500,116 620,132",
    label: "90 days",
  },
};

const priceChanges: PriceChange[] = [
  {
    id: "iphone-pickaboo-drop",
    product: "iPhone 15 Pro Max 256GB",
    shop: "Pickaboo",
    previous: 154900,
    current: 148500,
    delta: "-4.1% Drop",
    change: "drop",
    recorded: "12m ago",
  },
  {
    id: "macbook-startech-drop",
    product: "MacBook Air M3 13-inch",
    shop: "Star Tech",
    previous: 134000,
    current: 129500,
    delta: "-3.4% Drop",
    change: "drop",
    recorded: "38m ago",
  },
  {
    id: "sony-gadgetgear-spike",
    product: "Sony WH-1000XM5",
    shop: "Gadget & Gear",
    previous: 34900,
    current: 35400,
    delta: "+1.4% Spike",
    change: "spike",
    recorded: "2h ago",
  },
];

export function AdminPriceHistoryView() {
  const [timeframe, setTimeframe] = useState<Timeframe>("Last 30 Days");
  const series = chartSeries[timeframe];

  return (
    <AdminLayout
      activeSection="price-history"
      headerTitle="Price History & Anomaly Logs"
      desktopHeader={
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <h1 className="text-lg leading-6 font-semibold text-[#172033]">
              Price History &amp; Anomaly Logs
            </h1>
            <span className="hidden whitespace-nowrap rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D] tabular-nums sm:inline-flex">
              2,410 Changes Today
            </span>
          </div>
          <select
            aria-label="Timeframe"
            value={timeframe}
            onChange={(event) => setTimeframe(event.target.value as Timeframe)}
            className="shrink-0 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs leading-4 font-medium text-[#172033] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#532CD8]"
          >
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>Last 90 Days</option>
          </select>
        </header>
      }
    >
      <main className="flex flex-1 flex-col gap-6 p-4 pb-24 sm:p-6 md:pb-6">
        <section
          aria-label="Price trend chart"
          className="rounded-lg border border-[#E2E8F0] bg-white p-5"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
                iPhone 15 Pro Max 256GB — Multi-Shop Price Trend
              </h2>
              <p className="mt-1 text-xs leading-4 text-[#64748B]">
                Comparing Pickaboo (Green) vs Daraz Mall (Purple) over{" "}
                {series.label}
              </p>
            </div>
            <span className="whitespace-nowrap text-xs leading-4 font-medium text-[#006027] tabular-nums">
              Lowest: {formatBDTPrice(148500)} (-{formatBDTPrice(6400)})
            </span>
          </div>
          <svg
            viewBox="0 0 640 170"
            className="h-44 w-full"
            role="img"
            aria-label={`${series.label} price history chart`}
            preserveAspectRatio="none"
          >
            <line
              x1="0"
              y1="35"
              x2="640"
              y2="35"
              stroke="#E2E8F0"
              strokeDasharray="4 4"
            />
            <line
              x1="0"
              y1="90"
              x2="640"
              y2="90"
              stroke="#E2E8F0"
              strokeDasharray="4 4"
            />
            <line
              x1="0"
              y1="145"
              x2="640"
              y2="145"
              stroke="#E2E8F0"
            />
            <polyline
              fill="none"
              stroke="#6C4CF1"
              strokeWidth="2.5"
              points={series.purple}
            />
            <polyline
              fill="none"
              stroke="#16A34A"
              strokeWidth="3"
              points={series.green}
            />
          </svg>
        </section>

        <section className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white">
          <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] px-5 py-4">
            <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
              Recent Price Drops &amp; Spikes
            </h2>
            <span className="hidden text-xs leading-4 text-[#64748B] sm:inline">
              Auto-verified via feeds
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <tr>
                  {[
                    "Product",
                    "Shop",
                    "Previous",
                    "New Price",
                    "Delta",
                    "Recorded",
                  ].map((heading) => (
                    <th
                      key={heading}
                      scope="col"
                      className="px-4 py-3 text-xs leading-4 font-semibold text-[#475569]"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {priceChanges.map((change) => (
                  <tr key={change.id}>
                    <td className="px-4 py-3 text-sm leading-5 font-semibold text-[#172033]">
                      {change.product}
                    </td>
                    <td className="px-4 py-3 text-sm leading-5 text-[#172033]">
                      {change.shop}
                    </td>
                    <td className="px-4 py-3 text-sm leading-5 text-[#64748B] tabular-nums">
                      {formatBDTPrice(change.previous)}
                    </td>
                    <td
                      className={`px-4 py-3 text-sm leading-5 font-semibold tabular-nums ${
                        change.change === "drop"
                          ? "text-[#006027]"
                          : "text-[#172033]"
                      }`}
                    >
                      {formatBDTPrice(change.current)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold tabular-nums ${
                          change.change === "drop"
                            ? "bg-[#DCFCE7] text-[#14532D]"
                            : "bg-[#FEF3C7] text-[#78350F]"
                        }`}
                      >
                        {change.delta}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs leading-4 text-[#64748B]">
                      {change.recorded}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </AdminLayout>
  );
}
