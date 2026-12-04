"use client";

import { useRef } from "react";
import Image from "next/image";
import { X, Sparkles, Upload, Camera } from "lucide-react";

interface ImagePreviewCardProps {
  previewUrl: string | null;
  isScanning: boolean;
  onImageSelect: (file: File) => void;
  onClearImage: () => void;
}

export function ImagePreviewCard({
  previewUrl,
  isScanning,
  onImageSelect,
  onClearImage,
}: ImagePreviewCardProps) {
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageSelect(file);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      {/* Preview Box */}
      <div className="relative mx-auto flex h-44 w-44 items-center justify-center rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3">
        {previewUrl ? (
          <>
            <button
              type="button"
              onClick={onClearImage}
              aria-label="Remove image"
              className="absolute -top-2.5 -right-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            <div className="relative h-32 w-32">
              <Image
                src={previewUrl}
                alt="Scanned product preview"
                fill
                className="object-contain"
              />
            </div>
          </>
        ) : (
          <p className="text-center text-xs text-slate-400">
            Upload or capture a product photo
          </p>
        )}
      </div>

      {/* AI Status */}
      {previewUrl && (
        <div className="mt-3.5 flex items-center justify-center gap-1.5 text-xs font-semibold text-[#6D28D9]">
          <Sparkles className="h-4 w-4" />
          <span>
            {isScanning ? "Scanning Product..." : "AI Visual Scan Complete"}
          </span>
        </div>
      )}

      {/* Hidden File Inputs */}
      <input
        ref={galleryInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Gallery & Camera Action Buttons */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => galleryInputRef.current?.click()}
          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
        >
          <Upload className="h-4 w-4 text-slate-600" />
          <span>Gallery</span>
        </button>

        <button
          type="button"
          onClick={() => cameraInputRef.current?.click()}
          className="flex h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
        >
          <Camera className="h-4 w-4 text-slate-600" />
          <span>Camera</span>
        </button>
      </div>
    </div>
  );
}
