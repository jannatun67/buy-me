"use client";

import { Bell, Tag } from "lucide-react";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5935D5] text-white">
            <Tag size={19} />
          </div>

          <span className="text-lg font-bold tracking-tight text-[#172033]">
            BUY ME
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
            BDT ৳
          </button>

          <button className="relative flex h-10 w-10 items-center justify-center border border-gray-200 text-gray-700">
            <Bell size={19} />

            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#5935D5] text-[10px] font-bold text-white">
              3
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
