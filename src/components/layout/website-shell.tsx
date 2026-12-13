"use client";

import { usePathname } from "next/navigation";
import { BottomNav } from "@/components/navbar/bottom-nav";
import { cn } from "@/lib/utils";

const FULL_DESKTOP_ROUTES = [
  "/search",
  "/categories",
  "/product",
  "/deals",
  "/wishlist",
  "/price-tracker",
  "/notifications",
  "/login",
  "/profile",
];

export function WebsiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isNotificationsPage = pathname === "/notifications";
  const isResponsiveDesktop = FULL_DESKTOP_ROUTES.some((route) =>
    route === "/categories"
      ? pathname === "/categories"
      : pathname?.startsWith(route)
  );

  return (
    <div
      className={cn(
        "w-full bg-[#F8FAFC]",
        isNotificationsPage
          ? "flex min-h-[884px] flex-col"
          : "min-h-screen",
        isResponsiveDesktop
          ? "mx-auto max-w-md md:max-w-none"
          : "mx-auto max-w-md shadow-sm"
      )}
    >
      <main className={cn(isNotificationsPage && "flex flex-1 flex-col")}>
        {children}
      </main>
      <div
        className={cn(
          isResponsiveDesktop && "md:hidden",
          isNotificationsPage && "mt-auto"
        )}
      >
        <BottomNav isStatic={isNotificationsPage} />
      </div>
    </div>
  );
}
