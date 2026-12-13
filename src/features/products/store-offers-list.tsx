"use client";

import { ExternalLink } from "lucide-react";
import { StoreOffer } from "@/types/product.types";
import { formatBDTPrice } from "@/lib/format-price";
import { cn } from "@/lib/utils";

interface StoreOffersListProps {
  offers: StoreOffer[];
}

export function StoreOffersList({ offers }: StoreOffersListProps) {
  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900">
          Compare Store Offers
        </h3>
        <span className="text-[11px] font-medium text-slate-500">
          Incl. delivery
        </span>
      </div>

      {offers.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
          No store offers available for this product yet.
        </div>
      ) : (
        <div className="space-y-2.5">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className={cn(
                "rounded-2xl border p-3.5 transition",
                offer.isBestPrice
                  ? "border-[#86EFAC] bg-[#F0FDF4]/60"
                  : "border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
              )}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {offer.storeName}
                  </span>
                  {offer.isBestPrice && (
                    <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#15803D] uppercase">
                      BEST PRICE
                    </span>
                  )}
                </div>

                <span
                  className={cn(
                    "text-[11px] font-semibold",
                    offer.inStock ? "text-[#15803D]" : "text-rose-600"
                  )}
                >
                  {offer.inStock ? "In Stock" : "Out of Stock"}
                </span>
              </div>

              <div className="mt-2 flex items-end justify-between gap-2">
                <div>
                  <p className="text-[11px] text-slate-500">
                    Item {formatBDTPrice(offer.itemPrice)} +{" "}
                    {offer.deliveryCharge === 0
                      ? "Free Delivery"
                      : `${formatBDTPrice(offer.deliveryCharge)} Delivery`}
                  </p>
                  <p className="mt-0.5 text-sm font-extrabold text-slate-900">
                    Total:{" "}
                    <span
                      className={cn(
                        offer.isBestPrice ? "text-[#15803D]" : "text-slate-900"
                      )}
                    >
                      {formatBDTPrice(offer.totalPrice)}
                    </span>
                  </p>
                </div>

                <a
                  href={offer.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "flex h-9 shrink-0 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition",
                    offer.isBestPrice
                      ? "bg-[#5B21B6] text-white hover:bg-[#4C1D95]"
                      : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
                  )}
                >
                  <span>Visit Store</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
