"use client";

import Link from "next/link";
import { BellRing, TrendingDown, PackageCheck } from "lucide-react";
import { NotificationItem, NotificationType } from "@/types/product.types";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/utils";

interface NotificationCardProps {
  notification: NotificationItem;
  onMarkRead: (id: string) => void;
}

const ICON_CONFIG: Record<
  NotificationType,
  { icon: React.ElementType; wrapperClass: string; iconClass: string }
> = {
  target_reached: {
    icon: BellRing,
    wrapperClass: "bg-[#DCFCE7]",
    iconClass: "text-[#15803D]",
  },
  price_drop: {
    icon: TrendingDown,
    wrapperClass: "bg-[#F3E8FF]",
    iconClass: "text-[#6D28D9]",
  },
  back_in_stock: {
    icon: PackageCheck,
    wrapperClass: "bg-slate-100",
    iconClass: "text-slate-600",
  },
};

export function NotificationCard({
  notification,
  onMarkRead,
}: NotificationCardProps) {
  const { icon: Icon, wrapperClass, iconClass } =
    ICON_CONFIG[notification.type];

  return (
    <Link
      href={ROUTES.PRODUCT_DETAILS(notification.productSlug)}
      onClick={() => onMarkRead(notification.id)}
      className={cn(
        "block rounded-2xl border bg-white p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.03)] transition",
        notification.isRead
          ? "border-slate-200/80 hover:border-slate-300"
          : "border-[#C4B5FD] hover:border-[#A78BFA]"
      )}
    >
      <div className="flex items-start gap-3">
        {/* Left Circular Type Icon */}
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
            wrapperClass
          )}
        >
          <Icon className={cn("h-4 w-4", iconClass)} />
        </div>

        {/* Middle Content */}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-slate-900">
              {notification.title}
            </h2>

            {!notification.isRead && (
              <span
                aria-label="Unread notification"
                className="h-2 w-2 shrink-0 rounded-full bg-[#6D28D9]"
              />
            )}
          </div>

          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            {notification.description}
          </p>

          <p className="mt-1.5 text-[11px] font-medium text-slate-400">
            {notification.timestamp}
          </p>
        </div>
      </div>
    </Link>
  );
}
