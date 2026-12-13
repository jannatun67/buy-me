import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { DesktopSortOption, SortFilterType } from "@/types/search.types";

export type ConditionFilter = "all" | "new" | "used";

interface FilterState {
  searchQuery: string;
  activeChip: SortFilterType;
  sortOption: DesktopSortOption;
  categoryFilter: string;
  selectedCategories: string[];
  selectedBrands: string[];
  inStockOnly: boolean;
  condition: ConditionFilter;
  minPrice: string;
  maxPrice: string;
  page: number;
  isFilterDrawerOpen: boolean;
  pendingScanFile: File | null;
  setSearchQuery: (query: string) => void;
  setActiveChip: (chip: SortFilterType) => void;
  setSortOption: (sort: DesktopSortOption) => void;
  setCategoryFilter: (category: string) => void;
  toggleCategory: (slug: string) => void;
  toggleBrand: (brand: string) => void;
  setInStockOnly: (inStock: boolean) => void;
  setCondition: (condition: ConditionFilter) => void;
  setPriceRange: (minPrice: string, maxPrice: string) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
  setFilterDrawerOpen: (open: boolean) => void;
  setPendingScanFile: (file: File | null) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: "",
  activeChip: "lowest_price",
  sortOption: "lowest_price",
  categoryFilter: "",
  selectedCategories: [],
  selectedBrands: [],
  inStockOnly: false,
  condition: "all",
  minPrice: "",
  maxPrice: "",
  page: 1,
  isFilterDrawerOpen: false,
  pendingScanFile: null,
  setSearchQuery: (searchQuery) => set({ searchQuery, page: 1 }),
  setActiveChip: (activeChip) => set({ activeChip, page: 1 }),
  setSortOption: (sortOption) => set({ sortOption, page: 1 }),
  setCategoryFilter: (categoryFilter) =>
    set({
      categoryFilter,
      selectedCategories: categoryFilter ? [categoryFilter] : [],
      page: 1,
    }),
  toggleCategory: (slug) =>
    set((state) => {
      const exists = state.selectedCategories.includes(slug);
      const next = exists
        ? state.selectedCategories.filter((c) => c !== slug)
        : [...state.selectedCategories, slug];
      return {
        selectedCategories: next,
        categoryFilter: next.join(","),
        page: 1,
      };
    }),
  toggleBrand: (brand) =>
    set((state) => {
      const exists = state.selectedBrands.includes(brand);
      const next = exists
        ? state.selectedBrands.filter((b) => b !== brand)
        : [...state.selectedBrands, brand];
      return { selectedBrands: next, page: 1 };
    }),
  setInStockOnly: (inStockOnly) => set({ inStockOnly, page: 1 }),
  setCondition: (condition) => set({ condition, page: 1 }),
  setPriceRange: (minPrice, maxPrice) => set({ minPrice, maxPrice, page: 1 }),
  setPage: (page) => set({ page }),
  resetFilters: () =>
    set({
      activeChip: "lowest_price",
      sortOption: "lowest_price",
      categoryFilter: "",
      selectedCategories: [],
      selectedBrands: [],
      inStockOnly: false,
      condition: "all",
      minPrice: "",
      maxPrice: "",
      page: 1,
    }),
  setFilterDrawerOpen: (isFilterDrawerOpen) => set({ isFilterDrawerOpen }),
  setPendingScanFile: (pendingScanFile) => set({ pendingScanFile }),
}));

interface SearchHistoryState {
  queries: string[];
  addQuery: (query: string) => void;
  removeQuery: (query: string) => void;
  clearHistory: () => void;
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      queries: [],
      addQuery: (raw) => {
        const trimmed = raw.trim();
        if (!trimmed) return;
        set((state) => ({
          queries: [
            trimmed,
            ...state.queries.filter(
              (item) => item.toLowerCase() !== trimmed.toLowerCase()
            ),
          ].slice(0, 20),
        }));
      },
      removeQuery: (query) =>
        set((state) => ({
          queries: state.queries.filter((item) => item !== query),
        })),
      clearHistory: () => set({ queries: [] }),
    }),
    { name: "buy-me-search-history" }
  )
);
