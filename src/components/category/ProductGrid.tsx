import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Check, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { demoProducts, formatIllustrativeEUR } from "@/data/products";
import { useCart } from "@/context/CartContext";

type ProductGridProps = {
  categorySlug?: string;
};

const ProductGrid = ({ categorySlug = "shop" }: ProductGridProps) => {
  const { addItem } = useCart();
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const products = useMemo(() => {
    if (categorySlug === "shop" || categorySlug === "deals") return demoProducts;
    if (categorySlug === "best-sellers") return demoProducts.filter((product) => product.tags.includes("featured"));
    if (categorySlug === "new-in") return demoProducts.filter((product) => product.tags.includes("new"));
    return demoProducts.filter((product) => product.categorySlug === categorySlug);
  }, [categorySlug]);

  const quickAdd = (productId: string, option: string) => {
    addItem(productId, option, 1);
    setAddedProductId(productId);
    window.setTimeout(() => setAddedProductId((current) => current === productId ? null : current), 1800);
  };

  if (products.length === 0) {
    return <p className="py-14 text-center text-sm text-muted-foreground">No illustrative concepts are assigned to this category yet.</p>;
  }

  return (
    <section aria-labelledby="demo-products-heading" className="w-full">
      <div className="mb-5 flex flex-col justify-between gap-2 border-b border-border pb-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Illustrative frontend demo</p>
          <h2 id="demo-products-heading" className="mt-1 text-2xl font-medium tracking-[-0.03em]">Sample goods</h2>
        </div>
        <p className="max-w-xl text-xs leading-5 text-muted-foreground">All concepts and EUR prices are illustrative only—not confirmed products, prices, stock, or availability.</p>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <article key={product.id} className="group min-w-0">
            <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`} className="block">
              <div className="relative aspect-square overflow-hidden bg-[#f0eee9]">
                <img src={product.image} alt={`${product.name}, illustrative concept`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <span className="absolute left-2 top-2 bg-white/90 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-[#514d45] sm:left-3 sm:top-3">Demo concept</span>
              </div>
              <div className="mt-3">
                <p className="text-xs font-light text-muted-foreground">{product.category}</p>
                <h3 className="mt-1 text-sm font-medium leading-snug text-foreground">{product.name}</h3>
                <p className="mt-1 text-xs font-light text-foreground">{formatIllustrativeEUR(product.priceEUR)}</p>
              </div>
            </Link>
            <Button type="button" variant="outline" onClick={() => quickAdd(product.id, product.options[0])} className="mt-3 h-10 w-full justify-center gap-2 rounded-none border-border px-2 text-xs font-normal hover:bg-foreground hover:text-background" aria-label={`Add ${product.name} illustrative option to shopping bag`}>
              {addedProductId === product.id ? <><Check size={14} /> Added to shopping bag</> : <><ShoppingBag size={14} /> Add to shopping bag</>}
            </Button>
            <p className="sr-only" aria-live="polite">{addedProductId === product.id ? `${product.name} added to the shopping bag` : ""}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
