"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAppBack } from "@/hooks/use-app-back";

export function ScanHeader() {
  const goBack = useAppBack(ROUTES.SEARCH);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3">
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          onClick={goBack}
          className="h-9 w-9 rounded-lg border-slate-200 text-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-base font-bold text-slate-900">Scan Product</h1>
      </div>

      <span className="text-[11px] font-medium text-slate-500">
        JPG, PNG, WEBP
      </span>
    </header>
  );
}
