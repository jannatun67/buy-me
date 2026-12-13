import { Suspense } from "react";
import { WebsiteShell } from "@/components/layout/website-shell";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={null}>
      <WebsiteShell>{children}</WebsiteShell>
    </Suspense>
  );
}
