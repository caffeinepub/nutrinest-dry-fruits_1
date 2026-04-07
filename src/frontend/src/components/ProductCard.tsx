import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import type { LocalProduct } from "@/data/products";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface ProductCardProps {
  product: LocalProduct;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  const decrement = () => setQty((q) => Math.max(0.5, q - 0.5));
  const increment = () => setQty((q) => Math.min(20, q + 0.5));

  const handleAddToCart = () => {
    addToCart({
      productName: product.name,
      pricePerKg: product.pricePerKg,
      quantity: qty,
      image: product.image,
      tagline: product.tagline,
    });
    toast.success(`${qty} kg ${product.name} added to cart!`, {
      description: `\u20b9${(product.pricePerKg * qty).toLocaleString("en-IN")} subtotal`,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.45 }}
      className="bg-card rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden flex flex-col"
      data-ocid={`products.item.${index + 1}`}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-nutri-amber text-white shadow-xs">
            {product.badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        <div>
          <h3 className="font-heading font-bold text-base text-foreground">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground font-body mt-0.5">
            {product.tagline}
          </p>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-nutri-green font-heading">
            ₹{product.pricePerKg.toLocaleString("en-IN")}
          </span>
          <span className="text-xs text-muted-foreground font-body">/kg</span>
        </div>

        {/* Qty stepper */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-body">
            Qty (kg):
          </span>
          <div className="flex items-center border border-border rounded-lg overflow-hidden">
            <button
              type="button"
              onClick={decrement}
              className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors text-foreground"
              aria-label="Decrease quantity"
              data-ocid={`products.qty_decrement.${index + 1}`}
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-10 text-center text-sm font-semibold font-body text-foreground">
              {qty % 1 === 0 ? qty : qty.toFixed(1)}
            </span>
            <button
              type="button"
              onClick={increment}
              className="w-8 h-8 flex items-center justify-center hover:bg-muted transition-colors text-foreground"
              aria-label="Increase quantity"
              data-ocid={`products.qty_increment.${index + 1}`}
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Subtotal */}
        <p className="text-xs text-muted-foreground font-body">
          Subtotal:{" "}
          <span className="font-semibold text-foreground">
            ₹{(product.pricePerKg * qty).toLocaleString("en-IN")}
          </span>
        </p>

        {/* Add to cart */}
        <Button
          className="mt-auto w-full bg-nutri-green hover:bg-nutri-green-dark text-white font-semibold font-body"
          onClick={handleAddToCart}
          data-ocid={`products.add_to_cart.${index + 1}`}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          Add to Cart
        </Button>
      </div>
    </motion.article>
  );
}
