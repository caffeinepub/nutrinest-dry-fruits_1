import { AboutSection } from "@/components/AboutSection";
import { CartDrawer } from "@/components/CartDrawer";
import { CheckoutModal } from "@/components/CheckoutModal";
import { CustomerReviews } from "@/components/CustomerReviews";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProductGrid } from "@/components/ProductGrid";
import { TrustStrip } from "@/components/TrustStrip";
import { Toaster } from "@/components/ui/sonner";
import { CartProvider } from "@/context/CartContext";

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <TrustStrip />
          <ProductGrid />
          <CustomerReviews />
          <AboutSection />
        </main>
        <Footer />
        <CartDrawer />
        <CheckoutModal />
        <Toaster richColors position="top-right" />
      </div>
    </CartProvider>
  );
}
