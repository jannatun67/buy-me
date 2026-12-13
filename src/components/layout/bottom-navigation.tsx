"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, Search, Camera, Percent, Heart } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const navItems = [
  { label: "Home", href: ROUTES.HOME, icon: House },
  { label: "Search", href: ROUTES.SEARCH, icon: Search },
  { label: "Scan", href: ROUTES.IMAGE_SEARCH, icon: Camera },
  { label: "Deals", href: ROUTES.DEALS, icon: Percent },
  { label: "Saved", href: ROUTES.WISHLIST, icon: Heart },
];

export default function BottomNavigation() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 z-50 w-full border-t border-gray-200 bg-white">
      <div className="mx-auto grid h-[62px] max-w-7xl grid-cols-5">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          const isScan = item.label === "Scan";

          return (
            <Link
              href={item.href}
              key={item.label}
              className="flex flex-col items-center justify-center gap-1"
            >
              <div
                className={`flex h-8 w-9 items-center justify-center rounded-full ${
                  isScan
                    ? "h-9 w-9 bg-[#5935D5] text-white"
                    : active
                      ? "text-[#5935D5]"
                      : "text-gray-600"
                }`}
              >
                <Icon size={20} />
              </div>

              <span
                className={`text-[10px] ${
                  active || isScan
                    ? "font-semibold text-[#5935D5]"
                    : "text-gray-600"
                }`}
              >
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
