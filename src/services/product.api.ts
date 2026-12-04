import { apiClient } from "./api-client";
import type { Product, ProductListResponse } from "@/types/product.types";

export interface ProductQuery {
  page?: number;
  pageSize?: number;
  category?: string;
  sortBy?: "popular" | "price-low" | "price-high" | "newest";
}

export const productApi = {
  list: (params?: ProductQuery) =>
    apiClient
      .get<ProductListResponse>("/products", { params })
      .then((response) => response.data),

  getBySlug: (slug: string) =>
    apiClient
      .get<Product>(`/products/${encodeURIComponent(slug)}`)
      .then((response) => response.data),
};
