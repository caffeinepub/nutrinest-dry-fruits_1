import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Quote, Star } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const reviews = [
  {
    id: 1,
    name: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    date: "2 weeks ago",
    product: "Almonds",
    review:
      "Absolutely love the quality! The almonds are so fresh and crunchy. I've been ordering for 3 months and every batch is consistently great. The wholesale price is unbeatable!",
    initials: "PS",
    verified: true,
  },
  {
    id: 2,
    name: "Rahul Mehta",
    location: "Delhi",
    rating: 5,
    date: "1 month ago",
    product: "Cashews",
    review:
      "The W320 cashews are exactly as described — whole, plump, and buttery. I run a bakery and NutriNest is now my go-to supplier. Fast delivery and amazing packaging.",
    initials: "RM",
    verified: true,
  },
  {
    id: 3,
    name: "Anjali Patel",
    location: "Ahmedabad",
    rating: 5,
    date: "3 weeks ago",
    product: "Pistachios",
    review:
      "The Iranian pistachios are out of this world! So much better than what you get in stores. The family loves them. Will definitely keep ordering. 10/10 recommend!",
    initials: "AP",
    verified: true,
  },
  {
    id: 4,
    name: "Vikram Singh",
    location: "Bengaluru",
    rating: 5,
    date: "1 week ago",
    product: "Mixed Nuts",
    review:
      "I ordered the Mixed Nuts bundle for Diwali gifting and everyone was impressed. The packaging was neat, delivery was super fast. Definitely ordering again for the next occasion!",
    initials: "VS",
    verified: true,
  },
  {
    id: 5,
    name: "Sunita Reddy",
    location: "Hyderabad",
    rating: 5,
    date: "5 days ago",
    product: "Dates",
    review:
      "The Medjool dates are incredibly fresh and naturally sweet. I use them for healthy snacking and making energy balls. So much better quality than supermarket dates!",
    initials: "SR",
    verified: true,
  },
  {
    id: 6,
    name: "Arjun Nair",
    location: "Kochi",
    rating: 4,
    date: "2 months ago",
    product: "Walnuts",
    review:
      "Great quality walnuts at a genuinely good price. I've compared with 4-5 other sellers and NutriNest wins on freshness every time. Very happy with my purchase!",
    initials: "AN",
    verified: true,
  },
  {
    id: 7,
    name: "Meera Krishnan",
    location: "Chennai",
    rating: 5,
    date: "4 days ago",
    product: "Dried Figs",
    review:
      "The dried figs are absolutely divine — so soft and naturally sweet. Perfect for my morning oatmeal. I've already recommended NutriNest to all my friends and colleagues!",
    initials: "MK",
    verified: true,
  },
  {
    id: 8,
    name: "Rohit Sharma",
    location: "Pune",
    rating: 5,
    date: "10 days ago",
    product: "Almonds",
    review:
      "I'm a fitness trainer and I recommend NutriNest almonds to all my clients. Top-grade quality, great freshness and the vacuum-sealed packaging keeps them crisp for weeks!",
    initials: "RS",
    verified: true,
  },
  {
    id: 9,
    name: "Kavita Joshi",
    location: "Delhi",
    rating: 5,
    date: "3 weeks ago",
    product: "Hazelnuts",
    review:
      "Finally found a source for premium hazelnuts in India! These are perfect for making homemade Nutella and baking. The flavor is rich and authentic. Will order in bulk next time.",
    initials: "KJ",
    verified: true,
  },
  {
    id: 10,
    name: "Amit Verma",
    location: "Hyderabad",
    rating: 5,
    date: "1 month ago",
    product: "Cashews",
    review:
      "We use NutriNest cashews for our restaurant's mithai preparations. Consistently premium quality and the bulk pricing is very competitive. Our chef won't use any other brand now.",
    initials: "AV",
    verified: true,
  },
  {
    id: 11,
    name: "Divya Nair",
    location: "Bangalore",
    rating: 5,
    date: "6 days ago",
    product: "Dried Apricots",
    review:
      "The Turkish dried apricots are amazing — so plump, bright orange, and bursting with flavour. My kids love them as healthy snacks after school. Repeat buyer for sure!",
    initials: "DN",
    verified: true,
  },
  {
    id: 12,
    name: "Sanjay Kapoor",
    location: "Mumbai",
    rating: 4,
    date: "5 weeks ago",
    product: "Mixed Nuts",
    review:
      "Really good quality mixed nuts. The pack has a great balance of almonds, cashews, and pistachios. Delivery was prompt and well-packaged. Slight delay once, but the quality makes up for it.",
    initials: "SK",
    verified: true,
  },
  {
    id: 13,
    name: "Pooja Agarwal",
    location: "Jaipur",
    rating: 5,
    date: "2 weeks ago",
    product: "Pistachios",
    review:
      "NutriNest pistachios are the best I've had in India. Large, perfectly roasted, and so much more flavourful than store brands. The family finishes them within days — always ordering more!",
    initials: "PA",
    verified: true,
  },
  {
    id: 14,
    name: "Kiran Patel",
    location: "Surat",
    rating: 5,
    date: "3 days ago",
    product: "Walnuts",
    review:
      "Ordered California walnuts and the quality is exceptional. Very light color, crisp, and no bitterness at all. I use them for baking and salads — perfect every time. Will definitely reorder!",
    initials: "KP",
    verified: true,
  },
  {
    id: 15,
    name: "Neha Gupta",
    location: "Noida",
    rating: 5,
    date: "1 week ago",
    product: "Dates",
    review:
      "I was skeptical ordering dates online but NutriNest proved me wrong. They arrived perfectly fresh and moist, beautifully packed. Amazing for making healthy desserts. My new favourite store!",
    initials: "NG",
    verified: true,
  },
  {
    id: 16,
    name: "Rajesh Kumar",
    location: "Lucknow",
    rating: 5,
    date: "2 months ago",
    product: "Almonds",
    review:
      "Ordering from NutriNest for over a year now. The consistency in quality is what keeps me coming back. Mamra almonds are top quality — fresh, crunchy, and exactly as described. Highly recommended!",
    initials: "RK",
    verified: true,
  },
];

const INITIAL_VISIBLE = 8;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i <= rating
              ? "fill-nutri-amber text-nutri-amber"
              : "fill-muted text-muted-foreground"
          }`}
        />
      ))}
    </div>
  );
}

export function CustomerReviews() {
  const [showAll, setShowAll] = useState(false);
  const totalReviews = 3247;
  const avgRating = 4.9;

  const visibleReviews = showAll ? reviews : reviews.slice(0, INITIAL_VISIBLE);

  return (
    <section id="reviews" className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-nutri-amber/10 text-amber-800 mb-3 font-body">
            Verified Reviews
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">
            What Our Customers Say
          </h2>

          {/* Overall rating summary */}
          <div className="inline-flex items-center gap-4 bg-card border border-border rounded-2xl px-6 py-4 shadow-card mt-2">
            <div className="text-center">
              <p className="text-4xl font-bold text-nutri-green font-heading">
                {avgRating}
              </p>
              <StarRating rating={5} />
              <p className="text-xs text-muted-foreground font-body mt-1">
                {totalReviews.toLocaleString("en-IN")}+ reviews
              </p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="text-left space-y-1">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center gap-2">
                  <span className="text-xs font-body text-muted-foreground w-3">
                    {star}
                  </span>
                  <Star className="w-3 h-3 fill-nutri-amber text-nutri-amber" />
                  <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-nutri-amber rounded-full"
                      style={{
                        width:
                          star === 5
                            ? "88%"
                            : star === 4
                              ? "9%"
                              : star === 3
                                ? "2%"
                                : "1%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleReviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: (i % INITIAL_VISIBLE) * 0.07,
                duration: 0.45,
              }}
              className="bg-card rounded-2xl border border-border p-6 shadow-card hover:shadow-card-hover transition-shadow duration-300 flex flex-col gap-4"
            >
              {/* Quote icon */}
              <Quote className="w-6 h-6 text-nutri-green/30 shrink-0" />

              {/* Review text */}
              <p className="text-sm text-foreground font-body leading-relaxed flex-1">
                "{review.review}"
              </p>

              {/* Rating + product */}
              <div className="flex items-center justify-between">
                <StarRating rating={review.rating} />
                <Badge
                  variant="secondary"
                  className="text-xs font-body bg-nutri-green/10 text-nutri-green border-0"
                >
                  {review.product}
                </Badge>
              </div>

              {/* Reviewer info */}
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <Avatar className="w-9 h-9">
                  <AvatarFallback className="bg-nutri-green text-white text-xs font-bold font-heading">
                    {review.initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold text-foreground font-heading truncate">
                      {review.name}
                    </p>
                    {review.verified && (
                      <span className="text-[10px] text-green-600 font-body shrink-0">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground font-body">
                    {review.location} · {review.date}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Show More / Show Less button */}
        {reviews.length > INITIAL_VISIBLE && (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-10 flex justify-center"
            >
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowAll((prev) => !prev)}
                className="gap-2 font-body font-semibold border-nutri-green/40 text-nutri-green hover:bg-nutri-green/10 hover:border-nutri-green transition-all duration-200"
                data-ocid="reviews-show-more-btn"
              >
                {showAll ? (
                  <>
                    Show Less <ChevronUp className="w-4 h-4" />
                  </>
                ) : (
                  <>
                    Show All {reviews.length} Reviews{" "}
                    <ChevronDown className="w-4 h-4" />
                  </>
                )}
              </Button>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
