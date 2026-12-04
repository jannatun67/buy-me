import { apiClient } from "./api-client";
import type { Product } from "@/types/product.types";

export const wishlistApi = {
  list: () =>
    apiClient
      .get<Product[]>("/wishlist")
      .then((response) => response.data),

  add: (productId: string) =>
    apiClient
      .post<Product>("/wishlist", { productId })
      .then((response) => response.data),

  remove: (productId: string) =>
    apiClient
      .delete(`/wishlist/${encodeURIComponent(productId)}`)
      .then((response) => response.data),
};
