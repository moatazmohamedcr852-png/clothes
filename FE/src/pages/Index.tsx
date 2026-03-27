import { SiteHeader } from "@/components/SiteHeader";
import { HeroSection } from "@/components/HeroSection";
import { ProductGrid } from "@/components/ProductGrid";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <CartDrawer />
      <main className="flex-1">
        <HeroSection />
        <ProductGrid />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
