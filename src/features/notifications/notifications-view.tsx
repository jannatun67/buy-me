"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchNotifications } from "@/services/product.api";
import { NotificationsHeader } from "./notifications-header";
import { NotificationCard } from "./notification-card";

export function NotificationsView() {
  const { data, isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: fetchNotifications,
  });

  const [readIds, setReadIds] = useState<string[]>([]);
  const notifications =
    data?.map((notification) =>
      readIds.includes(notification.id)
        ? { ...notification, isRead: true }
        : notification
    ) ?? [];

  const hasUnread = notifications.some((n) => !n.isRead);

  const handleMarkAllRead = () => {
    setReadIds(data?.map((notification) => notification.id) ?? []);
  };

  const handleMarkSingleRead = (id: string) => {
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="flex flex-col">
      <NotificationsHeader
        hasUnread={hasUnread}
        onMarkAllRead={handleMarkAllRead}
      />

      <section className="space-y-3 px-4 pt-3.5 pb-24">
        {isLoading ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Loading notifications...
          </div>
        ) : notifications.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No notifications yet
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Price drops and restock alerts will appear here.
            </p>
          </div>
        ) : (
          notifications.map((item) => (
            <NotificationCard
              key={item.id}
              notification={item}
              onMarkRead={handleMarkSingleRead}
            />
          ))
        )}
      </section>
    </div>
  );
}
