import { create } from "zustand";
import { persist } from "zustand/middleware";

interface WishlistState {
  savedIds: string[];
  setSavedIds: (ids: string[]) => void;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  isSaved: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      savedIds: [],
      setSavedIds: (savedIds) => set({ savedIds }),
      toggleWishlist: (productId) =>
        set((state) => ({
          savedIds: state.savedIds.includes(productId)
            ? state.savedIds.filter((id) => id !== productId)
            : [...state.savedIds, productId],
        })),
      removeFromWishlist: (productId) =>
        set((state) => ({
          savedIds: state.savedIds.filter((id) => id !== productId),
        })),
      isSaved: (productId) => get().savedIds.includes(productId),
    }),
    { name: "buy-me-wishlist" }
  )
);
