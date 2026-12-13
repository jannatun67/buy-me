"use client";

import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useAppBack } from "@/hooks/use-app-back";

interface NotificationsHeaderProps {
  hasUnread: boolean;
  onMarkAllRead: () => void;
}

export function NotificationsHeader({
  hasUnread,
  onMarkAllRead,
}: NotificationsHeaderProps) {
  const goBack = useAppBack(ROUTES.HOME);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-[#E2E8F0] bg-white px-4 md:hidden">
      <div className="flex items-center gap-2.5">
        <Button
          variant="outline"
          size="icon"
          onClick={goBack}
          className="h-9 w-9 shrink-0 rounded-[8px] border-[#E2E8F0] text-[#172033]"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-[16px] leading-[22px] font-semibold text-[#172033]">
          Notifications
        </h1>
      </div>

      <button
        type="button"
        onClick={onMarkAllRead}
        disabled={!hasUnread}
        className="text-[12px] leading-4 font-medium tracking-[0.1px] text-[#532CD8] transition hover:underline disabled:cursor-default disabled:opacity-50"
      >
        Mark all read
      </button>
    </header>
  );
}
