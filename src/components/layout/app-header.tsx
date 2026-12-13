"use client";

import Link from "next/link";
import { Bell, Tag, User } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { ROUTES } from "@/constants/routes";
import { useAuthStore } from "@/stores/auth.store";
import { fetchUnreadNotificationCount } from "@/services/product.api";

export default function AppHeader() {
  const { user, accessToken } = useAuthStore();

  const { data: unreadCount = 0 } = useQuery({
    queryKey: ["notifications-unread-count"],
    queryFn: fetchUnreadNotificationCount,
    enabled: Boolean(accessToken),
  });

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href={ROUTES.HOME} className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5935D5] text-white">
            <Tag size={19} />
          </div>

          <span className="text-lg font-bold tracking-tight text-[#172033]">
            BUY ME
          </span>
        </Link>

        <div className="flex items-center gap-2.5">
          <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-700">
            BDT ৳
          </span>

          <Link
            href={ROUTES.NOTIFICATIONS}
            aria-label="Notifications"
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition hover:bg-gray-50"
          >
            <Bell size={19} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#5935D5] px-1 text-[10px] font-bold text-white">
                {unreadCount}
              </span>
            )}
          </Link>

          <Link
            href={user ? ROUTES.PROFILE : ROUTES.LOGIN}
            aria-label={user ? "Account profile" : "Sign in"}
            className="flex h-10 items-center gap-1.5 rounded-lg border border-gray-200 px-2.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            {user ? (
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F3E8FF] text-[10px] font-extrabold text-[#6D28D9]">
                {user.initials}
              </span>
            ) : (
              <>
                <User size={16} />
                <span className="hidden sm:inline">Sign In</span>
              </>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
