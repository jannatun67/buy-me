"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, History, Search, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAppBack } from "@/hooks/use-app-back";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";

export default function SearchHistoryPage() {
  const router = useRouter();
  const goBack = useAppBack(ROUTES.PROFILE);
  const setSearchQuery = useFilterStore((state) => state.setSearchQuery);
  const { queries, removeQuery, clearHistory } = useSearchHistoryStore();

  const handleSelectQuery = (query: string) => {
    setSearchQuery(query);
    router.push(`${ROUTES.SEARCH}?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            onClick={goBack}
            className="h-9 w-9 shrink-0 rounded-lg border-slate-200 text-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-base font-extrabold text-slate-900">
            Search History
          </h1>
        </div>

        {queries.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:underline"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear all
          </button>
        )}
      </header>

      <section className="px-4 pt-4 pb-24">
        {queries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center">
            <History className="mx-auto h-7 w-7 text-slate-300" />
            <p className="mt-2 text-sm font-semibold text-slate-700">
              No recent searches
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Products you search for will appear here for quick access.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
            {queries.map((query) => (
              <div
                key={query}
                className="flex items-center justify-between px-4 py-3"
              >
                <button
                  type="button"
                  onClick={() => handleSelectQuery(query)}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <Search className="h-4 w-4 shrink-0 text-[#6D28D9]" />
                  <span className="truncate text-xs font-semibold text-slate-800">
                    {query}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => removeQuery(query)}
                  aria-label={`Remove ${query}`}
                  className="ml-2 p-1 text-slate-400 hover:text-rose-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
