"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchAllCategories } from "@/services/product.api";
import { CategoriesHeader } from "./categories-header";
import { CategoryCard } from "./category-card";

export function CategoriesView() {
  const { data: categories, isLoading } = useQuery({
    queryKey: ["all-categories"],
    queryFn: fetchAllCategories,
  });

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col bg-[#F8FAFC] text-[#172033] md:hidden">
      <CategoriesHeader />

      <section className="px-4 pt-3.5 pb-24">
        <p className="mb-3.5 text-xs font-medium text-slate-500">
          Explore {categories?.length ?? 12} product categories tracked across
          Bangladesh online stores.
        </p>

        {isLoading ? (
          <div className="py-8 text-center text-sm text-slate-500">
            Loading categories...
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {categories?.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
