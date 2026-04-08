export interface LocalProduct {
  name: string;
  pricePerKg: number;
  tagline: string;
  description: string;
  image: string;
  badge?: string;
  unit: string;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  category: "nuts" | "dried-fruits" | "seeds-others";
}

export const LOCAL_PRODUCTS: LocalProduct[] = [
  {
    name: "Almonds",
    pricePerKg: 700,
    tagline: "California Premium Grade",
    description:
      "Rich in Vitamin E, magnesium & healthy fats. Perfect for snacking and cooking.",
    image: "/assets/generated/almonds.dim_600x600.jpg",
    badge: "Best Seller",
    unit: "kg",
    originalPrice: 950,
    rating: 4.9,
    reviewCount: 2847,
    category: "nuts",
  },
  {
    name: "Cashews",
    pricePerKg: 850,
    tagline: "Whole W320 Grade",
    description:
      "Buttery smooth cashews packed with protein and essential minerals.",
    image: "/assets/generated/cashews.dim_600x600.jpg",
    badge: "Popular",
    unit: "kg",
    originalPrice: 1100,
    rating: 4.8,
    reviewCount: 2134,
    category: "nuts",
  },
  {
    name: "Pistachios",
    pricePerKg: 1200,
    tagline: "Iranian & Roasted",
    description:
      "Naturally salted pistachios, rich in antioxidants and heart-healthy nutrients.",
    image: "/assets/generated/pistachios.dim_600x600.jpg",
    badge: "Premium",
    unit: "kg",
    originalPrice: 1500,
    rating: 4.9,
    reviewCount: 1892,
    category: "nuts",
  },
  {
    name: "Walnuts",
    pricePerKg: 900,
    tagline: "Chile Light Halves",
    description:
      "High in omega-3 fatty acids, perfect for brain health and daily nutrition.",
    image: "/assets/generated/walnuts.dim_600x600.jpg",
    unit: "kg",
    originalPrice: 1150,
    rating: 4.7,
    reviewCount: 1567,
    category: "nuts",
  },
  {
    name: "Raisins",
    pricePerKg: 400,
    tagline: "Seedless Golden Variety",
    description:
      "Sun-dried, naturally sweet raisins loaded with iron and natural energy.",
    image: "/assets/generated/raisins.dim_600x600.jpg",
    badge: "Value Pick",
    unit: "kg",
    originalPrice: 550,
    rating: 4.6,
    reviewCount: 3241,
    category: "dried-fruits",
  },
  {
    name: "Mixed Nuts",
    pricePerKg: 750,
    tagline: "Premium Assorted Blend",
    description:
      "A carefully curated mix of almonds, cashews, pistachios and walnuts.",
    image: "/assets/generated/mixed-nuts.dim_600x600.jpg",
    badge: "Bestseller",
    unit: "kg",
    originalPrice: 1000,
    rating: 4.8,
    reviewCount: 1983,
    category: "nuts",
  },
  {
    name: "Dates",
    pricePerKg: 600,
    tagline: "Medjool Premium Variety",
    description:
      "Naturally sweet Medjool dates, rich in fiber, potassium and antioxidants. Perfect energy booster.",
    image: "/assets/generated/dates.dim_600x600.jpg",
    badge: "New",
    unit: "kg",
    originalPrice: 800,
    rating: 4.9,
    reviewCount: 1456,
    category: "dried-fruits",
  },
  {
    name: "Dried Figs",
    pricePerKg: 650,
    tagline: "Turkish Soft Figs",
    description:
      "Tender sun-dried Turkish figs packed with calcium, iron and dietary fiber.",
    image: "/assets/generated/figs.dim_600x600.jpg",
    badge: "New",
    unit: "kg",
    originalPrice: 850,
    rating: 4.7,
    reviewCount: 987,
    category: "dried-fruits",
  },
  {
    name: "Dried Apricots",
    pricePerKg: 550,
    tagline: "Afghan Sun-Dried",
    description:
      "Bright orange apricots bursting with Vitamin A, potassium and natural sweetness.",
    image: "/assets/generated/apricots.dim_600x600.jpg",
    unit: "kg",
    originalPrice: 750,
    rating: 4.6,
    reviewCount: 876,
    category: "dried-fruits",
  },
  {
    name: "Pine Nuts",
    pricePerKg: 2200,
    tagline: "Italian Pignoli Grade",
    description:
      "Delicate buttery pine nuts, excellent source of magnesium and antioxidant Vitamin E.",
    image: "/assets/generated/pine-nuts.dim_600x600.jpg",
    badge: "Exotic",
    unit: "kg",
    originalPrice: 2800,
    rating: 4.8,
    reviewCount: 643,
    category: "nuts",
  },
  {
    name: "Cranberries",
    pricePerKg: 700,
    tagline: "Ocean Spray Dried",
    description:
      "Vibrant tart-sweet cranberries loaded with Vitamin C and powerful antioxidants.",
    image: "/assets/generated/cranberries.dim_600x600.jpg",
    badge: "New",
    unit: "kg",
    originalPrice: 900,
    rating: 4.7,
    reviewCount: 734,
    category: "dried-fruits",
  },
  {
    name: "Macadamia Nuts",
    pricePerKg: 2500,
    tagline: "Hawaiian Premium Grade",
    description:
      "Creamy, buttery macadamia nuts — the king of nuts, rich in healthy monounsaturated fats.",
    image: "/assets/generated/macadamia.dim_600x600.jpg",
    badge: "Luxury",
    unit: "kg",
    originalPrice: 3200,
    rating: 4.9,
    reviewCount: 521,
    category: "nuts",
  },
  {
    name: "Hazelnuts",
    pricePerKg: 1100,
    tagline: "Turkish Premium Quality",
    description:
      "Rich, earthy hazelnuts packed with Vitamin E, folate and healthy fats. Ideal for baking and snacking.",
    image:
      "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600&h=600&fit=crop",
    badge: "New",
    unit: "kg",
    originalPrice: 1400,
    rating: 4.8,
    reviewCount: 432,
    category: "nuts",
  },
  {
    name: "Brazil Nuts",
    pricePerKg: 1600,
    tagline: "Bolivian Wild Harvest",
    description:
      "The best natural source of selenium — just one Brazil nut meets your daily selenium needs. Rich and creamy.",
    image:
      "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop",
    badge: "Exotic",
    unit: "kg",
    originalPrice: 2000,
    rating: 4.7,
    reviewCount: 378,
    category: "nuts",
  },
  {
    name: "Black Raisins",
    pricePerKg: 500,
    tagline: "Kashmiri Seedless",
    description:
      "Plump, dark and intensely sweet black raisins. Loaded with iron, calcium and natural antioxidants.",
    image:
      "https://images.unsplash.com/photo-1596046100397-44c3cc13fa09?w=600&h=600&fit=crop",
    unit: "kg",
    originalPrice: 650,
    rating: 4.6,
    reviewCount: 891,
    category: "dried-fruits",
  },
  {
    name: "Dried Mango",
    pricePerKg: 800,
    tagline: "Alphonso Sun-Dried",
    description:
      "Premium Alphonso mango slices slow-dried to preserve natural sweetness. A tropical delight rich in Vitamin A.",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&h=600&fit=crop",
    badge: "Seasonal",
    unit: "kg",
    originalPrice: 1050,
    rating: 4.8,
    reviewCount: 567,
    category: "dried-fruits",
  },
  {
    name: "Lotus Seeds",
    pricePerKg: 900,
    tagline: "Makhana Premium Grade",
    description:
      "Light, crunchy lotus seeds (makhana) — low calorie, high protein superfood. Perfect for guilt-free snacking.",
    image:
      "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=600&h=600&fit=crop",
    badge: "Superfood",
    unit: "kg",
    originalPrice: 1150,
    rating: 4.9,
    reviewCount: 1234,
    category: "seeds-others",
  },
  {
    name: "Mulberries",
    pricePerKg: 750,
    tagline: "White Mulberry Dried",
    description:
      "Naturally sweet dried mulberries with a unique flavour. Rich in iron, Vitamin C and resveratrol.",
    image:
      "https://images.unsplash.com/photo-1560957123-e8e019c66980?w=600&h=600&fit=crop",
    badge: "Rare",
    unit: "kg",
    originalPrice: 1000,
    rating: 4.7,
    reviewCount: 298,
    category: "dried-fruits",
  },
  {
    name: "Dried Blueberries",
    pricePerKg: 1400,
    tagline: "North American Wild",
    description:
      "Antioxidant powerhouse — dried wild blueberries bursting with flavour and packed with brain-boosting nutrients.",
    image:
      "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&h=600&fit=crop",
    badge: "Premium",
    unit: "kg",
    originalPrice: 1800,
    rating: 4.8,
    reviewCount: 445,
    category: "dried-fruits",
  },
  {
    name: "Dried Strawberries",
    pricePerKg: 1100,
    tagline: "Freeze-Dried Slices",
    description:
      "Freeze-dried strawberry slices that retain 95% of nutrients. Vibrant, crunchy and naturally sweet.",
    image:
      "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&h=600&fit=crop",
    badge: "New",
    unit: "kg",
    originalPrice: 1450,
    rating: 4.7,
    reviewCount: 312,
    category: "dried-fruits",
  },
];

export const IMAGE_MAP: Record<string, string> = {
  Almonds: "/assets/generated/almonds.dim_600x600.jpg",
  Cashews: "/assets/generated/cashews.dim_600x600.jpg",
  Pistachios: "/assets/generated/pistachios.dim_600x600.jpg",
  Walnuts: "/assets/generated/walnuts.dim_600x600.jpg",
  Raisins: "/assets/generated/raisins.dim_600x600.jpg",
  "Mixed Nuts": "/assets/generated/mixed-nuts.dim_600x600.jpg",
  Dates: "/assets/generated/dates.dim_600x600.jpg",
  "Dried Figs": "/assets/generated/figs.dim_600x600.jpg",
  "Dried Apricots": "/assets/generated/apricots.dim_600x600.jpg",
  "Pine Nuts": "/assets/generated/pine-nuts.dim_600x600.jpg",
  Cranberries: "/assets/generated/cranberries.dim_600x600.jpg",
  "Macadamia Nuts": "/assets/generated/macadamia.dim_600x600.jpg",
  Hazelnuts:
    "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=600&h=600&fit=crop",
  "Brazil Nuts":
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&h=600&fit=crop",
  "Black Raisins":
    "https://images.unsplash.com/photo-1596046100397-44c3cc13fa09?w=600&h=600&fit=crop",
  "Dried Mango":
    "https://images.unsplash.com/photo-1553279768-865429fa0078?w=600&h=600&fit=crop",
  "Lotus Seeds":
    "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=600&h=600&fit=crop",
  Mulberries:
    "https://images.unsplash.com/photo-1560957123-e8e019c66980?w=600&h=600&fit=crop",
  "Dried Blueberries":
    "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&h=600&fit=crop",
  "Dried Strawberries":
    "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&h=600&fit=crop",
};

export const PRICE_MAP: Record<string, number> = {
  Almonds: 700,
  Cashews: 850,
  Pistachios: 1200,
  Walnuts: 900,
  Raisins: 400,
  "Mixed Nuts": 750,
  Dates: 600,
  "Dried Figs": 650,
  "Dried Apricots": 550,
  "Pine Nuts": 2200,
  Cranberries: 700,
  "Macadamia Nuts": 2500,
  Hazelnuts: 1100,
  "Brazil Nuts": 1600,
  "Black Raisins": 500,
  "Dried Mango": 800,
  "Lotus Seeds": 900,
  Mulberries: 750,
  "Dried Blueberries": 1400,
  "Dried Strawberries": 1100,
};
