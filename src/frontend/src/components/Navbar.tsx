import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Leaf, MapPin, Menu, ShoppingCart, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface NavbarProps {
  onNavigateToTracking: () => void;
}

export function Navbar({ onNavigateToTracking }: NavbarProps) {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "Shop", href: "#shop" },
    { label: "Reviews", href: "#reviews" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
          >
            <div className="w-8 h-8 rounded-lg bg-nutri-green flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-lg text-foreground tracking-tight">
                NutriNest
              </span>
              <p className="text-[10px] text-muted-foreground font-body leading-none -mt-0.5">
                Premium Dry Fruits
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium transition-colors font-body text-muted-foreground hover:text-foreground"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
            {/* Track Order */}
            <button
              type="button"
              onClick={onNavigateToTracking}
              className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors font-body border border-primary/30 rounded-full px-3 py-1 hover:bg-primary/5"
              data-ocid="nav.track_order.button"
            >
              <MapPin className="w-3.5 h-3.5" />
              Track Order
            </button>
          </nav>

          {/* Cart */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsCartOpen(true)}
              data-ocid="nav.cart.button"
              aria-label={`Open cart, ${totalItems} items`}
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-nutri-green text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {Math.round(totalItems)}
                </span>
              )}
            </Button>

            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-border bg-card"
          >
            <nav className="flex flex-col px-4 py-3 gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors font-body text-foreground"
                  onClick={() => setMobileOpen(false)}
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
              {/* Track Order mobile */}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onNavigateToTracking();
                }}
                className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/5 rounded-md transition-colors font-body text-left"
                data-ocid="nav.track_order_mobile.button"
              >
                <MapPin className="w-4 h-4" />
                Track Order
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
