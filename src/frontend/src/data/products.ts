export interface LocalProduct {
  name: string;
  pricePerKg: number;
  tagline: string;
  description: string;
  image: string;
  badge?: string;
  unit: string;
  originalPrice?: number;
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
  },
  {
    name: "Raisins",
    pricePerKg: 400,
    tagline: "Seedless Black & Golden",
    description:
      "Sun-dried, naturally sweet raisins loaded with iron and natural energy.",
    image: "/assets/generated/raisins.dim_600x600.jpg",
    badge: "Value Pick",
    unit: "kg",
    originalPrice: 550,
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
};
