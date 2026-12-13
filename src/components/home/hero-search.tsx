"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera, Search, Upload } from "lucide-react";
import { ROUTES } from "@/constants/routes";
import { useFilterStore, useSearchHistoryStore } from "@/stores/filter.store";

export default function HeroSearch() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const { setSearchQuery, setPendingScanFile } = useFilterStore();
  const addHistoryQuery = useSearchHistoryStore((state) => state.addQuery);

  const navigateToSearch = (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed) return;
    setSearchQuery(trimmed);
    addHistoryQuery(trimmed);
    router.push(`${ROUTES.SEARCH}?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
      <h1 className="max-w-lg text-[28px] font-bold leading-[1.2] tracking-tight text-[#172033] sm:text-4xl">
        Find the Best Price. Save More.
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Compare 18+ Bangladesh stores including delivery.
      </p>

      <div className="mt-5 flex h-12 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-3">
        <Search size={19} className="shrink-0 text-gray-500" />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigateToSearch(search);
            }
          }}
          placeholder="Search iPhone, MacBook, Sony..."
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="text-[#5935D5]"
          aria-label="Upload product photo"
        >
          <Camera size={19} />
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setPendingScanFile(file);
              router.push(ROUTES.IMAGE_SEARCH);
            }
          }}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 rounded-full bg-[#5935D5] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#4826C0]"
        >
          <Upload size={14} />
          Upload Photo
        </button>

        <button
          type="button"
          onClick={() => {
            setSearch("iPhone 15 Pro");
            navigateToSearch("iPhone 15 Pro");
          }}
          className="rounded-full bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
        >
          iPhone 15 Pro
        </button>

        <button
          type="button"
          onClick={() => {
            setSearch("MacBook M3");
            navigateToSearch("MacBook M3");
          }}
          className="rounded-full bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-200"
        >
          MacBook M3
        </button>
      </div>
    </section>
  );
}
