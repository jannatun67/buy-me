import { ScanHeader } from "@/features/image-search/scan-header";
import { ImageSearchView } from "@/features/image-search/image-search-view";

export default function ImageSearchPage() {
  return (
    <div className="flex flex-col">
      <ScanHeader />
      <ImageSearchView />
    </div>
  );
}
