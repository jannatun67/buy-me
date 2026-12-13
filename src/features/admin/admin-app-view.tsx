"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Smartphone, Tags } from "lucide-react";
import { AdminLayout } from "./admin-layout";
import { ROUTES } from "@/constants/routes";

const initialFeatures = [
  {
    id: "visual-search",
    label: "AI Visual Image Search",
    description: "Camera & gallery product matching",
    enabled: true,
  },
  {
    id: "price-alerts",
    label: "Price Drop Push Alerts",
    description: "Instant alerts for tracked targets",
    enabled: true,
  },
  {
    id: "deals-banner",
    label: "Best Deals Home Banner",
    description: "Show verified flash drops on Home",
    enabled: true,
  },
  {
    id: "maintenance",
    label: "Maintenance Mode",
    description: "Pause public searches during sync",
    enabled: false,
  },
];

function PublishedBadge() {
  return (
    <span className="whitespace-nowrap rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D]">
      Published
    </span>
  );
}

export function AdminAppView() {
  const [features, setFeatures] = useState(initialFeatures);

  const toggleFeature = (id: string) => {
    setFeatures((current) =>
      current.map((feature) =>
        feature.id === id
          ? { ...feature, enabled: !feature.enabled }
          : feature,
      ),
    );
  };

  return (
    <AdminLayout
      activeSection="settings"
      mobileActiveSection="app"
      headerTitle="App Control"
      mobileHeader={
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between bg-[#172033] px-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#6C4CF1]">
              <Smartphone className="h-4 w-4" />
            </span>
            <span className="text-base leading-[22px] font-semibold">
              BUY ME App
            </span>
          </div>
          <span className="whitespace-nowrap rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] leading-[14px] font-semibold text-[#14532D] tabular-nums">
            v2.4.0 Live
          </span>
        </header>
      }
    >
      <main className="flex-1 px-4 py-4 pb-24 md:p-6">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          <section className="flex flex-col gap-3 rounded-lg border border-[#E2E8F0] bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#6C4CF1] text-white">
                  <Tags className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h1 className="text-base leading-[22px] font-semibold text-[#172033]">
                    BUY ME Mobile App
                  </h1>
                  <p className="text-xs leading-4 text-[#475569]">
                    Bangladesh · BDT (৳) · Android &amp; iOS
                  </p>
                </div>
              </div>
              <PublishedBadge />
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-[#E2E8F0] pt-2">
              <div className="rounded-md bg-[#F8FAFC] p-2.5">
                <span className="block text-[11px] leading-[14px] font-semibold text-[#475569]">
                  Active App Users
                </span>
                <span className="text-base leading-[22px] font-semibold text-[#172033] tabular-nums">
                  28,940
                </span>
              </div>
              <div className="rounded-md bg-[#F8FAFC] p-2.5">
                <span className="block text-[11px] leading-[14px] font-semibold text-[#475569]">
                  Crash-Free Rate
                </span>
                <span className="text-base leading-[22px] font-semibold text-[#006027] tabular-nums">
                  99.8%
                </span>
              </div>
            </div>

            <Link
              href={ROUTES.HOME}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#532CD8] px-4 py-2.5 text-xs leading-4 font-semibold text-white transition-colors hover:bg-[#6C4CF1]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Open User App Preview</span>
            </Link>
          </section>

          <section className="flex flex-col gap-3 rounded-lg border border-[#E2E8F0] bg-white p-4">
            <h2 className="text-sm leading-5 font-semibold text-[#172033]">
              App Feature Controls
            </h2>
            <div>
              {features.map((feature, index) => (
                <label
                  key={feature.id}
                  className={`flex items-center justify-between gap-3 py-1.5 ${
                    index < features.length - 1
                      ? "border-b border-[#E2E8F0]"
                      : ""
                  }`}
                >
                  <span>
                    <span className="block text-sm leading-5 font-semibold text-[#172033]">
                      {feature.label}
                    </span>
                    <span className="block text-xs leading-4 text-[#64748B]">
                      {feature.description}
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    aria-label={feature.label}
                    checked={feature.enabled}
                    onChange={() => toggleFeature(feature.id)}
                    className="h-5 w-5 shrink-0 rounded accent-[#532CD8] focus:ring-[#532CD8]"
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-2 rounded-lg border border-[#E2E8F0] bg-white p-4 md:col-span-2">
            <h2 className="text-sm leading-5 font-semibold text-[#172033]">
              Store Builds
            </h2>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="flex items-center justify-between gap-3 rounded-md bg-[#F8FAFC] p-2.5">
                <div>
                  <p className="text-sm leading-5 font-semibold text-[#172033]">
                    Google Play (Android)
                  </p>
                  <p className="font-mono text-[11px] leading-4 text-[#475569]">
                    v2.4.0 (Build 240)
                  </p>
                </div>
                <PublishedBadge />
              </div>
              <div className="flex items-center justify-between gap-3 rounded-md bg-[#F8FAFC] p-2.5">
                <div>
                  <p className="text-sm leading-5 font-semibold text-[#172033]">
                    App Store (iOS)
                  </p>
                  <p className="font-mono text-[11px] leading-4 text-[#475569]">
                    v2.4.0 (Build 192)
                  </p>
                </div>
                <PublishedBadge />
              </div>
            </div>
          </section>
        </div>
      </main>
    </AdminLayout>
  );
}
