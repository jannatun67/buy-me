"use client";

import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/services/product.api";
import { useAuthStore } from "@/stores/auth.store";
import { ROUTES } from "@/constants/routes";
import { DesktopNotificationsHeader } from "./desktop-notifications-header";
import { NotificationsHeader } from "./notifications-header";
import { NotificationCard } from "./notification-card";

function formatTimestamp(raw: string): string {
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) {
    return raw;
  }
  return formatDistanceToNow(parsed, { addSuffix: true });
}

export function NotificationsView() {
  const queryClient = useQueryClient();
  const { accessToken, hasHydrated } = useAuthStore();

  const { data, isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
    enabled: Boolean(accessToken),
  });

  const markSingleMutation = useMutation({
    mutationFn: markNotificationRead,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
      void queryClient.invalidateQueries({
        queryKey: ["notifications-unread-count"],
      });
    },
  });

  const markAllMutation = useMutation({
    mutationFn: markAllNotificationsRead,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
      void queryClient.invalidateQueries({
        queryKey: ["notifications-unread-count"],
      });
    },
  });

  const notifications = (data?.items ?? []).map((item) => ({
    ...item,
    timestamp: formatTimestamp(item.timestamp),
  }));

  const hasUnread = notifications.some((n) => !n.isRead);

  return (
    <div className="flex flex-1 flex-col bg-[#F8FAFC] text-[#172033] md:min-h-[1024px]">
      <NotificationsHeader
        hasUnread={hasUnread && Boolean(accessToken)}
        onMarkAllRead={() => markAllMutation.mutate()}
      />
      <div className="hidden md:block">
        <DesktopNotificationsHeader
          accountHref={accessToken ? ROUTES.PROFILE : ROUTES.LOGIN}
        />
      </div>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-2.5 px-4 py-4 sm:px-6 md:gap-4 md:py-8 lg:px-8">
        <div className="hidden items-center justify-between md:flex">
          <div>
            <h1 className="text-[32px] leading-[40px] font-bold tracking-[-0.6px] text-[#172033]">
              Notifications
            </h1>
            <p className="mt-1 text-[14px] leading-5 text-[#475569]">
              Price drop alerts, target price matches, and stock updates.
            </p>
          </div>
          <button
            type="button"
            onClick={() => markAllMutation.mutate()}
            disabled={!hasUnread || !accessToken}
            className="text-[12px] leading-4 font-medium tracking-[0.1px] text-[#532CD8] hover:underline disabled:cursor-default disabled:opacity-50"
          >
            Mark all as read
          </button>
        </div>

        <section className="flex flex-col gap-2.5 md:gap-3">
          {!hasHydrated ? (
            <div className="py-8 text-center text-[14px] leading-5 text-[#64748B]">
              Loading notifications...
            </div>
          ) : !accessToken ? (
            <div className="rounded-[16px] border border-[#E2E8F0] bg-white p-6 text-center">
              <h2 className="text-[14px] leading-5 font-semibold text-[#172033]">
                Sign in to view price alerts
              </h2>
              <p className="mt-1 text-[12px] leading-4 text-[#475569]">
                Price drops, target alerts, and back-in-stock updates appear
                here once signed in.
              </p>
              <Link
                href={`${ROUTES.LOGIN}?redirect=${encodeURIComponent(
                  ROUTES.NOTIFICATIONS
                )}`}
                className="mt-4 inline-flex h-9 items-center justify-center rounded-[8px] bg-[#532CD8] px-5 text-[12px] leading-4 font-semibold text-white hover:bg-[#6C4CF1]"
              >
                Sign In
              </Link>
            </div>
          ) : isLoading ? (
            <div className="py-8 text-center text-[14px] leading-5 text-[#64748B]">
              Loading notifications...
            </div>
          ) : notifications.length === 0 ? (
            <div className="rounded-[16px] border border-dashed border-[#E2E8F0] bg-white py-12 text-center">
              <p className="text-[14px] leading-5 font-semibold text-[#172033]">
                No notifications yet
              </p>
              <p className="mt-1 text-[12px] leading-4 text-[#475569]">
                Price drops and restock alerts will appear here.
              </p>
            </div>
          ) : (
            notifications.map((item) => (
              <NotificationCard
                key={item.id}
                notification={item}
                onMarkRead={(id) => {
                  if (!item.isRead) {
                    markSingleMutation.mutate(id);
                  }
                }}
              />
            ))
          )}
        </section>
      </main>

      <footer className="mt-auto hidden border-t border-[#E2E8F0] bg-[#172033] text-white md:block">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-[12px] leading-4 text-[#94A3B8] sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 BUY ME Bangladesh. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href={ROUTES.HOME} className="hover:text-white">
              About Buy Me
            </Link>
            <Link
              href={`${ROUTES.HOME}#how-it-works`}
              className="hover:text-white"
            >
              How It Works
            </Link>
            <Link href={ROUTES.HELP} className="hover:text-white">
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
