import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";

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
];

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
  const totalReviews = 2418;
  const avgRating = 4.9;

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
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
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
      </div>
    </section>
  );
}
