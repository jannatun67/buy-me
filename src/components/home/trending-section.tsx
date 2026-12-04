import Link from "next/link";
import { trendingProducts } from "@/data/home-data";
import { ProductCard } from "@/components/products/product-card";

export default function TrendingSection() {
  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-[#172033]">
          Trending Now
        </h2>

        <Link
          href="/trending"
          className="text-sm font-medium text-[#5935D5]"
        >
          View all
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {trendingProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
