"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchProductBySlug } from "@/services/product.api";
import { formatBDTPrice } from "@/lib/format-price";
import { useAppBack } from "@/hooks/use-app-back";
import { ROUTES } from "@/constants/routes";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { DesktopNavbar } from "@/components/layout/desktop-navbar";
import { DesktopFooter } from "./desktop-footer";

interface ProductDetailsViewProps {
  slug: string;
}

export function ProductDetailsView({ slug }: ProductDetailsViewProps) {
  const goBack = useAppBack(ROUTES.SEARCH);

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product-details", slug],
    queryFn: () => fetchProductBySlug(slug),
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-slate-500">
        Loading product comparison...
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <p className="text-base font-bold text-slate-900">Product not found</p>
        <p className="mt-1 text-xs text-slate-500">
          We could not find comparison offers for &ldquo;{slug}&rdquo;.
        </p>
        <button
          type="button"
          onClick={goBack}
          className="mt-4 rounded-lg bg-[#5B21B6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#4C1D95]"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#F8FAFC] flex flex-col">
      <DesktopNavbar activeNav="none" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-[32px]">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-[#475569]">
          <Link
            href={ROUTES.HOME}
            className="hover:text-[#532CD8] transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-[#64748B]" />
          <Link
            href={ROUTES.SEARCH}
            className="hover:text-[#532CD8] transition-colors"
          >
            Smartphones
          </Link>
          <ChevronRight className="w-4 h-4 text-[#64748B]" />
          <span className="text-[#172033] font-medium">
            {product.fullTitle}
          </span>
        </nav>

        {/* Top Product Overview */}
        <section className="rounded-lg border border-[#E2E8F0] bg-white p-6 grid grid-cols-1 lg:grid-cols-12 gap-[24px] items-start">
          <div className="lg:col-span-5 flex flex-col gap-[8px]">
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6 flex items-center justify-center">
              <img
                src={product.image}
                alt={product.fullTitle}
                className="max-w-full max-h-[320px] object-contain"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-[24px]">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[#532CD8] font-label text-label-md">
                    {product.brand} • {product.model}
                  </p>
                  <h1 className="mt-1 text-[#172033] font-headline text-headline-lg-mobile sm:text-headline-lg tracking-tight">
                    {product.fullTitle}
                  </h1>
                </div>
                <button
                  type="button"
                  aria-label="Save to wishlist"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E2E8F0] bg-white text-[#172033] hover:text-[#532CD8] shrink-0"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5"
                  >
                    <path d="M19 21c-2-2-6-2-8 0" />
                    <path d="M19 21c-2-2-6-2-8 0" />
                    <path d="M5.5 5.5A2.5 2.5 0 0 1 8 3c2.1 0 4 1.2 5.3 3" />
                  </svg>
                </button>
              </div>

              {/* Key Specifications */}
              <div className="mt-[24px] grid grid-cols-2 sm:grid-cols-4 gap-[8px]">
                <div className="rounded-md bg-[#F8FAFC] p-3">
                  <p className="text-[11px] font-medium text-[#475569] block">Display</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#172033]">6.7&quot; Super Retina</p>
                </div>
                <div className="rounded-md bg-[#F8FAFC] p-3">
                  <p className="text-[11px] font-medium text-[#475569] block">Chipset</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#172033]">Apple A17 Pro</p>
                </div>
                <div className="rounded-md bg-[#F8FAFC] p-3">
                  <p className="text-[11px] font-medium text-[#475569] block">Storage</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#172033]">256 GB</p>
                </div>
                <div className="rounded-md bg-[#F8FAFC] p-3">
                  <p className="text-[11px] font-medium text-[#475569] block">Camera</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#172033]">48MP + 5x Zoom</p>
                </div>
              </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[16px] pt-4 border-t border-[#E2E8F0]">
              <div className="rounded-md bg-[#DCFCE7] p-4">
                <p className="text-[11px] font-medium text-[#14532D] block">Lowest Total Price</p>
                <p className="mt-1 text-[#172033] font-headline text-headline-md tabular-nums">
                  ৳1,48,500
                </p>
                <p className="text-sm text-[#14532D]">at Pickaboo (Free Delivery)</p>
              </div>
              <div className="rounded-md bg-[#F8FAFC] p-4">
                <p className="text-[11px] font-medium text-[#475569] block">Highest Total Price</p>
                <p className="mt-1 text-[#172033] font-headline text-headline-md tabular-nums">
                  ৳1,56,120
                </p>
                <p className="text-sm text-[#475569]">across 6 tracked stores</p>
              </div>
              <div className="rounded-md bg-[#F4F1FF] p-4">
                <p className="text-[11px] font-medium text-[#3B1FA8] block">Potential Savings</p>
                <p className="mt-1 text-[#532CD8] font-headline text-headline-md tabular-nums">
                  ৳7,620
                </p>
                <p className="text-sm text-[#3B1FA8]">by choosing cheapest offer</p>
              </div>
            </div>
          </div>
        </section>

        {/* Price Comparison Table */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-[#172033] font-headline text-headline-md">
                Compare Store Offers
              </h2>
              <p className="text-sm text-[#475569]">
                Sorted from lowest to highest Total Price (Product Price + Delivery Charge)
              </p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white text-[#172033] font-label text-label-md hover:bg-[#F8FAFC] self-start"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-[#532CD8]"
              >
                <path d="M18 3v6a6 6 0 0 1-6 6c0 1-.2.19-.29.29L8 13" />
                <path d="M13 21v-6a6 6 0 0 0 6-6c0-1 .2-.19.29-.29L16 9" />
                <line x1="9" x2="9" y1="9" y2="21" />
              </svg>
              <span>Set Target Price Alert</span>
            </button>
          </div>

          <div className="w-full overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left text-[12px] font-medium text-[#475569]">
                    Store
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-[12px] font-medium text-[#475569]">
                    Product Price
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-[12px] font-medium text-[#475569]">
                    Delivery Charge
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-[12px] font-medium text-[#475569]">
                    Total Price
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-[12px] font-medium text-[#475569]">
                    Availability
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left text-[12px] font-medium text-[#475569]">
                    Updated
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right text-[12px] font-medium text-[#475569]">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {product.offers.map((offer, index) => (
                  <tr
                    key={offer.id}
                    className={offer.isBestPrice ? "bg-[#DCFCE7]/60" : ""}
                  >
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={
                            "w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-sm text-[#475569]" +
                            (offer.isBestPrice
                              ? " border border-[#E2E8F0] bg-white"
                              : " border border-[#E2E8F0] bg-[#F8FAFC]")
                          }
                        >
                          {offer.storeName.charAt(0)}
                        </span>
                        <div>
                          <span className="text-sm font-semibold text-[#172033] block">
                            {offer.storeName}
                          </span>
                          {offer.isBestPrice && (
                            <span className="whitespace-nowrap inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#14532D] font-label text-label-sm mt-0.5">
                              BEST PRICE
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm tabular-nums text-[#172033]">
                      {formatBDTPrice(offer.itemPrice)}
                    </td>
                    <td className="px-4 py-4 text-sm tabular-nums text-[#475569]">
                      {offer.deliveryCharge === 0
                        ? "৳0 (Free)"
                        : formatBDTPrice(offer.deliveryCharge)}
                    </td>
                    <td
                      className={
                        "px-4 py-4 tabular-nums" +
                        (offer.isBestPrice
                          ? " text-[#14532D] font-semibold text-title-lg"
                          : " text-[#172033] font-semibold text-title-md")
                      }
                    >
                      {formatBDTPrice(offer.totalPrice)}
                    </td>
                    <td className="px-4 py-4 text-sm text-[#475569]">
                      {offer.inStock ? "In Stock" : "Out of Stock"}
                    </td>
                    <td className="px-4 py-4 text-sm text-[#475569]">
                      {index === 0 ? "8 mins ago" : index === 1 ? "15 mins ago" : index === 2 ? "22 mins ago" : "1 hr ago"}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <a
                        href={offer.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={
                          "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold" +
                          (offer.isBestPrice
                            ? " bg-[#532CD8] text-white hover:bg-[#4C1D95]"
                            : " border border-[#E2E8F0] bg-white text-[#172033] hover:bg-[#F8FAFC]")
                        }
                      >
                        <span>Visit Store</span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="w-3.5 h-3.5"
                        >
                          <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" />
                          <polyline points="18 6 21 9 18 12" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Price History Chart + Similar Products */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-[24px]">
          <div className="lg:col-span-7 rounded-lg border border-[#E2E8F0] bg-white p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-[#172033] font-title text-title-lg">90-Day Price History</h2>
                <p className="text-sm text-[#475569]">
                  Lowest tracked total price over the last 3 months
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#475569]">Sep – Dec 2026</span>
            </div>
            <svg
              viewBox="0 0 600 180"
              className="w-full h-44"
              role="img"
              aria-label="90-day price history chart"
            >
              <line
                x1="0"
                y1="30"
                x2="600"
                y2="30"
                stroke="#E2E8F0"
                strokeDasharray="4 4"
              />
              <line
                x1="0"
                y1="90"
                x2="600"
                y2="90"
                stroke="#E2E8F0"
                strokeDasharray="4 4"
              />
              <line
                x1="0"
                y1="150"
                x2="600"
                y2="150"
                stroke="#E2E8F0"
                strokeDasharray="4 4"
              />
              <polyline
                fill="none"
                stroke="#6C4CF1"
                strokeWidth="3"
                points="20,45 120,52 220,38 320,75 420,95 520,118 580,132"
              />
              <circle cx="580" cy="132" r="5" fill="#16A34A" />
            </svg>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-[#E2E8F0] bg-white p-6 flex flex-col gap-[16px]">
            <h2 className="text-[#172033] font-title text-title-lg">
              Similar Products
            </h2>
            <a
              href={ROUTES.PRODUCT_DETAILS(product.slug)}
              className="flex items-center gap-3 p-3 rounded-md border border-[#E2E8F0] hover:border-[#532CD8] transition-colors duration-150"
            >
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrC9-l2fnSQOjYopOd5ykjg7irjsdsLoKC8C-WQLKZ93hGxa6dBlDZaO7C0ovARQ_jwQcby7hsau8qpLtTywlQUgnxl2A9bx1pLwLwE9fnQykF1_ENB6CkyXsHn74kbiFTcCHA1SOOlnvHdHbpkG8ufOcv8bLKsstRA08dNNpJWt4E9TfHNxijrE42qP4LoXFzYGgq0MOBDiC904aQp72jZ5JUIpDo1ZypSbrDCHcebhmdWOYxxtyCdB6JKCHdE"
                alt="Samsung Galaxy S24 Ultra"
                className="w-14 h-14 object-contain rounded-lg bg-[#F8FAFC] p-1"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#172033]">
                  Samsung Galaxy S24 Ultra
                </p>
                <p className="text-sm text-[#006027] tabular-nums">
                  From ৳1,24,000 • 4 stores
                </p>
              </div>
            </a>
            <a
              href={ROUTES.PRODUCT_DETAILS(product.slug)}
              className="mt-3 flex items-center gap-3 p-3 rounded-md border border-[#E2E8F0] hover:border-[#532CD8] transition-colors duration-150"
            >
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrBuDHVq10FLZUO33N0lPGkzBEnIG6Dgxr8hCWFjO8kPtXc7VD3IZkkE3JCXp1e3_51PnKPwcsBvEfemDiREAqianZ0baEV6xakExlO7PyQJUBcy_dqxvDvC7giTVUXvASFJx8mNbBeIhqbRmffSjbFzmip5Q-XqMyBBJXkQwdX0AtB5C06gedSgxv1UDlBfHFM8LT-1h2yRrg5l4Xeo60vqDEQVvKDV5KevK8K_GaG21b52seQRED9O0R8"
                alt="Apple iPad Air M2"
                className="w-14 h-14 object-contain rounded-lg bg-[#F8FAFC] p-1"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[#172033]">
                  Apple iPad Air M2 11-inch
                </p>
                <p className="text-sm text-[#006027] tabular-nums">
                  From ৳74,500 • 5 stores
                </p>
              </div>
            </a>
          </div>
        </section>
      </main>

      <DesktopFooter />
    </div>
  );
}
