import { Award, Leaf, MapPin, Users } from "lucide-react";
import { motion } from "motion/react";

const stats = [
  { label: "Happy Customers", value: "12,000+", icon: Users },
  { label: "Farm Partners", value: "50+", icon: MapPin },
  { label: "Years of Excellence", value: "8+", icon: Award },
  { label: "Products", value: "25+", icon: Leaf },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 bg-nutri-green-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-nutri-green/10 text-nutri-green mb-4 font-body">
              Our Story
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
              Farm to Table,
              <br />
              <span className="text-nutri-green">No Middlemen</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed mb-6">
              NutriNest was born from a simple belief: premium dry fruits
              shouldn't come with premium markups. We work directly with farmers
              across Kashmir, Afghanistan, and California to bring you the
              freshest nuts and dry fruits at honest wholesale prices.
            </p>
            <p className="text-muted-foreground font-body leading-relaxed">
              Every batch is carefully hand-sorted, quality-tested for
              freshness, and packed to order — ensuring you get the best
              possible quality without artificial additives or preservatives.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.08, duration: 0.4 }}
                className="bg-card rounded-2xl p-5 border border-border shadow-card"
              >
                <stat.icon className="w-6 h-6 text-nutri-green mb-2" />
                <p className="font-heading font-bold text-2xl text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground font-body mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
