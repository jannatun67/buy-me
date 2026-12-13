"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { analyzeProductImage } from "@/services/search.api";
import { useFilterStore } from "@/stores/filter.store";
import { ROUTES } from "@/constants/routes";
import type { ImageScanResult } from "@/types/search.types";
import { ImagePreviewCard } from "./image-preview-card";
import { DetectedProductCard } from "./detected-product-card";
import { MatchingProductsList } from "./matching-products-list";

export function ImageSearchView() {
  const router = useRouter();
  const { setSearchQuery, pendingScanFile, setPendingScanFile } =
    useFilterStore();

  const [initialFile] = useState<File | null>(pendingScanFile);
  const [previewUrl, setPreviewUrl] = useState<string | null>(() =>
    pendingScanFile ? URL.createObjectURL(pendingScanFile) : null
  );
  const [scanResult, setScanResult] = useState<ImageScanResult | null>(null);
  const [editableName, setEditableName] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const scanMutation = useMutation({
    mutationFn: (file: File) => analyzeProductImage(file),
    onSuccess: (data) => {
      setErrorMessage(null);
      setScanResult(data);
      setEditableName(data.detectedName);
    },
    onError: () => {
      setErrorMessage("Could not analyze image. Please try another photo.");
    },
  });

  useEffect(() => {
    if (initialFile) {
      setPendingScanFile(null);
      scanMutation.mutate(initialFile);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl && previewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleImageSelect = (file: File) => {
    setErrorMessage(null);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    scanMutation.mutate(file);
  };

  const handleClearImage = () => {
    setPreviewUrl(null);
    setScanResult(null);
    setEditableName("");
    setErrorMessage(null);
  };

  const handleSearchProduct = () => {
    if (!editableName.trim()) return;
    setSearchQuery(editableName.trim());
    router.push(
      `${ROUTES.SEARCH}?q=${encodeURIComponent(editableName.trim())}`
    );
  };

  return (
    <div className="space-y-4 px-4 pt-4 pb-24">
      <ImagePreviewCard
        previewUrl={previewUrl}
        isScanning={scanMutation.isPending}
        onImageSelect={handleImageSelect}
        onClearImage={handleClearImage}
      />

      {errorMessage && (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3.5 text-center text-xs font-medium text-rose-700">
          {errorMessage}
        </div>
      )}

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
