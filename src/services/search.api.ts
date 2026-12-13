import { apiClient } from "./api-client";
import type {
  DesktopSortOption,
  ImageScanResult,
  SearchResponse,
  SortFilterType,
} from "@/types/search.types";

export interface SearchProductsParams {
  query?: string;
  filter?: SortFilterType;
  sort?: DesktopSortOption;
  category?: string;
  brand?: string;
  inStock?: boolean;
  isNew?: boolean;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}

export async function fetchSearchResults(
  params: SearchProductsParams
): Promise<SearchResponse> {
  const queryParams: Record<string, string | number | boolean> = {
    limit: params.limit ?? 12,
    page: params.page ?? 1,
  };

  if (params.filter) {
    queryParams.filter = params.filter;
  }
  if (params.sort) {
    queryParams.sort = params.sort;
  }
  if (params.query?.trim()) {
    queryParams.q = params.query.trim();
  }
  if (params.category?.trim()) {
    queryParams.category = params.category.trim();
  }
  if (params.brand?.trim()) {
    queryParams.brand = params.brand.trim();
  }
  if (params.inStock !== undefined) {
    queryParams.inStock = params.inStock;
  }
  if (params.isNew !== undefined) {
    queryParams.isNew = params.isNew;
  }
  if (params.minPrice !== undefined && !Number.isNaN(params.minPrice)) {
    queryParams.minPrice = params.minPrice;
  }
  if (params.maxPrice !== undefined && !Number.isNaN(params.maxPrice)) {
    queryParams.maxPrice = params.maxPrice;
  }

  const { data } = await apiClient.get<SearchResponse>("/search", {
    params: queryParams,
  });
  return data;
}

export async function analyzeProductImage(
  file: File | null,
  hint?: string
): Promise<ImageScanResult> {
  const formData = new FormData();
  if (file) {
    formData.append("file", file);
  }
  if (hint?.trim()) {
    formData.append("hint", hint.trim());
  }

  const { data } = await apiClient.post<ImageScanResult>(
    "/image-search",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return data;
}
