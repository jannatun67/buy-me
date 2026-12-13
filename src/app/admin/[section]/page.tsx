import { notFound } from "next/navigation";
import { AdminLayout } from "@/features/admin/admin-layout";
import { AdminSectionView } from "@/features/admin/admin-section-view";
import {
  ADMIN_NAV_ITEMS,
  ADMIN_SECTION_CONTENT,
} from "@/features/admin/admin-navigation";

export const instant = false;

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const navItem = ADMIN_NAV_ITEMS.find((item) => item.id === section);

  if (!navItem || navItem.id === "overview") {
    notFound();
  }

  const content = ADMIN_SECTION_CONTENT[navItem.id];
  if (!content) {
    notFound();
  }

  return (
    <AdminLayout activeSection={navItem.id}>
      <AdminSectionView title={navItem.label} content={content} />
    </AdminLayout>
  );
}
