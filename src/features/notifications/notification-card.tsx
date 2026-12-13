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
    iconClass: "text-[#14532D]",
  },
  price_drop: {
    icon: TrendingDown,
    wrapperClass: "bg-[#F4F1FF]",
    iconClass: "text-[#532CD8]",
  },
  back_in_stock: {
    icon: PackageCheck,
    wrapperClass: "bg-[#F1F5F9]",
    iconClass: "text-[#475569]",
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
        "flex items-start gap-3 rounded-[16px] border bg-white p-3.5 transition-colors md:gap-4 md:p-5",
        notification.isRead
          ? "border-[#E2E8F0] hover:border-[#532CD8]"
          : "border-[#532CD8]/40 hover:border-[#532CD8]"
      )}
    >
      <div
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full md:h-10 md:w-10",
          wrapperClass
        )}
      >
        <Icon className={cn("h-4 w-4 md:h-5 md:w-5", iconClass)} />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[14px] leading-5 font-semibold text-[#172033] md:text-[16px] md:leading-[22px]">
            {notification.title}
          </h2>

          {!notification.isRead && (
            <span
              aria-label="Unread notification"
              className="h-2 w-2 shrink-0 rounded-full bg-[#532CD8] md:h-2.5 md:w-2.5"
            />
          )}
        </div>

        <p className="mt-0.5 text-[12px] leading-4 text-[#475569] md:mt-1 md:text-[14px] md:leading-5">
          {notification.description}
        </p>

        <p className="mt-1 text-[12px] leading-4 text-[#64748B] md:mt-1.5">
          {notification.timestamp}
        </p>
      </div>
    </Link>
  );
}
