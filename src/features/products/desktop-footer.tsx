"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export function DesktopFooter({ compact = false }: { compact?: boolean }) {
  return (
    <footer className="bg-[#172033] text-[#FFFFFF] border-t border-[#E2E8F0] mt-auto">
      <div
        className={cn(
          "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-body text-[#94A3B8]",
          compact ? "text-sm md:text-[12px] md:leading-4" : "text-sm"
        )}
      >
        <span>© 2026 BUY ME Bangladesh. All rights reserved.</span>
        <div className="flex items-center gap-6">
          <Link href="#about" className="hover:text-[#FFFFFF] transition-colors">
            About Buy Me
          </Link>
          <Link href="#how" className="hover:text-[#FFFFFF] transition-colors">
            How It Works
          </Link>
          <Link href="#privacy" className="hover:text-[#FFFFFF] transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
