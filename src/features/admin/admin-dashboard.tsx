"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  YAxis,
} from "recharts";
import { BadgeDollarSign, Package, RefreshCw, Smartphone } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { ProductImage } from "@/components/ui/product-image";

const searchData = [
  { day: "Mon", textSearches: 120, imageSearches: 70 },
  { day: "Tue", textSearches: 145, imageSearches: 78 },
  { day: "Wed", textSearches: 135, imageSearches: 84 },
  { day: "Thu", textSearches: 170, imageSearches: 92 },
  { day: "Fri", textSearches: 178, imageSearches: 102 },
  { day: "Sat", textSearches: 195, imageSearches: 110 },
  { day: "Sun", textSearches: 210, imageSearches: 122 },
];

const desktopKpis = [
  { label: "Total Products", value: "14,820", tone: "text-[#172033]" },
  { label: "Total Shops", value: "18", tone: "text-[#172033]" },
  { label: "Total Users", value: "42,310", tone: "text-[#172033]" },
  { label: "Product Offers", value: "68,490", tone: "text-[#172033]" },
  { label: "Total Searches", value: "1,94,520", tone: "text-[#532CD8]" },
  { label: "Active Sources", value: "16 / 18", tone: "text-[#16A34A]" },
];

const mobileKpis = [
  { label: "Products", value: "14,820", detail: "+124", tone: "text-[#172033]" },
  { label: "Live Offers", value: "68,490", detail: "18 shops", tone: "text-[#172033]" },
  { label: "Searches", value: "1,94,520", detail: "+14.2%", tone: "text-[#532CD8]" },
  { label: "Users", value: "42,310", detail: "+310", tone: "text-[#006027]" },
];

const apiHealth = [
  { name: "Daraz Feed API", detail: "Synced 4m ago", status: "Healthy", warning: false },
  { name: "Pickaboo Partner API", detail: "Synced 6m ago", status: "Healthy", warning: false },
  { name: "Star Tech Catalog Sync", detail: "Rate limit 82%", status: "Throttled", warning: true },
];

const topProducts = [
  { product: "iPhone 15 Pro Max 256GB", searches: "4,820", shops: "6 shops", price: "৳1,48,500", image: "/images/iphone-15-pro-max.png" },
  { product: "MacBook Air M3 13-inch", searches: "3,410", shops: "5 shops", price: "৳1,29,500", image: "/images/macbook-air-m3.png" },
  { product: "Sony WH-1000XM5", searches: "2,190", shops: "7 shops", price: "৳34,900", image: "/images/sony-wh-1000xm5.png" },
];

const recentActivities = [
  { text: "Price updated for 342 Star Tech laptops", time: "3m ago" },
  { text: "128 target price alerts dispatched", time: "11m ago" },
  { text: "New shop onboarding: Ryans Computers", time: "45m ago" },
];

function SearchAnalytics() {
  return (
    <div className="h-24 w-full md:h-44">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={searchData}
          margin={{ top: 8, right: 4, bottom: 0, left: 4 }}
        >
          <CartesianGrid
            vertical={false}
            stroke="#E2E8F0"
            strokeDasharray="4 4"
          />
          <YAxis hide domain={[0, 240]} ticks={[80, 160]} />
          <Tooltip
            contentStyle={{
              border: "1px solid #E2E8F0",
              borderRadius: 8,
              fontSize: 12,
            }}
          />
          <Line
            type="monotone"
            dataKey="textSearches"
            name="Text searches"
            stroke="#6C4CF1"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="imageSearches"
            name="AI image searches"
            stroke="#16A34A"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function KpiCard({
  label,
  value,
  tone,
  detail,
}: {
  label: string;
  value: string;
  tone: string;
  detail?: string;
}) {
  return (
    <article className="rounded-lg border border-[#E2E8F0] bg-white p-3.5 md:p-4">
      <div className="flex items-center justify-between gap-1">
        <span className="text-[11px] leading-[14px] font-semibold tracking-[0.2px] text-[#475569]">
          {label}
        </span>
        {detail && (
          <span className="text-[11px] leading-[14px] font-semibold text-[#006027] tabular-nums">
            {detail}
          </span>
        )}
      </div>
      <p className={`mt-0.5 text-2xl leading-8 font-semibold tabular-nums ${tone}`}>
        {value}
      </p>
    </article>
  );
}

function ApiStatus({ warning }: { warning: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] leading-[14px] font-semibold ${
        warning
          ? "bg-[#FEF3C7] text-[#78350F]"
          : "bg-[#DCFCE7] text-[#14532D]"
      }`}
    >
      {warning ? "Throttled" : "Healthy"}
    </span>
  );
}

export function AdminDashboard() {
  const [syncComplete, setSyncComplete] = useState(false);

  return (
    <main className="flex-1 space-y-4 p-4 pb-20 md:space-y-6 md:p-6 md:pb-6">
      <section
        aria-label="Quick Actions"
        className="grid grid-cols-4 gap-2 md:hidden"
      >
        <Link
          href={`${ROUTES.ADMIN}/products`}
          className="flex flex-col items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white p-2.5 hover:border-[#532CD8]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F1FF] text-[#3B1FA8]">
            <Package className="h-4 w-4" />
          </span>
          <span className="whitespace-nowrap text-[11px] leading-[14px] font-semibold text-[#172033]">
            Products
          </span>
        </Link>
        <Link
          href={`${ROUTES.ADMIN}/product-offers`}
          className="flex flex-col items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white p-2.5 hover:border-[#532CD8]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DCFCE7] text-[#14532D]">
            <BadgeDollarSign className="h-4 w-4" />
          </span>
          <span className="whitespace-nowrap text-[11px] leading-[14px] font-semibold text-[#172033]">
            Offers
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setSyncComplete((complete) => !complete)}
          className="flex flex-col items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white p-2.5 hover:border-[#532CD8]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#172033]">
            <RefreshCw className="h-4 w-4" />
          </span>
          <span className="whitespace-nowrap text-[11px] leading-[14px] font-semibold text-[#172033]">
            {syncComplete ? "Synced" : "Sync All"}
          </span>
        </button>
        <Link
          href={ROUTES.HOME}
          className="flex flex-col items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white p-2.5 hover:border-[#532CD8]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#172033]">
            <Smartphone className="h-4 w-4" />
          </span>
          <span className="whitespace-nowrap text-[11px] leading-[14px] font-semibold text-[#172033]">
            User App
          </span>
        </Link>
      </section>

      <section
        aria-label="Key metrics"
        className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-4 xl:grid-cols-6"
      >
        {mobileKpis.map((kpi) => (
          <div className="md:hidden" key={kpi.label}>
            <KpiCard {...kpi} />
          </div>
        ))}
        {desktopKpis.map((kpi) => (
          <div className="hidden md:block" key={kpi.label}>
            <KpiCard {...kpi} />
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
        <article className="rounded-lg border border-[#E2E8F0] bg-white p-4 md:p-5 lg:col-span-8">
          <div className="mb-2 flex items-center justify-between gap-2 md:mb-4">
            <div>
              <h2 className="text-sm leading-5 font-semibold text-[#172033] md:text-base md:leading-[22px]">
                <span className="md:hidden">Search Analytics (7d)</span>
                <span className="hidden md:inline">
                  Product Search Analytics (7 Days)
                </span>
              </h2>
              <p className="text-xs leading-4 text-[#475569]">
                <span className="md:hidden">Text vs. AI Image Search</span>
                <span className="hidden md:inline">
                Text searches vs. AI image searches across Bangladesh
                </span>
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D] tabular-nums md:rounded-none md:bg-transparent md:px-0 md:py-0 md:text-xs md:leading-4 md:text-[#006027]">
              <span className="md:hidden">+14.2%</span>
              <span className="hidden md:inline">+14.2% vs last week</span>
            </span>
          </div>
          <SearchAnalytics />
        </article>

        <article className="hidden flex-col gap-3 rounded-lg border border-[#E2E8F0] bg-white p-4 md:flex md:gap-4 md:p-5 lg:col-span-4">
          <h2 className="text-sm leading-5 font-semibold text-[#172033] md:text-base md:leading-[22px]">
            API Health Overview
          </h2>
          <div className="flex flex-col gap-2 md:gap-3">
            {apiHealth.map((api) => (
              <div
                key={api.name}
                className="flex items-center justify-between gap-2 rounded-md bg-[#F8FAFC] p-2.5 md:p-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs leading-4 font-medium text-[#172033] md:text-sm md:leading-5 md:font-semibold">
                    {api.name}
                  </p>
                  <p className="text-xs leading-4 text-[#475569]">
                    {api.detail}
                  </p>
                </div>
                <ApiStatus warning={api.warning} />
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="flex flex-col gap-3 rounded-lg border border-[#E2E8F0] bg-white p-4 md:hidden">
        <div className="flex items-center justify-between">
          <h2 className="text-sm leading-5 font-semibold text-[#172033]">
            Top Searched Today
          </h2>
          <Link
            href={`${ROUTES.ADMIN}/products`}
            className="text-[11px] leading-[14px] font-semibold text-[#532CD8]"
          >
            View all
          </Link>
        </div>
        {topProducts.slice(0, 2).map((product) => (
          <div
            key={product.product}
            className="flex items-center gap-3 rounded-md bg-[#F8FAFC] p-2.5"
          >
            <ProductImage
              src={product.image}
              alt={product.product}
              width={40}
              height={40}
              className="h-10 w-10 shrink-0 rounded border border-[#E2E8F0] object-cover"
              sizes="40px"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm leading-5 font-semibold text-[#172033]">
                {product.product}
              </p>
              <p className="text-xs leading-4 text-[#475569] tabular-nums">
                {product.searches} searches · {product.shops}
              </p>
            </div>
            <span className="shrink-0 text-sm leading-5 font-semibold text-[#006027] tabular-nums">
              {product.price}
            </span>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-2.5 rounded-lg border border-[#E2E8F0] bg-white p-4 md:hidden">
        <div className="flex items-center justify-between">
          <h2 className="text-sm leading-5 font-semibold text-[#172033]">
            API &amp; Shop Sync
          </h2>
          <span className="text-xs leading-4 text-[#475569]">Auto-sync 5m</span>
        </div>
        {apiHealth.map((api) => (
          <div
            key={api.name}
            className="flex items-center justify-between gap-2 rounded-md bg-[#F8FAFC] p-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-xs leading-4 text-[#172033]">
                {api.name === "Star Tech Catalog Sync"
                  ? "Star Tech Catalog"
                  : api.name}
              </p>
              <p className="text-xs leading-4 text-[#475569]">{api.detail}</p>
            </div>
            <ApiStatus warning={api.warning} />
          </div>
        ))}
      </section>

      <section className="hidden grid-cols-1 gap-4 md:grid md:gap-6 lg:grid-cols-12">
        <article className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
            <h2 className="text-base leading-[22px] font-semibold text-[#172033]">
              Top Searched Products
            </h2>
            <span className="text-xs leading-4 text-[#475569]">Last 24 hours</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
                <tr>
                  <th className="px-4 py-3 text-xs leading-4 font-medium text-[#475569]">
                    Product
                  </th>
                  <th className="px-4 py-3 text-xs leading-4 font-medium text-[#475569]">
                    Searches
                  </th>
                  <th className="px-4 py-3 text-xs leading-4 font-medium text-[#475569]">
                    Lowest Offer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {topProducts.map((product) => (
                  <tr key={product.product}>
                    <td className="px-4 py-3 text-sm leading-5 text-[#172033]">
                      {product.product}
                    </td>
                    <td className="px-4 py-3 text-sm leading-5 text-[#172033] tabular-nums">
                      {product.searches}
                    </td>
                    <td className="px-4 py-3 text-sm leading-5 font-semibold text-[#16A34A] tabular-nums">
                      {product.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="rounded-lg border border-[#E2E8F0] bg-white p-5 lg:col-span-5">
          <h2 className="mb-4 text-base leading-[22px] font-semibold text-[#172033]">
            Recent Activities
          </h2>
          <ul className="flex flex-col gap-3 text-xs leading-4">
            {recentActivities.map((activity, index) => (
              <li
                key={activity.text}
                className={`flex items-start justify-between gap-2 ${
                  index < recentActivities.length - 1
                    ? "border-b border-[#E2E8F0] pb-3"
                    : ""
                }`}
              >
                <span className="text-[#172033]">{activity.text}</span>
                <span className="shrink-0 text-[#475569]">{activity.time}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
