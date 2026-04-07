import { Skeleton } from "@/components/ui/skeleton";
import { LOCAL_PRODUCTS } from "@/data/products";
import { IMAGE_MAP, PRICE_MAP } from "@/data/products";
import type { LocalProduct } from "@/data/products";
import { useGetProducts } from "@/hooks/useQueries";
import { ProductCard } from "./ProductCard";

const SKELETON_KEYS = ["sk-1", "sk-2", "sk-3", "sk-4", "sk-5", "sk-6"];

export function ProductGrid() {
  const { data: backendProducts, isLoading } = useGetProducts();

  const products: LocalProduct[] =
    backendProducts && backendProducts.length > 0
      ? backendProducts.map((bp) => {
          const local = LOCAL_PRODUCTS.find((lp) => lp.name === bp.name);
          return {
            name: bp.name,
            pricePerKg: PRICE_MAP[bp.name] ?? Number(bp.pricePerKg),
            tagline: local?.tagline ?? bp.description,
            description: bp.description,
            image: IMAGE_MAP[bp.name] ?? local?.image ?? "",
            badge: local?.badge,
            unit: bp.unit,
          };
        })
      : LOCAL_PRODUCTS;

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
                  <Skeleton className="h-8 w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.name} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
