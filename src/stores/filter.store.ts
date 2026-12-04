"use client";

import { create } from "zustand";

export interface ProductFilters {
  category: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  sortBy: "popular" | "price-low" | "price-high" | "newest";
  search: string;
}

interface FilterStore {
  filters: ProductFilters;
  setFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
}

const initialFilters: ProductFilters = {
  category: null,
  minPrice: null,
  maxPrice: null,
  sortBy: "popular",
  search: "",
};

export const useFilterStore = create<FilterStore>((set) => ({
  filters: initialFilters,
  setFilters: (filters) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),
  resetFilters: () => set({ filters: initialFilters }),
}));
