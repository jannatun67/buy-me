"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface DetectedProductCardProps {
  confidence: number;
  productName: string;
  brand: string;
  model: string;
  onProductNameChange: (value: string) => void;
  onSearchProduct: () => void;
}

export function DetectedProductCard({
  confidence,
  productName,
  brand,
  model,
  onProductNameChange,
  onSearchProduct,
}: DetectedProductCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Card Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold text-slate-900">Detected Product</h2>
        <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803D]">
          {confidence}% Match
        </span>
      </div>

      {/* Editable Product Name */}
      <div className="mt-3">
        <label
          htmlFor="detected-product-name"
          className="mb-1.5 block text-[11px] font-medium text-slate-500"
        >
          Edit product name if needed
        </label>
        <Input
          id="detected-product-name"
          type="text"
          value={productName}
          onChange={(e) => onProductNameChange(e.target.value)}
          className="h-10 rounded-lg border-slate-200 bg-white text-sm font-medium text-slate-900 shadow-none focus-visible:ring-1 focus-visible:ring-[#5B21B6]"
        />
      </div>

      {/* Brand & Model Info Boxes */}
      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-[#F8FAFC] px-3 py-2.5">
          <p className="text-[11px] font-medium text-slate-500">Brand</p>
          <p className="mt-0.5 text-xs font-bold text-slate-900">{brand}</p>
        </div>

        <div className="rounded-xl bg-[#F8FAFC] px-3 py-2.5">
          <p className="text-[11px] font-medium text-slate-500">Model</p>
          <p className="mt-0.5 text-xs font-bold text-slate-900">{model}</p>
        </div>
      </div>

      {/* Primary Search CTA */}
      <Button
        type="button"
        onClick={onSearchProduct}
        className="mt-4 h-10 w-full rounded-lg bg-[#5B21B6] text-xs font-semibold text-white hover:bg-[#4C1D95]"
      >
        <Search className="mr-1.5 h-4 w-4" />
        Search Product
      </Button>
    </div>
  );
}
