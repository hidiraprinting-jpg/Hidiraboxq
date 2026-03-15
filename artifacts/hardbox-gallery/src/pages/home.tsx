import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { ProductGrid } from "@/components/sections/product-grid";
import { Features } from "@/components/sections/features";
import { OrderForm } from "@/components/sections/order-form";
import { Footer } from "@/components/layout/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <Navbar />
      
      <main>
        <Hero />
        <ProductGrid />
        <OrderForm />
        <Features />
      </main>

      <Footer />
    </div>
  );
}
