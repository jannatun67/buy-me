import { apiClient } from "./api-client";
import type { SavedProductItem } from "@/types/product.types";

export interface WishlistApiResponse {
  items: SavedProductItem[];
  savedIds: string[];
}

export async function fetchWishlist(): Promise<WishlistApiResponse> {
  const { data } = await apiClient.get<WishlistApiResponse>("/wishlist");
  return {
    items: data.items ?? [],
    savedIds: data.savedIds ?? [],
  };
}

export async function toggleWishlistApi(
  productId: string
): Promise<{ saved: boolean; productId: string; savedIds: string[] }> {
  const { data } = await apiClient.post<{
    saved: boolean;
    productId: string;
    savedIds: string[];
  }>("/wishlist/toggle", { productId });
  return data;
}

export async function removeWishlistApi(productId: string): Promise<void> {
  await apiClient.delete(`/wishlist/${encodeURIComponent(productId)}`);
}
