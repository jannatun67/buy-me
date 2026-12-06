import { Suspense } from "react";
import { BottomNav } from "@/components/navbar/bottom-nav";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto min-h-screen max-w-md bg-[#F8FAFC] shadow-sm">
      <main>{children}</main>
      <Suspense fallback={null}>
        <BottomNav />
      </Suspense>
    </div>
  );
}
