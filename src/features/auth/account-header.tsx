"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { ROUTES } from "@/constants/routes";

export function AccountHeader() {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white px-4 py-3.5">
      <h1 className="text-lg font-extrabold text-slate-900">Account</h1>

      <Link
        href={ROUTES.NOTIFICATIONS}
        aria-label="Notifications"
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
      >
        <Bell className="h-4 w-4" />
      </Link>
    </header>
  );
}
