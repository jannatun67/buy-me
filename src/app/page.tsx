import AppHeader from "@/components/layout/app-header";
import BottomNavigation from "@/components/layout/bottom-navigation";

import HeroSearch from "@/components/home/hero-search";
import CategoriesSection from "@/components/home/categories-section";
import TrendingSection from "@/components/home/trending-section";
import BestDealSection from "@/components/home/best-deal-section";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] pb-20">
      <AppHeader />

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-5 sm:gap-8 sm:px-6 sm:py-8">
        <HeroSearch />

        <CategoriesSection />

        <TrendingSection />

        <BestDealSection />
      </div>

      <BottomNavigation />
    </main>
  );
}
