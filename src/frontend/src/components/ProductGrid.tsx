import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { IMAGE_MAP, LOCAL_PRODUCTS, PRICE_MAP } from "@/data/products";
import type { LocalProduct } from "@/data/products";
import { useGetProducts } from "@/hooks/useQueries";
import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";

const SKELETON_KEYS = [
  "sk-1",
  "sk-2",
  "sk-3",
  "sk-4",
  "sk-5",
  "sk-6",
  "sk-7",
  "sk-8",
];

type Category = "all" | "nuts" | "dried-fruits" | "seeds-others";

const CATEGORY_TABS: { label: string; value: Category }[] = [
  { label: "All Products", value: "all" },
  { label: "Nuts", value: "nuts" },
  { label: "Dried Fruits", value: "dried-fruits" },
  { label: "Seeds & Others", value: "seeds-others" },
];

const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Top Rated", value: "rating" },
];

export function ProductGrid() {
  const { data: backendProducts, isLoading } = useGetProducts();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [sortBy, setSortBy] = useState("featured");

  const allProducts: LocalProduct[] = useMemo(() => {
    if (backendProducts && backendProducts.length > 0) {
      return backendProducts.map((bp) => {
        const local = LOCAL_PRODUCTS.find((lp) => lp.name === bp.name);
        return {
          name: bp.name,
          pricePerKg: PRICE_MAP[bp.name] ?? Number(bp.pricePerKg),
          tagline: local?.tagline ?? bp.description,
          description: bp.description,
          image: IMAGE_MAP[bp.name] ?? local?.image ?? "",
          badge: local?.badge,
          unit: (bp as { unit?: string }).unit ?? local?.unit ?? "kg",
          originalPrice: local?.originalPrice,
          rating: local?.rating ?? 4.7,
          reviewCount: local?.reviewCount ?? 500,
          category: local?.category ?? "nuts",
        };
      });
    }
    return LOCAL_PRODUCTS;
  }, [backendProducts]);

  const filtered = useMemo(() => {
    let list = allProducts;

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      );
    }

    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }

    if (sortBy === "price-asc")
      list = [...list].sort((a, b) => a.pricePerKg - b.pricePerKg);
    else if (sortBy === "price-desc")
      list = [...list].sort((a, b) => b.pricePerKg - a.pricePerKg);
    else if (sortBy === "rating")
      list = [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));

    return list;
  }, [allProducts, search, activeCategory, sortBy]);

  return (
    <section id="shop" className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-nutri-green/10 text-nutri-green mb-3 font-body">
            Direct from Farms
          </span>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground">
            Our Premium Collection
          </h2>
          <p className="mt-3 text-muted-foreground font-body max-w-xl mx-auto">
            Handpicked dry fruits sourced from the finest farms. No middlemen,
            just honest wholesale prices.
          </p>
        </div>

        {/* Search + Sort bar */}
        <div
          className="flex flex-col sm:flex-row gap-3 mb-6"
          data-ocid="products.search_bar"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              type="search"
              placeholder="Search dry fruits..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-card border-border font-body"
            />
          </div>
          <div className="relative">
            <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="pl-9 pr-4 h-10 rounded-md border border-border bg-card text-foreground text-sm font-body appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-nutri-green/40 min-w-[180px]"
              data-ocid="products.sort_select"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Category tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8 border-b border-border pb-4"
          data-ocid="products.category_tabs"
        >
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveCategory(tab.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold font-body transition-colors duration-200 ${
                activeCategory === tab.value
                  ? "bg-nutri-green text-white shadow-sm"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
              data-ocid={`products.tab.${tab.value}`}
            >
              {tab.label}
            </button>
          ))}
          {!isLoading && (
            <span className="ml-auto text-sm text-muted-foreground font-body self-center">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
            </span>
          )}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            data-ocid="products.loading_state"
          >
            {SKELETON_KEYS.map((key) => (
              <div
                key={key}
                className="rounded-2xl overflow-hidden border border-border"
              >
                <Skeleton className="aspect-square w-full" />
                <div className="p-4 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-8 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground font-body"
            data-ocid="products.empty_state"
          >
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-lg font-semibold text-foreground">
              No products found
            </p>
            <p className="text-sm mt-1">
              Try adjusting your search or category filter
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              className="mt-4 text-nutri-green font-semibold text-sm hover:underline"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <ProductCard key={product.name} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
