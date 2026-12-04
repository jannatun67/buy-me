import Link from "next/link";
import { categories } from "@/data/home-data";

export default function CategoriesSection() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#172033]">
          Categories
        </h2>

        <Link
          href="/categories"
          className="text-sm font-medium text-[#5935D5]"
        >
          See all
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              href={`/categories/${category.name.toLowerCase()}`}
              key={category.name}
              className="flex min-w-0 flex-col items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-1 py-3 transition hover:border-[#5935D5]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F0FF] text-[#5935D5]">
                <Icon size={19} />
              </div>

              <span className="text-xs font-semibold text-[#172033] sm:text-sm">
                {category.name}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
