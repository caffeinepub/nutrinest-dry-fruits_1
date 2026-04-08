import { Badge } from "@/components/ui/badge";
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
import { usePlaceOrder } from "@/hooks/useQueries";
import {
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Loader2,
  MapPin,
  Package,
  Phone,
  Shield,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface FormState {
  name: string;
  address: string;
  phone: string;
  email: string;
}

interface FormErrors {
  name?: string;
  address?: string;
  phone?: string;
  email?: string;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: { color: string };
  handler: (response: RazorpayResponse) => void;
  modal: {
    ondismiss: () => void;
  };
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

interface RazorpayInstance {
  open: () => void;
}

const RAZORPAY_KEY = "rzp_live_SZL0eoBz1FkBZM";

function loadRazorpay(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function getStatusLabel(statusKey: string): { label: string; color: string } {
  const map: Record<string, { label: string; color: string }> = {
    Pending: { label: "Order Received", color: "bg-amber-100 text-amber-800" },
    Confirmed: { label: "Confirmed", color: "bg-blue-100 text-blue-800" },
    Processing: { label: "Processing", color: "bg-purple-100 text-purple-800" },
    Shipped: { label: "Shipped", color: "bg-indigo-100 text-indigo-800" },
    OutForDelivery: {
      label: "Out for Delivery",
      color: "bg-orange-100 text-orange-800",
    },
    Delivered: { label: "Delivered", color: "bg-green-100 text-green-800" },
    Cancelled: { label: "Cancelled", color: "bg-red-100 text-red-800" },
  };
  return (
    map[statusKey] ?? {
      label: statusKey,
      color: "bg-muted text-muted-foreground",
    }
  );
}

const TRACKING_STEPS = [
  "Pending",
  "Confirmed",
  "Processing",
  "Shipped",
  "OutForDelivery",
  "Delivered",
];

export function CheckoutModal({
  onNavigateToTracking,
}: {
  onNavigateToTracking?: () => void;
}) {
  const { items, totalAmount, isCheckoutOpen, setIsCheckoutOpen, clearCart } =
    useCart();
  const placeOrderMutation = usePlaceOrder();

  const [form, setForm] = useState<FormState>({
    name: "",
    address: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (
      !form.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    )
      newErrors.email = "Please enter a valid email address";
    if (!form.phone.trim() || !/^[+\d\s-]{10,15}$/.test(form.phone.trim()))
      newErrors.phone = "Please enter a valid phone number";
    if (!form.address.trim() || form.address.trim().length < 10)
      newErrors.address = "Please enter your complete delivery address";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayNow = async () => {
    if (!validate()) return;
    setPaymentError(null);
    setIsProcessing(true);

    const loaded = await loadRazorpay();
    if (!loaded) {
      setPaymentError(
        "Payment service unavailable. Please check your internet connection.",
      );
      setIsProcessing(false);
      return;
    }

    const amountInPaise = Math.round(totalAmount * 100);

    const options: RazorpayOptions = {
      key: RAZORPAY_KEY,
      amount: amountInPaise,
      currency: "INR",
      name: "NutriNest",
      description: "Premium Dry Fruits Order",
      prefill: {
        name: form.name,
        email: form.email,
        contact: form.phone,
      },
      theme: { color: "#2d6a4f" },
      handler: async (response: RazorpayResponse) => {
        try {
          const orderItems = items.map((item) => ({
            productId: item.productName.toLowerCase().replace(/\s+/g, "-"),
            name: item.productName,
            quantity: item.quantity,
            unitPrice: item.pricePerKg,
            subtotal: item.pricePerKg * item.quantity,
          }));

          const orderId = await placeOrderMutation.mutateAsync({
            name: form.name,
            address: form.address,
            phone: form.phone,
            email: form.email,
            items: orderItems,
            totalAmount,
            paymentId: response.razorpay_payment_id,
          });

          localStorage.setItem("lastOrderId", orderId);
          setConfirmedOrderId(orderId);
          clearCart();
          toast.success("Order placed successfully!");
        } catch (err) {
          console.error("Order placement error:", err);
          toast.error(
            "Payment received but order placement failed. Please contact support.",
          );
        } finally {
          setIsProcessing(false);
        }
      },
      modal: {
        ondismiss: () => {
          setIsProcessing(false);
          toast.info("Payment cancelled. Your cart is safe.");
        },
      },
    };

    try {
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error("Razorpay init error:", err);
      setPaymentError("Failed to open payment window. Please try again.");
      setIsProcessing(false);
    }
  };

  const handleChange =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const handleClose = () => {
    if (isProcessing) return;
    setIsCheckoutOpen(false);
    if (confirmedOrderId) {
      setConfirmedOrderId(null);
      setForm({ name: "", address: "", phone: "", email: "" });
    }
  };

  const handleViewTracking = () => {
    if (confirmedOrderId) {
      localStorage.setItem("lastOrderId", confirmedOrderId);
      setIsCheckoutOpen(false);
      if (onNavigateToTracking) {
        onNavigateToTracking();
      }
    }
  };

  return (
    <Dialog open={isCheckoutOpen} onOpenChange={handleClose}>
      <DialogContent
        className="max-w-lg w-full p-0 overflow-hidden"
        data-ocid="checkout.dialog"
      >
        {/* Header */}
        <div className="bg-card border-b px-6 pt-6 pb-4">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              {confirmedOrderId ? "Order Confirmed!" : "Complete Your Order"}
            </DialogTitle>
          </DialogHeader>
        </div>

        {confirmedOrderId ? (
          /* ── Success State ── */
          <div
            className="px-6 py-8 space-y-6"
            data-ocid="checkout.success_state"
          >
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="w-20 h-20 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground">
                  Payment Successful!
                </h3>
                <p className="text-sm text-muted-foreground font-body mt-1">
                  Your premium dry fruits order is confirmed.
                </p>
              </div>
            </div>

            <div className="bg-muted/40 rounded-xl p-4 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-body text-muted-foreground">
                  Order ID
                </span>
                <span className="font-heading font-semibold text-foreground text-xs font-mono">
                  {confirmedOrderId}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="font-body text-muted-foreground">
                  Amount Paid
                </span>
                <span className="font-heading font-bold text-primary">
                  ₹{totalAmount > 0 ? totalAmount.toLocaleString("en-IN") : "—"}
                </span>
              </div>
              <Separator />
              <div className="flex items-center gap-2 pt-1">
                <Badge
                  variant="secondary"
                  className="text-xs font-body bg-green-50 text-green-700 border-green-200"
                >
                  ✓ Payment Verified
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-xs font-body bg-blue-50 text-blue-700 border-blue-200"
                >
                  Order Processing
                </Badge>
              </div>
            </div>

            {/* Tracking Timeline Preview */}
            <div className="space-y-2">
              <p className="text-xs font-heading font-semibold text-muted-foreground uppercase tracking-wide">
                Order Progress
              </p>
              <div className="flex items-center gap-1">
                {TRACKING_STEPS.map((step, idx) => {
                  const active = idx === 0;
                  const { label } = getStatusLabel(step);
                  return (
                    <div
                      key={step}
                      className="flex items-center flex-1 min-w-0"
                    >
                      <div className="flex flex-col items-center flex-1 min-w-0">
                        <div
                          className={`w-3 h-3 rounded-full border-2 flex-shrink-0 ${
                            active
                              ? "bg-primary border-primary"
                              : "bg-muted border-border"
                          }`}
                        />
                        <span className="text-[9px] font-body text-muted-foreground text-center mt-0.5 leading-tight truncate w-full px-0.5">
                          {label}
                        </span>
                      </div>
                      {idx < TRACKING_STEPS.length - 1 && (
                        <div
                          className={`h-0.5 flex-1 mx-0.5 ${active ? "bg-primary/40" : "bg-border"}`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Button
                className="w-full font-body font-semibold"
                onClick={handleViewTracking}
                data-ocid="checkout.view_tracking.button"
              >
                <ExternalLink className="mr-2 w-4 h-4" />
                Track Your Order
              </Button>
              <Button
                variant="outline"
                className="w-full font-body"
                onClick={handleClose}
                data-ocid="checkout.close.button"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        ) : (
          /* ── Checkout Form ── */
          <ScrollArea className="max-h-[80vh]">
            <div className="px-6 py-5 space-y-5">
              {/* Order Summary */}
              <div>
                <h3 className="font-heading font-semibold text-xs text-muted-foreground uppercase tracking-wide mb-3">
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
                        ₹
                        {(item.pricePerKg * item.quantity).toLocaleString(
                          "en-IN",
                        )}
                      </span>
                    </div>
                  ))}
                  <Separator className="my-2" />
                  <div className="flex justify-between font-bold">
                    <span className="font-body text-foreground">Total</span>
                    <span className="text-primary font-heading text-base">
                      ₹{totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Secure Payment Badge */}
              <div className="flex items-center gap-3 bg-primary/5 border border-primary/20 rounded-xl px-4 py-3">
                <Shield className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="text-sm font-semibold font-body text-foreground">
                    Secure Online Payment
                  </p>
                  <p className="text-xs text-muted-foreground font-body">
                    Pay safely via UPI, cards, or net banking through Razorpay
                  </p>
                </div>
                <div className="ml-auto">
                  <CreditCard className="w-5 h-5 text-muted-foreground" />
                </div>
              </div>

              {/* Form */}
              <div>
                <h3 className="font-heading font-semibold text-xs text-muted-foreground uppercase tracking-wide mb-3">
                  Delivery Details
                </h3>
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <Label
                      htmlFor="checkout-name"
                      className="font-body flex items-center gap-1.5"
                    >
                      <User className="w-3 h-3" />
                      Full Name <span className="text-destructive">*</span>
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

                  {/* Email */}
                  <div>
                    <Label
                      htmlFor="checkout-email"
                      className="font-body flex items-center gap-1.5"
                    >
                      <span className="text-xs">@</span>
                      Email Address <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="checkout-email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange("email")}
                      className="mt-1"
                      autoComplete="email"
                      data-ocid="checkout.email.input"
                    />
                    {errors.email && (
                      <p
                        className="text-xs text-destructive mt-1 font-body"
                        data-ocid="checkout.email.error_state"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <Label
                      htmlFor="checkout-phone"
                      className="font-body flex items-center gap-1.5"
                    >
                      <Phone className="w-3 h-3" />
                      Phone Number <span className="text-destructive">*</span>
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

                  {/* Address */}
                  <div>
                    <Label
                      htmlFor="checkout-address"
                      className="font-body flex items-center gap-1.5"
                    >
                      <MapPin className="w-3 h-3" />
                      Delivery Address{" "}
                      <span className="text-destructive">*</span>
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

              {/* Payment Error */}
              {paymentError && (
                <div className="bg-destructive/10 border border-destructive/30 rounded-lg px-4 py-3 text-sm text-destructive font-body">
                  {paymentError}
                </div>
              )}

              {/* Pay Button */}
              <Button
                className="w-full font-semibold font-body text-base h-12"
                size="lg"
                onClick={handlePayNow}
                disabled={isProcessing || items.length === 0}
                data-ocid="checkout.pay_now.primary_button"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                    Opening Payment...
                  </>
                ) : (
                  <>
                    <CreditCard className="mr-2 w-4 h-4" />
                    Pay ₹{totalAmount.toLocaleString("en-IN")} Securely
                  </>
                )}
              </Button>

              <div className="flex items-center justify-center gap-4 pb-2">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-body">
                  <Shield className="w-3 h-3" />
                  256-bit SSL
                </div>
                <div className="w-px h-3 bg-border" />
                <span className="text-xs text-muted-foreground font-body">
                  UPI · Cards · Net Banking
                </span>
                <div className="w-px h-3 bg-border" />
                <span className="text-xs text-muted-foreground font-body">
                  Powered by Razorpay
                </span>
              </div>
            </div>
          </ScrollArea>
        )}
      </DialogContent>
    </Dialog>
  );
}
