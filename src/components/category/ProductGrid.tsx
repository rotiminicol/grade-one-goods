import { useMemo } from "react";
import { useStore } from "@/context/StoreContext";
import ProductCard from "./ProductCard";
import type { Product } from "@/data/products";

type ProductGridProps = {
  categorySlug?: string;
  items?: Product[];
  title?: string;
  showHeading?: boolean;
  emptyMessage?: string;
};

const ProductGrid = ({ categorySlug = "shop", items, title = "Everyday goods", showHeading = true, emptyMessage = "No products are assigned to this category yet." }: ProductGridProps) => {
  const { products } = useStore();
  const visibleProducts = useMemo(() => {
    if (items) return items;
    if (categorySlug === "shop") return products;
    if (categorySlug === "deals") return products.filter((product) => product.discountPercent > 0);
    if (categorySlug === "best-sellers") return products.filter((product) => product.tags.includes("featured"));
    if (categorySlug === "new-in") return products.filter((product) => product.tags.includes("new"));
    return products.filter((product) => product.categorySlug === categorySlug);
  }, [categorySlug, items, products]);

  if (visibleProducts.length === 0) return <p className="py-14 text-center text-sm text-muted-foreground">{emptyMessage}</p>;

  return (
    <section aria-labelledby="products-heading" className="w-full">
      {showHeading && <div className="mb-5 flex flex-col justify-between gap-2 border-b border-border pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Grade One Goods</p>
          <h2 id="products-heading" className="mt-1 text-2xl font-medium tracking-[-0.03em]">{title}</h2>
        </div>
        <p className="max-w-xl text-xs leading-5 text-muted-foreground">Useful products for home, work, travel, and everyday routines.</p>
      </div>}
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
        {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
};

export default ProductGrid;
