"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export function AccountSupportCard() {
  const router = useRouter();

  const handleSignOut = () => {
    router.push(ROUTES.LOGIN);
  };

  return (
    <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
      <Link
        href={ROUTES.HELP}
        className="flex items-center justify-between px-4 py-3.5 transition hover:bg-slate-50/80"
      >
        <span className="text-xs font-semibold text-slate-800">Help & FAQ</span>
        <ChevronRight className="h-4 w-4 text-slate-400" />
      </Link>

      <button
        type="button"
        onClick={handleSignOut}
        className="flex w-full items-center px-4 py-3.5 text-left text-xs font-semibold text-red-600 transition hover:bg-red-50/50"
      >
        Sign Out
      </button>
    </div>
  );
}
