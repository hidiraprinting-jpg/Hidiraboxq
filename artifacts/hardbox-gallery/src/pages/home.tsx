import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { ProductGrid } from "@/components/sections/product-grid";
import { Features } from "@/components/sections/features";
import { Footer } from "@/components/layout/footer";
import { PromoPopup } from "@/components/ui/promo-popup";
import { SearchBar } from "@/components/ui/search-bar";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <PromoPopup />
      <Navbar />

      <main>
        <Hero />

        <div className="mt-10 mb-8">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        <ProductGrid searchQuery={searchQuery} />
        <Features />
      </main>

      <Footer />
    </div>
  );
}
