import { create } from "zustand";
import { SortFilterType } from "@/types/search.types";

interface FilterState {
  searchQuery: string;
  activeChip: SortFilterType;
  isFilterDrawerOpen: boolean;
  setSearchQuery: (query: string) => void;
  setActiveChip: (chip: SortFilterType) => void;
  setFilterDrawerOpen: (open: boolean) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: "Apple",
  activeChip: "lowest_price",
  isFilterDrawerOpen: false,
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setActiveChip: (activeChip) => set({ activeChip }),
  setFilterDrawerOpen: (isFilterDrawerOpen) => set({ isFilterDrawerOpen }),
}));
