import type { Shop } from "./shop.types";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description?: string;
  imageUrl: string;
  price: number;
  originalPrice?: number;
  currency: string;
  category?: string;
  rating?: number;
  reviewCount?: number;
  shop?: Shop;
  url?: string;
}

export interface ProductListResponse {
  items: Product[];
  total: number;
  page: number;
  pageSize: number;
}
