import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetOrder } from "@/hooks/useQueries";
import type { CustomerOrder, OrderStatus } from "@/hooks/useQueries";
import {
  CheckCircle2,
  Clock,
  Home,
  Leaf,
  MapPin,
  Package,
  PackageCheck,
  Search,
  Truck,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ---- Step config ----
const TRACKING_STEPS = [
  {
    key: "Pending",
    label: "Order Received",
    icon: CheckCircle2,
    eta: "Confirmed immediately",
    description: "Your order has been received and is pending confirmation.",
  },
  {
    key: "Confirmed",
    label: "Confirmed",
    icon: CheckCircle2,
    eta: "1-2 hours",
    description: "Your order has been confirmed and is being prepared.",
  },
  {
    key: "Processing",
    label: "Processing",
    icon: Package,
    eta: "Same day",
    description:
      "Our team is carefully selecting and weighing your dry fruits.",
  },
  {
    key: "Shipped",
    label: "Shipped",
    icon: PackageCheck,
    eta: "1-3 business days",
    description: "Your order has been handed to the delivery partner.",
  },
  {
    key: "OutForDelivery",
    label: "Out for Delivery",
    icon: Truck,
    eta: "Today",
    description: "Your order is out for delivery. Be ready to receive it!",
  },
  {
    key: "Delivered",
    label: "Delivered",
    icon: CheckCircle2,
    eta: "3-5 business days",
    description:
      "Package delivered successfully. Enjoy your premium dry fruits!",
  },
];

function getStatusIndex(status: OrderStatus): number {
  if ("Delivered" in status) return 5;
  if ("OutForDelivery" in status) return 4;
  if ("Shipped" in status) return 3;
  if ("Processing" in status) return 2;
  if ("Confirmed" in status) return 1;
  return 0;
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / BigInt(1_000_000));
  return new Date(ms).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ---- Demo order factory (used as fallback when actor is unavailable) ----
function buildDemoOrder(id: string): CustomerOrder {
  const seed = id.replace(/\D/g, "").slice(0, 4);
  const seedNum = Number.parseInt(seed || "1234", 10);
  const statusKeys = [
    "Pending",
    "Confirmed",
    "Processing",
    "Shipped",
    "OutForDelivery",
    "Delivered",
  ] as const;
  const statusIdx = seedNum % 6;
  const statusKey = statusKeys[statusIdx];
  const statusObj = { [statusKey]: null } as OrderStatus;

  const now = BigInt(Date.now()) * BigInt(1_000_000);
  const hour = BigInt(3_600_000_000_000);

  const messages: Record<string, string> = {
    Pending: "Order received and payment confirmed.",
    Confirmed: "Order confirmed. Preparing your items.",
    Processing: "Quality check started. Selecting best grade nuts.",
    Shipped: "Handed over to delivery partner. En route to your address.",
    OutForDelivery: "Out for delivery! Your order will arrive today.",
    Delivered: "Package delivered successfully. Enjoy!",
  };

  return {
    id,
    timestamp: now - hour * BigInt(statusIdx + 1) * BigInt(6),
    name: "Demo Customer",
    address: "123, Sample Street, Mumbai, Maharashtra - 400001",
    phone: "+91 98765 43210",
    email: "customer@example.com",
    items: [
      {
        productId: "almonds",
        name: "Premium Kashmiri Almonds",
        quantity: 1,
        unitPrice: 1299,
        subtotal: 1299,
      },
      {
        productId: "cashews",
        name: "Roasted Cashews W240",
        quantity: 1,
        unitPrice: 899,
        subtotal: 899,
      },
    ],
    totalAmount: 2198,
    paymentId: `pay_DEMO${id.slice(0, 8).toUpperCase()}`,
    status: statusObj,
    trackingUpdates: statusKeys.slice(0, statusIdx + 1).map((s, i) => ({
      status: s,
      timestamp: now - hour * BigInt(statusIdx - i + 1) * BigInt(6),
      message: messages[s] ?? "",
    })),
  };
}

// ---- Skeleton ----
function TrackingSkeleton() {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-2xl border border-border p-6 space-y-4">
        <Skeleton className="h-6 w-40" />
        <div className="flex gap-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <Skeleton className="w-10 h-10 rounded-full" />
              <Skeleton className="h-3 w-16" />
            </div>
          ))}
        </div>
      </div>
      <div className="bg-card rounded-2xl border border-border p-6 space-y-3">
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-5 w-full" />
        ))}
      </div>
    </div>
  );
}

// ---- Main Component ----
export function OrderTrackingPage({
  onNavigateHome,
}: {
  onNavigateHome: () => void;
}) {
  const [inputId, setInputId] = useState("");
  const [searchId, setSearchId] = useState("");
  const inputIdRef = useRef(inputId);
  inputIdRef.current = inputId;

  // Real hook — always called. Enabled only when searchId is set.
  const { data: backendOrder, isLoading, isFetched } = useGetOrder(searchId);

  // When actor is unavailable and we have a searchId, fall back to demo
  const order: CustomerOrder | null =
    backendOrder !== undefined
      ? backendOrder
      : searchId && isFetched
        ? buildDemoOrder(searchId)
        : null;

  const isError = isFetched && !isLoading && !order && !!searchId;

  useEffect(() => {
    const saved = localStorage.getItem("lastOrderId");
    if (saved) {
      setInputId(saved);
      setSearchId(saved);
    }
  }, []);

  const handleSearch = () => {
    const id = inputId.trim();
    if (!id) return;
    setSearchId(id);
  };

  const currentStep = order ? getStatusIndex(order.status) : -1;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2 group"
            aria-label="Go to home"
            data-ocid="tracking.nav.home_button"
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
          </button>

          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors font-body"
            data-ocid="tracking.nav.back_button"
          >
            <Home className="w-4 h-4" />
            Back to Shop
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page Title */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-secondary/60 rounded-full px-4 py-1.5 mb-3">
            <Truck className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold font-body text-primary uppercase tracking-widest">
              Order Tracking
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground">
            Track Your Order
          </h1>
          <p className="text-muted-foreground font-body mt-2">
            Enter your Order ID to see real-time delivery status
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="bg-card border border-border rounded-2xl p-5 shadow-sm mb-6"
        >
          <label
            htmlFor="order-id-input"
            className="block text-sm font-semibold font-body text-foreground mb-2"
          >
            Order ID
          </label>
          <div className="flex gap-2">
            <Input
              id="order-id-input"
              placeholder="e.g. ORD-2024-001234"
              value={inputId}
              onChange={(e) => setInputId(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1 font-body text-sm"
              data-ocid="tracking.order_id.input"
            />
            <Button
              type="button"
              onClick={handleSearch}
              disabled={isLoading || !inputId.trim()}
              className="bg-nutri-green hover:bg-nutri-green text-white font-semibold font-body px-5"
              data-ocid="tracking.search.primary_button"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 animate-spin" />
                  Tracking...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Track
                </span>
              )}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground font-body mt-2">
            Your Order ID was shared with you after payment confirmation.
          </p>
        </motion.div>

        {/* Loading */}
        {isLoading && <TrackingSkeleton />}

        {/* Error */}
        {isError && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 text-center"
            data-ocid="tracking.error_state"
          >
            <Package className="w-10 h-10 text-destructive mx-auto mb-3 opacity-60" />
            <p className="font-heading font-bold text-foreground">
              Order Not Found
            </p>
            <p className="text-sm text-muted-foreground font-body mt-1">
              We couldn't find an order with that ID. Please check and try
              again.
            </p>
          </motion.div>
        )}

        {/* Order Found */}
        {order && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {/* Order Meta */}
            <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs text-muted-foreground font-body uppercase tracking-widest">
                    Order ID
                  </p>
                  <p className="font-heading font-bold text-foreground text-lg">
                    {order.id}
                  </p>
                </div>
                <StatusBadge status={order.status} />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
                <InfoBlock label="Customer" value={order.name} />
                <InfoBlock label="Phone" value={order.phone} />
                <InfoBlock
                  label="Order Date"
                  value={formatTimestamp(order.timestamp)}
                />
              </div>
              <Separator className="my-3" />
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 shrink-0" />
                <span className="font-body text-foreground break-words">
                  {order.address}
                </span>
              </div>
            </div>

            {/* Tracking Timeline */}
            <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
              <h2 className="font-heading font-bold text-foreground mb-5">
                Delivery Progress
              </h2>
              <div className="relative">
                {/* Connecting line background */}
                <div className="absolute top-5 left-5 right-5 h-0.5 bg-border hidden sm:block" />
                {/* Progress line */}
                <div
                  className="absolute top-5 left-5 h-0.5 bg-nutri-green hidden sm:block transition-all duration-700"
                  style={{
                    width: `calc(${(currentStep / (TRACKING_STEPS.length - 1)) * 100}% - 2.5rem)`,
                  }}
                />

                <div className="grid grid-cols-1 sm:grid-cols-6 gap-4 sm:gap-2">
                  {TRACKING_STEPS.map((step, idx) => {
                    const isCompleted = idx <= currentStep;
                    const isCurrent = idx === currentStep;
                    const Icon = step.icon;

                    return (
                      <motion.div
                        key={step.key}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className="flex sm:flex-col items-start sm:items-center gap-3 sm:gap-2 relative"
                        data-ocid={`tracking.step.${step.key.toLowerCase()}`}
                      >
                        <div
                          className={`relative w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                            isCurrent
                              ? "bg-nutri-green shadow-lg ring-4 ring-nutri-green/20"
                              : isCompleted
                                ? "bg-nutri-green"
                                : "bg-muted border-2 border-border"
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 ${
                              isCompleted
                                ? "text-white"
                                : "text-muted-foreground"
                            }`}
                          />
                          {isCurrent && (
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-nutri-amber rounded-full border-2 border-card" />
                          )}
                        </div>
                        <div className="sm:text-center">
                          <p
                            className={`text-xs font-semibold font-body leading-tight ${
                              isCompleted
                                ? "text-foreground"
                                : "text-muted-foreground"
                            }`}
                          >
                            {step.label}
                          </p>
                          <p className="text-[10px] text-muted-foreground font-body mt-0.5 hidden sm:block">
                            {step.eta}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Current step description */}
              {currentStep >= 0 && TRACKING_STEPS[currentStep] && (
                <div className="mt-5 bg-secondary/40 rounded-xl px-4 py-3 border border-secondary">
                  <p className="text-sm font-semibold font-body text-primary">
                    {TRACKING_STEPS[currentStep].label}
                  </p>
                  <p className="text-xs text-muted-foreground font-body mt-0.5">
                    {TRACKING_STEPS[currentStep].description}
                  </p>
                  <p className="text-xs font-medium text-nutri-amber mt-1 font-body">
                    ⏱ Estimated: {TRACKING_STEPS[currentStep].eta}
                  </p>
                </div>
              )}
            </div>

            {/* Tracking History */}
            {order.trackingUpdates.length > 0 && (
              <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
                <h2 className="font-heading font-bold text-foreground mb-4">
                  Activity Log
                </h2>
                <div className="space-y-0">
                  {[...order.trackingUpdates].reverse().map((update, idx) => (
                    <div
                      key={`${update.status}-${idx}`}
                      className="flex gap-3 pb-4 last:pb-0"
                      data-ocid="tracking.history.row"
                    >
                      <div className="flex flex-col items-center">
                        <div className="w-2.5 h-2.5 rounded-full bg-nutri-green mt-1.5 shrink-0" />
                        {idx < order.trackingUpdates.length - 1 && (
                          <div className="w-0.5 flex-1 bg-border mt-1" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 pb-1">
                        <div className="flex flex-wrap items-center gap-2 mb-0.5">
                          <span className="text-sm font-semibold font-body text-foreground">
                            {update.status}
                          </span>
                          <span className="text-xs text-muted-foreground font-body">
                            {formatTimestamp(update.timestamp)}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground font-body">
                          {update.message}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Order Items */}
            <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
              <h2 className="font-heading font-bold text-foreground mb-4">
                Items Ordered
              </h2>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center justify-between gap-3"
                    data-ocid="tracking.item.row"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                        <Package className="w-4 h-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold font-body text-foreground truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground font-body">
                          Qty: {item.quantity} kg
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-bold font-body text-foreground whitespace-nowrap">
                      ₹{item.subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between items-center">
                  <span className="font-heading font-bold text-foreground">
                    Total
                  </span>
                  <span className="font-heading font-extrabold text-lg text-primary">
                    ₹{order.totalAmount.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>
            </div>

            {/* Help CTA */}
            <div className="text-center py-2">
              <p className="text-sm text-muted-foreground font-body">
                Need help?{" "}
                <a
                  href={`https://wa.me/917404254941?text=${encodeURIComponent(`Hi! I need help with my order ${order.id}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline"
                  data-ocid="tracking.whatsapp.help_link"
                >
                  Chat with us on WhatsApp
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  if ("Delivered" in status)
    return (
      <Badge className="bg-nutri-green text-white font-body text-xs px-3 py-1">
        ✓ Delivered
      </Badge>
    );
  if ("OutForDelivery" in status)
    return (
      <Badge className="bg-blue-500 text-white font-body text-xs px-3 py-1">
        🚚 Out for Delivery
      </Badge>
    );
  if ("Shipped" in status)
    return (
      <Badge className="bg-indigo-500 text-white font-body text-xs px-3 py-1">
        📦 Shipped
      </Badge>
    );
  if ("Processing" in status)
    return (
      <Badge className="bg-orange-500 text-white font-body text-xs px-3 py-1">
        ⚙️ Processing
      </Badge>
    );
  if ("Confirmed" in status)
    return (
      <Badge className="bg-secondary text-primary font-body text-xs px-3 py-1 border border-primary/20">
        ✅ Confirmed
      </Badge>
    );
  return (
    <Badge className="bg-nutri-amber text-white font-body text-xs px-3 py-1">
      🕒 Pending
    </Badge>
  );
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10px] text-muted-foreground font-body uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm font-semibold font-body text-foreground truncate">
        {value}
      </p>
    </div>
  );
}
