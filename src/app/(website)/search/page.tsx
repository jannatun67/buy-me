import { Suspense } from "react";
import { FilterDrawer } from "@/components/filters/filter-drawer";
import { DesktopSearchView } from "@/features/search/desktop-search-view";
import { MobileSearchView } from "@/features/search/mobile-search-view";

export default function SearchPage() {
  return (
    <>
      <FilterDrawer />
      <Suspense
        fallback={
          <div className="px-4 py-12 text-center text-sm text-slate-500">
            Loading search results...
          </div>
        }
      >
        <DesktopSearchView />
        <MobileSearchView />
      </Suspense>
    </>
  );
}
