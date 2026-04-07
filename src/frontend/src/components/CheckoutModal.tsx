import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useCart } from "@/context/CartContext";
import { useActor } from "@/hooks/useActor";
import { CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface FormState {
  name: string;
  address: string;
  phone: string;
}

interface FormErrors {
  name?: string;
  address?: string;
  phone?: string;
}

export function CheckoutModal() {
  const { items, totalAmount, isCheckoutOpen, setIsCheckoutOpen, clearCart } =
    useCart();
  const { actor } = useActor();

  const [form, setForm] = useState<FormState>({
    name: "",
    address: "",
    phone: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isPlacing, setIsPlacing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.address.trim() || form.address.trim().length < 10)
      newErrors.address = "Please enter a complete address (min 10 characters)";
    if (!form.phone.trim() || !/^[+\d\s-]{10,15}$/.test(form.phone.trim()))
      newErrors.phone = "Please enter a valid phone number";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildWhatsAppMessage = () => {
    const lines: string[] = [
      "Hello! I'd like to place an order from NutriNest:",
      "",
      "*Order Details:*",
    ];

    for (const item of items) {
      const subtotal = item.pricePerKg * item.quantity;
      lines.push(
        `\u2022 ${item.productName}: ${
          item.quantity % 1 === 0 ? item.quantity : item.quantity.toFixed(1)
        } kg \u00d7 \u20b9${item.pricePerKg}/kg = \u20b9${subtotal.toLocaleString("en-IN")}`,
      );
    }

    lines.push("");
    lines.push(`*Total Amount: \u20b9${totalAmount.toLocaleString("en-IN")}*`);
    lines.push("");
    lines.push("*Payment Method: Cash on Delivery (COD)*");
    lines.push("");
    lines.push("*Customer Details:*");
    lines.push(`Name: ${form.name}`);
    lines.push(`Phone: ${form.phone}`);
    lines.push(`Address: ${form.address}`);

    return lines.join("\n");
  };

  const recordOrderInBackend = async () => {
    if (actor) {
      try {
        const orderItems = items.map((item) => ({
          productName: item.productName,
          quantity: BigInt(Math.round(item.quantity * 100)),
          price: BigInt(Math.round(item.pricePerKg * item.quantity)),
        }));
        await actor.placeOrder(form.name, form.address, form.phone, orderItems);
      } catch (err) {
        console.error("Backend order record error:", err);
      }
    }
  };

  const handleWhatsAppOrder = async () => {
    if (!validate()) return;
    setIsPlacing(true);
    try {
      await recordOrderInBackend();
      setIsSuccess(true);
      const message = buildWhatsAppMessage();
      const waUrl = `https://wa.me/917404254941?text=${encodeURIComponent(message)}`;
      setTimeout(() => {
        window.open(waUrl, "_blank", "noopener,noreferrer");
        clearCart();
        setIsCheckoutOpen(false);
        setIsSuccess(false);
        setForm({ name: "", address: "", phone: "" });
      }, 1500);
    } catch (err) {
      console.error("Order placement error:", err);
      toast.error("Failed to place order. Please try again.");
    } finally {
      setIsPlacing(false);
    }
  };

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  return (
    <Dialog
      open={isCheckoutOpen}
      onOpenChange={(open) => {
        if (!isPlacing) setIsCheckoutOpen(open);
      }}
    >
      <DialogContent className="max-w-lg w-full" data-ocid="checkout.dialog">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">
            Complete Your Order
          </DialogTitle>
        </DialogHeader>

        {isSuccess ? (
          <div
            className="flex flex-col items-center gap-4 py-8 text-center"
            data-ocid="checkout.success_state"
          >
            <CheckCircle2 className="w-16 h-16 text-nutri-green" />
            <div>
              <p className="font-heading font-bold text-lg text-foreground">
                Order Placed!
              </p>
              <p className="text-sm text-muted-foreground font-body mt-1">
                Redirecting you to WhatsApp to confirm your order...
              </p>
            </div>
          </div>
        ) : (
          <ScrollArea className="max-h-[75vh]">
            <div className="space-y-5 pr-2">
              {/* Order Summary */}
              <div>
                <h3 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
                  Order Summary
                </h3>
                <div className="space-y-2 bg-muted/40 rounded-xl p-3">
                  {items.map((item) => (
                    <div
                      key={item.productName}
                      className="flex justify-between text-sm"
                    >
                      <span className="font-body text-foreground">
                        {item.productName}{" "}
                        <span className="text-muted-foreground">
                          (
                          {item.quantity % 1 === 0
                            ? item.quantity
                            : item.quantity.toFixed(1)}{" "}
                          kg)
                        </span>
                      </span>
                      <span className="font-semibold font-body text-foreground">
                        \u20b9
                        {(item.pricePerKg * item.quantity).toLocaleString(
                          "en-IN",
                        )}
                      </span>
                    </div>
                  ))}
                  <Separator className="my-2" />
                  <div className="flex justify-between font-bold">
                    <span className="font-body text-foreground">Total</span>
                    <span className="text-nutri-green font-heading text-base">
                      \u20b9{totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              {/* COD Badge */}
              <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-xl px-4 py-3">
                <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0" />
                <div>
                  <p className="text-sm font-semibold font-body text-foreground">
                    Cash on Delivery (COD)
                  </p>
                  <p className="text-xs text-muted-foreground font-body">
                    Pay when your order arrives at your door
                  </p>
                </div>
              </div>

              {/* Form */}
              <div>
                <h3 className="font-heading font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
                  Delivery Details
                </h3>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="checkout-name" className="font-body">
                      Full Name *
                    </Label>
                    <Input
                      id="checkout-name"
                      placeholder="Enter your full name"
                      value={form.name}
                      onChange={handleChange("name")}
                      className="mt-1"
                      autoComplete="name"
                      data-ocid="checkout.name.input"
                    />
                    {errors.name && (
                      <p
                        className="text-xs text-destructive mt-1 font-body"
                        data-ocid="checkout.name.error_state"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="checkout-phone" className="font-body">
                      Phone Number *
                    </Label>
                    <Input
                      id="checkout-phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={form.phone}
                      onChange={handleChange("phone")}
                      className="mt-1"
                      autoComplete="tel"
                      data-ocid="checkout.phone.input"
                    />
                    {errors.phone && (
                      <p
                        className="text-xs text-destructive mt-1 font-body"
                        data-ocid="checkout.phone.error_state"
                      >
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="checkout-address" className="font-body">
                      Delivery Address *
                    </Label>
                    <Textarea
                      id="checkout-address"
                      placeholder="House no., Street, Area, City, State, PIN"
                      value={form.address}
                      onChange={handleChange("address")}
                      className="mt-1 resize-none"
                      rows={3}
                      autoComplete="street-address"
                      data-ocid="checkout.address.textarea"
                    />
                    {errors.address && (
                      <p
                        className="text-xs text-destructive mt-1 font-body"
                        data-ocid="checkout.address.error_state"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Place Order */}
              <Button
                className="w-full bg-[#25D366] hover:bg-[#20b858] text-white font-semibold font-body"
                size="lg"
                onClick={handleWhatsAppOrder}
                disabled={isPlacing || items.length === 0}
                data-ocid="checkout.place_order.primary_button"
              >
                {isPlacing ? (
                  <>
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  <>
                    <MessageCircle className="mr-2 w-4 h-4" />
                    Place Order via WhatsApp
                  </>
                )}
              </Button>

              <p className="text-xs text-center text-muted-foreground font-body pb-1">
                You'll be redirected to WhatsApp to confirm your order with us.
              </p>
            </div>
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}
