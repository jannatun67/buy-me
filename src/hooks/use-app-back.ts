"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/routes";

export function useAppBack(fallbackHref: string = ROUTES.HOME) {
  const router = useRouter();

  return useCallback(() => {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    router.replace(fallbackHref);
  }, [fallbackHref, router]);
}
