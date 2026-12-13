import type { PaginationMeta, Product } from "./product.types";

export type SortFilterType = "lowest_price" | "in_stock" | "new" | "all";

export type DesktopSortOption =
  | "lowest_price"
  | "highest_price"
  | "popular"
  | "newest";

export interface SearchResponse {
  query: string;
  totalResults: number;
  totalStores: number;
  products: Product[];
  meta?: PaginationMeta;
}

export interface ImageScanResult {
  confidence: number;
  detectedName: string;
  brand: string;
  model: string;
  matchingProducts: Pick<
    Product,
    "id" | "slug" | "title" | "price" | "storeCount" | "image"
  >[];
}
