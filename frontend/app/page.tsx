import CategoryGrid from "@/components/CategoryGrid";
import CategorySection from "@/components/CategorySection";
import CategorySidebar from "@/components/CategorySidebar";
import HeroCarousel from "@/components/HeroCarousel";
import PerkCards from "@/components/PerkCards";
import ProductSection from "@/components/ProductSection";
import PromoBanner from "@/components/PromoBanner";
import { products } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-4 md:gap-10 md:py-6">
      <div className="flex gap-4">
        <CategorySidebar />
        <HeroCarousel />
        <PromoBanner />
      </div>

      
      <CategorySection/>
      <PerkCards />
      <ProductSection title="Recommended" href="/shop" products={products.slice(0, 4)} />
      <ProductSection title="New arrivals" href="/shop/new" products={products.slice(4)} />
    </div>
  );
}
