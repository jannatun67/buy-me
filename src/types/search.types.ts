import type { Product } from "./product.types";

export interface SearchRequest {
  query: string;
  category?: string;
  page?: number;
  pageSize?: number;
  sortBy?: "popular" | "price-low" | "price-high" | "newest";
}

export interface SearchResponse {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
  suggestions: string[];
}
