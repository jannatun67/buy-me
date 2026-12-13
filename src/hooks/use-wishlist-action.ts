"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/stores/auth.store";
import { useWishlistStore } from "@/stores/wishlist.store";
import { toggleWishlistApi } from "@/services/wishlist.api";

export function useWishlistAction() {
  const queryClient = useQueryClient();
  const accessToken = useAuthStore((state) => state.accessToken);
  const { savedIds, toggleWishlist, setSavedIds, isSaved } = useWishlistStore();

  const toggleMutation = useMutation({
    mutationFn: toggleWishlistApi,
    onSuccess: (data) => {
      setSavedIds(data.savedIds);
      void queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });

  const handleToggleWishlist = (productId: string) => {
    toggleWishlist(productId);
    if (accessToken) {
      toggleMutation.mutate(productId, {
        onError: () => {
          toggleWishlist(productId);
        },
      });
    }
  };

  return {
    savedIds,
    isSaved,
    toggleWishlist: handleToggleWishlist,
    isPending: toggleMutation.isPending,
  };
}
