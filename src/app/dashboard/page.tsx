import { AdminDashboard } from "@/features/admin/admin-dashboard";
import { AdminLayout } from "@/features/admin/admin-layout";

export default function DashboardPage() {
  return (
    <AdminLayout>
      <AdminDashboard />
    </AdminLayout>
  );
}
