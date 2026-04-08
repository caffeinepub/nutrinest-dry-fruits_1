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
import { OrderTrackingPage } from "@/pages/OrderTrackingPage";
import { useState } from "react";

type AppView = "home" | "tracking";

export default function App() {
  const [view, setView] = useState<AppView>("home");

  const navigateToTracking = () => {
    setView("tracking");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToHome = () => {
    setView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <CartProvider>
      {view === "tracking" ? (
        <OrderTrackingPage onNavigateHome={navigateToHome} />
      ) : (
        <div className="min-h-screen bg-background">
          <Navbar onNavigateToTracking={navigateToTracking} />
          <main>
            <HeroSection />
            <TrustStrip />
            <ProductGrid />
            <CustomerReviews />
            <AboutSection />
          </main>
          <Footer />
          <CartDrawer />
          <CheckoutModal onNavigateToTracking={navigateToTracking} />
        </div>
      )}
      <Toaster richColors position="top-right" />
    </CartProvider>
  );
}
