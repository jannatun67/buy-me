"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Search, Camera } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";
import { ROUTES } from "@/constants/routes";
import { useAppBack } from "@/hooks/use-app-back";

export function SearchHeader() {
  const router = useRouter();
  const goBack = useAppBack();
  const { searchQuery, setSearchQuery } = useFilterStore();
  const addHistoryQuery = useSearchHistoryStore((state) => state.addQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed) {
      addHistoryQuery(trimmed);
      router.replace(`${ROUTES.SEARCH}?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.replace(ROUTES.SEARCH);
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white px-4 pt-3 pb-2">
      <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={goBack}
          className="h-10 w-10 shrink-0 rounded-lg border-slate-200 text-slate-700"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products across stores..."
            className="h-10 rounded-lg border-slate-200 bg-white pr-10 pl-9 text-sm font-medium text-slate-800 shadow-none focus-visible:ring-1 focus-visible:ring-[#5B21B6]"
          />
          <button
            type="button"
            onClick={() => router.push(ROUTES.IMAGE_SEARCH)}
            aria-label="Visual Image Search"
            className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6D28D9] transition hover:opacity-80"
          >
            <Camera className="h-5 w-5" />
          </button>
        </div>
      </form>
    </header>
  );
}
