"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { analyzeProductImage } from "@/services/search.api";
import { useFilterStore } from "@/stores/filter.store";
import { ROUTES } from "@/constants/routes";
import { ImageScanResult } from "@/types/search.types";
import { ImagePreviewCard } from "./image-preview-card";
import { DetectedProductCard } from "./detected-product-card";
import { MatchingProductsList } from "./matching-products-list";

const INITIAL_SCAN_DATA: ImageScanResult = {
  confidence: 98,
  detectedName: "Sony WH-1000XM5",
  brand: "Sony",
  model: "WH-1000XM5/B",
  matchingProducts: [
    {
      id: "4",
      slug: "sony-wh-1000xm5",
      title: "Sony WH-1000XM5 Black",
      price: 34900,
      storeCount: 7,
      image: "/images/sony-wh-1000xm5.png",
    },
  ],
};

export function ImageSearchView() {
  const router = useRouter();
  const { setSearchQuery } = useFilterStore();

  const [previewUrl, setPreviewUrl] = useState<string | null>(
    "/images/sony-wh-1000xm5.png"
  );
  const [scanResult, setScanResult] = useState<ImageScanResult | null>(
    INITIAL_SCAN_DATA
  );
  const [editableName, setEditableName] = useState(
    INITIAL_SCAN_DATA.detectedName
  );

  const scanMutation = useMutation({
    mutationFn: analyzeProductImage,
    onSuccess: (data) => {
      setScanResult(data);
      setEditableName(data.detectedName);
    },
  });

  const handleImageSelect = (file: File) => {
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    scanMutation.mutate(file);
  };

  const handleClearImage = () => {
    setPreviewUrl(null);
    setScanResult(null);
    setEditableName("");
  };

  const handleSearchProduct = () => {
    if (!editableName.trim()) return;
    setSearchQuery(editableName.trim());
    router.push(ROUTES.SEARCH);
  };

  return (
    <div className="space-y-4 px-4 pt-4 pb-24">
      <ImagePreviewCard
        previewUrl={previewUrl}
        isScanning={scanMutation.isPending}
        onImageSelect={handleImageSelect}
        onClearImage={handleClearImage}
      />

      {scanResult && !scanMutation.isPending && (
        <>
          <DetectedProductCard
            confidence={scanResult.confidence}
            productName={editableName}
            brand={scanResult.brand}
            model={scanResult.model}
            onProductNameChange={setEditableName}
            onSearchProduct={handleSearchProduct}
          />

          <MatchingProductsList products={scanResult.matchingProducts} />
        </>
      )}
    </div>
  );
}
