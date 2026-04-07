import { BadgePercent, Leaf, ShieldCheck, Truck } from "lucide-react";
import { motion } from "motion/react";

const USPs = [
  {
    icon: BadgePercent,
    title: "Wholesale Prices",
    subtitle: "Direct from farm",
  },
  {
    icon: Leaf,
    title: "Farm Fresh Quality",
    subtitle: "No preservatives",
  },
  {
    icon: Truck,
    title: "Free Delivery",
    subtitle: "Orders above ₹1000",
  },
  {
    icon: ShieldCheck,
    title: "100% Natural",
    subtitle: "Certified organic",
  },
];

export function TrustStrip() {
  return (
    <section className="bg-nutri-green-light border-y border-border py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {USPs.map((usp, i) => (
            <motion.div
              key={usp.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="flex items-center gap-3 p-2"
            >
              <div className="w-10 h-10 rounded-xl bg-nutri-green/10 flex items-center justify-center shrink-0">
                <usp.icon className="w-5 h-5 text-nutri-green" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground font-heading">
                  {usp.title}
                </p>
                <p className="text-xs text-muted-foreground font-body">
                  {usp.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
