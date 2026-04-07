import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { LOCAL_PRODUCTS } from "@/data/products";
import { Clock, Gift, Percent, ShoppingCart, Tag, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const OFFERS = [
  {
    id: "combo1",
    title: "Healthy Nut Trio",
    subtitle: "Almonds + Cashews + Walnuts",
    description: "Our bestselling trio — ideal for daily snacking and gifting.",
    originalPrice: 2450,
    offerPrice: 1999,
    discount: 18,
    badge: "Most Popular",
    badgeColor: "bg-nutri-green text-white",
    items: ["Almonds", "Cashews", "Walnuts"],
    quantities: [1, 1, 1],
    icon: Gift,
    gradient: "from-green-50 to-emerald-100",
    borderColor: "border-green-200",
  },
  {
    id: "combo2",
    title: "Festive Mega Pack",
    subtitle: "All 6 Classic Nuts",
    description:
      "The complete premium collection — perfect for Diwali & celebrations.",
    originalPrice: 4800,
    offerPrice: 3799,
    discount: 21,
    badge: "Best Value",
    badgeColor: "bg-nutri-amber text-white",
    items: [
      "Almonds",
      "Cashews",
      "Pistachios",
      "Walnuts",
      "Raisins",
      "Mixed Nuts",
    ],
    quantities: [1, 1, 1, 1, 1, 1],
    icon: Zap,
    gradient: "from-amber-50 to-orange-100",
    borderColor: "border-amber-200",
  },
  {
    id: "combo3",
    title: "Exotic Discovery Box",
    subtitle: "Dates + Figs + Apricots + Cranberries",
    description: "Explore the world of exotic dried fruits in one curated box.",
    originalPrice: 2500,
    offerPrice: 1999,
    discount: 20,
    badge: "New Launch",
    badgeColor: "bg-purple-600 text-white",
    items: ["Dates", "Dried Figs", "Dried Apricots", "Cranberries"],
    quantities: [1, 1, 1, 1],
    icon: Tag,
    gradient: "from-purple-50 to-violet-100",
    borderColor: "border-purple-200",
  },
];

const TIME_UNITS: Array<{
  key: "h" | "m" | "s";
  label: string;
  isLast: boolean;
}> = [
  { key: "h", label: "hours", isLast: false },
  { key: "m", label: "minutes", isLast: false },
  { key: "s", label: "seconds", isLast: true },
];

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ h: 23, m: 59, s: 59 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        const { h, m, s } = prev;
        if (s > 0) return { h, m, s: s - 1 };
        if (m > 0) return { h, m: m - 1, s: 59 };
        if (h > 0) return { h: h - 1, m: 59, s: 59 };
        return { h: 23, m: 59, s: 59 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex items-center gap-2">
      <Clock className="w-4 h-4 text-red-500" />
      <span className="text-sm font-body text-muted-foreground">
        Offer ends in:
      </span>
      <div className="flex items-center gap-1">
        {TIME_UNITS.map(({ key, isLast }) => (
          <span key={key} className="flex items-center gap-1">
            <span className="bg-foreground text-background text-xs font-bold font-heading px-2 py-0.5 rounded-md tabular-nums">
              {pad(timeLeft[key])}
            </span>
            {!isLast && (
              <span className="text-foreground font-bold text-sm">:</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

export function OffersSection() {
  const { addToCart } = useCart();

  const handleAddCombo = (offer: (typeof OFFERS)[0]) => {
    for (let i = 0; i < offer.items.length; i++) {
      const itemName = offer.items[i];
      const product = LOCAL_PRODUCTS.find((p) => p.name === itemName);
      if (product) {
        addToCart({
          productName: product.name,
          pricePerKg:
            Math.round((offer.offerPrice / offer.items.length / 100) * 100) /
            100,
          quantity: offer.quantities[i],
          image: product.image,
          tagline: product.tagline,
        });
      }
    }
    toast.success(`${offer.title} added to cart!`, {
      description: `\u20b9${offer.offerPrice.toLocaleString("en-IN")} \u2014 Save \u20b9${(offer.originalPrice - offer.offerPrice).toLocaleString("en-IN")}`,
    });
  };

  return (
    <section id="offers" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-4"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-red-50 text-red-600 border border-red-100 mb-3 font-body">
            <Percent className="w-3 h-3" />
            Limited Time Offers
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground">
            Special Combo Deals
          </h2>
          <p className="mt-3 text-muted-foreground font-body max-w-xl mx-auto">
            Save more when you buy more. Curated packs for every occasion.
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-10"
        >
          <div className="bg-card border border-border rounded-full px-5 py-2.5 shadow-card">
            <CountdownTimer />
          </div>
        </motion.div>

        {/* Offer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OFFERS.map((offer, i) => {
            const OfferIcon = offer.icon;
            const savings = offer.originalPrice - offer.offerPrice;

            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                className={`relative bg-gradient-to-br ${offer.gradient} rounded-2xl border-2 ${offer.borderColor} p-6 flex flex-col gap-4 hover:shadow-card-hover transition-shadow duration-300`}
              >
                {/* Badge */}
                <div className="flex items-start justify-between">
                  <div
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${offer.badgeColor} font-body`}
                  >
                    <OfferIcon className="w-3 h-3" />
                    {offer.badge}
                  </div>
                  <div className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full font-body">
                    -{offer.discount}%
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-heading font-bold text-xl text-foreground">
                    {offer.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body mt-0.5">
                    {offer.subtitle}
                  </p>
                  <p className="text-sm text-foreground/70 font-body mt-2 leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                {/* Items included */}
                <div className="flex flex-wrap gap-1.5">
                  {offer.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs bg-white/60 text-foreground border border-white/80 px-2 py-0.5 rounded-full font-body"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Pricing */}
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-nutri-green font-heading">
                    \u20b9{offer.offerPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm text-muted-foreground line-through font-body">
                    \u20b9{offer.originalPrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs text-green-600 font-semibold font-body">
                    Save \u20b9{savings.toLocaleString("en-IN")}
                  </span>
                </div>

                {/* CTA */}
                <Button
                  className="w-full bg-foreground hover:bg-foreground/90 text-background font-semibold font-body"
                  onClick={() => handleAddCombo(offer)}
                  data-ocid={`offers.add_combo.${offer.id}`}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Grab This Deal
                </Button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-10 bg-nutri-green rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="text-white text-center sm:text-left">
            <p className="font-heading font-bold text-lg">
              \ud83c\udf81 Free Delivery on Orders Above \u20b91,000
            </p>
            <p className="text-sm text-white/80 font-body mt-0.5">
              Use code{" "}
              <span className="font-bold bg-white/20 px-2 py-0.5 rounded font-heading">
                NUTRI10
              </span>{" "}
              for an extra 10% off your first order!
            </p>
          </div>
          <Button
            variant="secondary"
            size="lg"
            className="bg-white text-nutri-green hover:bg-white/90 font-bold font-body shrink-0"
            onClick={() =>
              document
                .getElementById("shop")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Shop Now
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
