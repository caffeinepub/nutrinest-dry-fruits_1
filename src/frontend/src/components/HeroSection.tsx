import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf, Star, TrendingDown } from "lucide-react";
import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section id="home" className="bg-background py-12 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="space-y-6"
          >
            {/* Floating badge */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-nutri-amber-light text-amber-900 border border-amber-200">
                <Leaf className="w-3 h-3" />
                Farm Fresh Guarantee
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-nutri-green-light text-green-900 border border-green-200">
                <TrendingDown className="w-3 h-3" />
                Wholesale Prices
              </span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight text-foreground">
              Premium Dry Fruits
              <br />
              <span className="text-nutri-green">at Wholesale</span>
              <br />
              Prices
            </h1>

            <p className="text-base md:text-lg text-muted-foreground font-body leading-relaxed max-w-lg">
              Sourced directly from farms. No middlemen, no markup — just the
              freshest almonds, cashews, pistachios, and more delivered to your
              doorstep.
            </p>

            {/* Star rating */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-nutri-amber text-nutri-amber"
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground font-body">
                <strong className="text-foreground">4.9/5</strong> from 2,400+
                happy customers
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                className="bg-nutri-green hover:bg-nutri-green-dark text-white font-semibold shadow-green px-8 font-body"
                onClick={() =>
                  document
                    .getElementById("shop")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-ocid="hero.primary_button"
              >
                Shop Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-nutri-green text-nutri-green hover:bg-nutri-green-light font-semibold px-8 font-body"
                onClick={() =>
                  document
                    .getElementById("about")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-ocid="hero.secondary_button"
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          {/* Right: Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-card-hover">
              <img
                src="/assets/generated/hero-banner.dim_1200x600.jpg"
                alt="Assorted premium dry fruits"
                className="w-full h-[420px] object-cover"
                loading="eager"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating price card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute -bottom-4 -left-4 bg-card rounded-2xl p-4 shadow-card border border-border"
            >
              <p className="text-xs text-muted-foreground font-body">
                Premium Almonds
              </p>
              <p className="text-xl font-bold text-nutri-green font-heading">
                ₹700/kg
              </p>
              <p className="text-xs text-muted-foreground line-through font-body">
                ₹950/kg
              </p>
            </motion.div>

            {/* Floating farm fresh badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="absolute -top-4 -right-4 bg-nutri-amber text-white rounded-2xl px-4 py-2 shadow-card"
            >
              <div className="flex items-center gap-1.5">
                <Leaf className="w-4 h-4" />
                <span className="text-sm font-bold font-body">
                  100% Natural
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
