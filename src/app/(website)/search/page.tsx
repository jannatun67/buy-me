import { SearchHeader } from "@/components/search/search-header";
import { FilterChips } from "@/components/filters/filter-chips";
import { SearchResultsView } from "@/features/search/search-results-view";

export default function SearchPage() {
  return (
    <div className="flex flex-col">
      <SearchHeader />
      <FilterChips />
      <SearchResultsView />
    </div>
  );
}
