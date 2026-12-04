import { Product } from "./product.types";

export type SortFilterType = "lowest_price" | "in_stock" | "new" | "all";

export interface SearchResponse {
  query: string;
  totalResults: number;
  totalStores: number;
  products: Product[];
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
