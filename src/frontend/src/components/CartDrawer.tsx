import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    totalAmount,
    setIsCheckoutOpen,
  } = useCart();

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent
        side="right"
        className="w-full sm:max-w-md flex flex-col"
        data-ocid="cart.sheet"
      >
        <SheetHeader className="pb-4">
          <SheetTitle className="font-heading flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-nutri-green" />
            Your Cart
            {items.length > 0 && (
              <span className="ml-1 text-sm font-normal text-muted-foreground">
                ({items.length} {items.length === 1 ? "item" : "items"})
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div
            className="flex-1 flex flex-col items-center justify-center gap-4 text-center"
            data-ocid="cart.empty_state"
          >
            <ShoppingBag className="w-16 h-16 text-muted" />
            <div>
              <p className="font-heading font-semibold text-foreground">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground font-body mt-1">
                Add some delicious dry fruits to get started!
              </p>
            </div>
            <Button
              variant="outline"
              onClick={() => setIsCartOpen(false)}
              className="border-nutri-green text-nutri-green hover:bg-nutri-green-light"
              data-ocid="cart.continue_shopping.button"
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="space-y-4">
                {items.map((item, i) => (
                  <div
                    key={item.productName}
                    className="flex gap-3 py-3"
                    data-ocid={`cart.item.${i + 1}`}
                  >
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-16 h-16 rounded-xl object-cover border border-border shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-semibold text-sm text-foreground truncate">
                        {item.productName}
                      </p>
                      <p className="text-xs text-muted-foreground font-body">
                        ₹{item.pricePerKg.toLocaleString("en-IN")}/kg
                      </p>

                      <div className="flex items-center justify-between mt-2">
                        {/* Qty stepper */}
                        <div className="flex items-center border border-border rounded-lg overflow-hidden">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productName,
                                Math.max(0.5, item.quantity - 0.5),
                              )
                            }
                            className="w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors"
                            aria-label="Decrease"
                            data-ocid={`cart.qty_decrement.${i + 1}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-10 text-center text-xs font-semibold font-body">
                            {item.quantity % 1 === 0
                              ? item.quantity
                              : item.quantity.toFixed(1)}
                            kg
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productName,
                                item.quantity + 0.5,
                              )
                            }
                            className="w-7 h-7 flex items-center justify-center hover:bg-muted transition-colors"
                            aria-label="Increase"
                            data-ocid={`cart.qty_increment.${i + 1}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="font-bold text-sm text-nutri-green font-heading">
                          ₹
                          {(item.pricePerKg * item.quantity).toLocaleString(
                            "en-IN",
                          )}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.productName)}
                      className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg hover:bg-destructive/10 hover:text-destructive transition-colors text-muted-foreground"
                      aria-label={`Remove ${item.productName}`}
                      data-ocid={`cart.delete_button.${i + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="pt-4 space-y-4">
              <Separator />
              <div className="flex justify-between items-center">
                <span className="font-body text-muted-foreground">
                  Subtotal
                </span>
                <span className="font-heading font-bold text-lg text-foreground">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
              {totalAmount < 1000 && (
                <p className="text-xs text-muted-foreground font-body text-center">
                  Add ₹{(1000 - totalAmount).toLocaleString("en-IN")} more for
                  free delivery
                </p>
              )}
              <Button
                className="w-full bg-nutri-green hover:bg-nutri-green-dark text-white font-semibold font-body shadow-green"
                size="lg"
                onClick={handleCheckout}
                data-ocid="cart.checkout.button"
              >
                Proceed to Checkout →
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
