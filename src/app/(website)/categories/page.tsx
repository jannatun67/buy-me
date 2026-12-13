import { CategoriesView } from "@/features/categories/categories-view";
import { DesktopCategoriesView } from "@/features/categories/desktop-categories-view";

export default function CategoriesPage() {
  return (
    <>
      <DesktopCategoriesView />
      <CategoriesView />
    </>
  );
}
