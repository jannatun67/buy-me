"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ChevronRight, Cpu } from "lucide-react";
import { fetchAllCategories } from "@/services/product.api";
import { ROUTES } from "@/constants/routes";
import { CATEGORY_ICONS } from "@/lib/category-icons";
import { DesktopNavbar } from "@/components/layout/desktop-navbar";

export function DesktopCategoriesView() {
  const { data: categories = [], isLoading, isError } = useQuery({
    queryKey: ["all-categories"],
    queryFn: fetchAllCategories,
  });

  return (
    <div className="hidden min-h-screen w-full flex-col bg-[#F8FAFC] text-[#172033] md:flex">
      <DesktopNavbar activeNav="categories" searchWidthClass="max-w-md" />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-[24px] leading-[32px] font-bold tracking-[-0.4px] text-[#172033] sm:text-[32px] sm:leading-[40px] sm:tracking-[-0.6px]">
              All Categories
            </h1>
            <p className="mt-1 text-[14px] leading-[20px] font-normal text-[#475569] tabular-nums">
              Explore {categories.length || 12} product categories tracked across
              Bangladesh online stores.
            </p>
          </div>

          <Link
            href={ROUTES.SEARCH}
            className="inline-flex items-center gap-1.5 self-start rounded-[8px] border border-[#E2E8F0] bg-white px-4 py-2 text-[12px] leading-[16px] font-medium tracking-[0.1px] text-[#172033] transition-colors duration-150 hover:border-[#532CD8] hover:text-[#532CD8] sm:self-auto"
          >
            <span>Browse All Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <section className="mt-6">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-24 animate-pulse rounded-[16px] border border-[#E2E8F0] bg-slate-200/70"
                />
              ))}
            </div>
          ) : isError ? (
            <div className="rounded-[16px] border border-rose-200 bg-rose-50 p-6 text-center text-[13px] font-medium text-rose-700">
              Unable to load categories. Please make sure the backend server is
              running.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categories.map((category) => {
                const Icon = CATEGORY_ICONS[category.iconKey] ?? Cpu;
                return (
                  <Link
                    key={category.id}
                    href={ROUTES.CATEGORY_DETAILS(category.slug)}
                    className="group flex items-center justify-between gap-4 rounded-[16px] border border-[#E2E8F0] bg-white p-5 transition-colors duration-150 hover:border-[#532CD8] hover:bg-[#F4F1FF]"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#F4F1FF] text-[#532CD8] transition-colors duration-150 group-hover:bg-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-[16px] leading-[22px] font-semibold text-[#172033]">
                          {category.name}
                        </h2>
                        <p className="mt-0.5 text-[12px] leading-[16px] font-normal text-[#475569] tabular-nums">
                          {category.itemCount.toLocaleString("en-US")} items
                        </p>
                      </div>
                    </div>

                    <ChevronRight className="h-4 w-4 shrink-0 text-[#64748B] transition-colors duration-150 group-hover:text-[#532CD8]" />
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <footer className="mt-auto border-t border-[#E2E8F0] bg-[#172033] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-[12px] leading-[16px] text-[#94A3B8] sm:flex-row sm:px-6 lg:px-8">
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
            <Link href={ROUTES.HELP} className="hover:text-white">
              Contact Us
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
