"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Heart, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useWishlistAction } from "@/hooks/use-wishlist-action";
import { useAuthStore } from "@/stores/auth.store";
import {
  fetchTrackedProducts,
  trackProduct,
  untrackProduct,
} from "@/services/product.api";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";
import { useAppBack } from "@/hooks/use-app-back";

interface ProductDetailsHeaderProps {
  productId: string;
  slug: string;
  title: string;
  currentPrice: number;
}

export function ProductDetailsHeader({
  productId,
  slug,
  title,
  currentPrice,
}: ProductDetailsHeaderProps) {
  const router = useRouter();
  const goBack = useAppBack();
  const queryClient = useQueryClient();
  const accessToken = useAuthStore((state) => state.accessToken);
  const { toggleWishlist, isSaved } = useWishlistAction();

  const saved = isSaved(productId);

  const { data: trackedItems = [] } = useQuery({
    queryKey: ["tracked-products"],
    queryFn: fetchTrackedProducts,
    enabled: Boolean(accessToken),
  });

  const isTracked = trackedItems.some((item) => item.id === productId);

  const trackMutation = useMutation({
    mutationFn: async () => {
      if (isTracked) {
        await untrackProduct(productId);
        return;
      }
      const targetPrice = Math.max(1, Math.round(currentPrice * 0.95));
      await trackProduct(productId, targetPrice);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["tracked-products"] });
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
      void queryClient.invalidateQueries({
        queryKey: ["notifications-unread-count"],
      });
    },
  });

  const handleToggleAlert = () => {
    if (!accessToken) {
      router.push(
        `${ROUTES.LOGIN}?redirect=${encodeURIComponent(
          ROUTES.PRODUCT_DETAILS(slug)
        )}`
      );
      return;
    }
    trackMutation.mutate();
  };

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
          onClick={handleToggleAlert}
          disabled={trackMutation.isPending}
          aria-label={isTracked ? "Disable price drop alert" : "Set price drop alert"}
          title={isTracked ? "Tracking active (click to remove)" : "Track price drop"}
          className={cn(
            "flex h-9 w-9 items-center justify-center rounded-lg border transition",
            isTracked
              ? "border-[#DDD6FE] bg-[#F3E8FF] text-[#6D28D9]"
              : "border-slate-200 bg-white text-[#6D28D9] hover:bg-slate-50"
          )}
        >
          <Bell className={cn("h-4 w-4", isTracked && "fill-current")} />
        </button>
      </div>
    </header>
  );
}
