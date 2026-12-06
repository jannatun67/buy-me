"use client";

import { useState } from "react";
import { ArrowLeft, Heart, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/stores/wishlist.store";
import { cn } from "@/lib/utils";
import { useAppBack } from "@/hooks/use-app-back";

interface ProductDetailsHeaderProps {
  productId: string;
  title: string;
}

export function ProductDetailsHeader({
  productId,
  title,
}: ProductDetailsHeaderProps) {
  const goBack = useAppBack();
  const { toggleWishlist, isSaved } = useWishlistStore();
  const [alertEnabled, setAlertEnabled] = useState(false);

  const saved = isSaved(productId);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={goBack}
          className="h-9 w-9 shrink-0 rounded-lg border-slate-200 text-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="line-clamp-1 text-base font-bold text-slate-900">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => toggleWishlist(productId)}
          aria-label="Save to wishlist"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg border transition",
            saved
              ? "border-rose-200 bg-rose-50 text-rose-600"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          )}
        >
          <Heart className={cn("h-4 w-4", saved && "fill-current")} />
        </button>

        <button
          type="button"
          onClick={() => setAlertEnabled((prev) => !prev)}
          aria-label="Set price drop alert"
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg border transition",
            alertEnabled
              ? "border-[#DDD6FE] bg-[#F3E8FF] text-[#6D28D9]"
              : "border-slate-200 bg-white text-[#6D28D9] hover:bg-slate-50"
          )}
        >
          <Bell className={cn("h-4 w-4", alertEnabled && "fill-current")} />
        </button>
      </div>
    </header>
  );
}
