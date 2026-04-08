import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, Copy, Package, Truck } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

interface OrderItem {
  productName: string;
  quantity: number;
  pricePerKg: number;
}

interface OrderConfirmationProps {
  orderId: string;
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
  paymentId?: string;
  onTrackOrder: () => void;
  onContinueShopping: () => void;
}

export function OrderConfirmation({
  orderId,
  customerName,
  items,
  totalAmount,
  paymentId,
  onTrackOrder,
  onContinueShopping,
}: OrderConfirmationProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(orderId);
      setCopied(true);
      toast.success("Order ID copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy Order ID");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <div className="bg-card border border-border rounded-3xl shadow-lg overflow-hidden">
          {/* Green Header */}
          <div className="bg-nutri-green px-6 py-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3"
            >
              <CheckCircle2 className="w-9 h-9 text-white" />
            </motion.div>
            <h1 className="font-heading font-extrabold text-2xl text-white">
              Order Placed!
            </h1>
            <p className="text-white/80 font-body text-sm mt-1">
              Thank you, {customerName.split(" ")[0]}! Your premium dry fruits
              are on their way.
            </p>
          </div>

          <div className="px-6 py-5 space-y-5">
            {/* Order ID */}
            <div
              className="bg-secondary/40 border border-secondary rounded-2xl px-4 py-4 text-center"
              data-ocid="order-confirmation.order_id_block"
            >
              <p className="text-xs text-muted-foreground font-body uppercase tracking-widest mb-1">
                Your Order ID
              </p>
              <div className="flex items-center justify-center gap-2">
                <span className="font-heading font-extrabold text-xl text-foreground">
                  {orderId}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded"
                  aria-label="Copy Order ID"
                  data-ocid="order-confirmation.copy_id.button"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              {copied && (
                <p className="text-xs text-primary font-body mt-1">Copied!</p>
              )}
              <p className="text-xs text-muted-foreground font-body mt-2">
                Save this ID to track your order anytime.
              </p>
            </div>

            {/* Order Summary */}
            <div>
              <h3 className="text-xs text-muted-foreground font-body uppercase tracking-widest mb-2">
                Order Summary
              </h3>
              <div className="space-y-2">
                {items.map((item) => (
                  <div
                    key={item.productName}
                    className="flex items-center justify-between text-sm"
                    data-ocid="order-confirmation.item.row"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Package className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                      <span className="font-body text-foreground truncate">
                        {item.productName}
                        <span className="text-muted-foreground ml-1">
                          (
                          {item.quantity % 1 === 0
                            ? item.quantity
                            : item.quantity.toFixed(1)}{" "}
                          kg)
                        </span>
                      </span>
                    </div>
                    <span className="font-semibold font-body text-foreground whitespace-nowrap ml-2">
                      ₹
                      {(item.pricePerKg * item.quantity).toLocaleString(
                        "en-IN",
                      )}
                    </span>
                  </div>
                ))}
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between font-bold">
                <span className="font-body text-foreground">Total Paid</span>
                <span className="font-heading text-base text-primary">
                  ₹{totalAmount.toLocaleString("en-IN")}
                </span>
              </div>
              {paymentId && (
                <p className="text-xs text-muted-foreground font-body mt-1">
                  Payment ID:{" "}
                  <span className="font-mono text-foreground">{paymentId}</span>
                </p>
              )}
            </div>

            {/* Delivery Notice */}
            <div className="flex gap-3 bg-muted/40 rounded-xl p-3 border border-border">
              <Truck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold font-body text-foreground">
                  Estimated Delivery: 3-5 Business Days
                </p>
                <p className="text-xs text-muted-foreground font-body mt-0.5">
                  You'll receive updates as your order progresses.
                </p>
              </div>
            </div>

            {/* Status Badge */}
            <div className="flex items-center justify-center">
              <Badge className="bg-secondary text-primary border border-primary/20 font-body px-4 py-1.5">
                ✅ Order Confirmed
              </Badge>
            </div>

            {/* CTAs */}
            <div className="space-y-2 pt-1">
              <Button
                type="button"
                className="w-full bg-nutri-green hover:bg-nutri-green text-white font-semibold font-body"
                size="lg"
                onClick={onTrackOrder}
                data-ocid="order-confirmation.track_order.primary_button"
              >
                <Truck className="mr-2 w-4 h-4" />
                Track My Order
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full font-body"
                onClick={onContinueShopping}
                data-ocid="order-confirmation.continue_shopping.button"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
