import { Heart, ShoppingBag, X } from "lucide-react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { useStore } from "@/context/StoreContext";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";
import { getDiscountedPrice } from "@/data/products";

const FavoritesPanel = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const { favourites, products, toggleFavourite } = useStore();
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  if (!isOpen) return null;
  const items = products.filter((product) => favourites.includes(product.id));

  return createPortal(
    <div className="fixed inset-0 z-[70]">
      <button type="button" className="absolute inset-0 h-full w-full bg-black/50" onClick={onClose} aria-label="Close favorites" />
      <section role="dialog" aria-modal="true" aria-labelledby="favorites-title" className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-border bg-background shadow-xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-border px-5 py-5 sm:px-6">
          <h2 id="favorites-title" className="text-lg font-medium">Your favorites <span className="text-muted-foreground">({items.length})</span></h2>
          <button type="button" onClick={onClose} className="p-2" aria-label="Close favorites"><X size={20} /></button>
        </div>
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <Heart size={28} strokeWidth={1.3} />
            <p className="mt-5 text-sm font-medium">No favorites yet</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Select the heart on any product to keep it here.</p>
            <Button asChild variant="outline" className="mt-6 h-11 rounded-none"><Link to="/category/shop" onClick={onClose}>Explore products</Link></Button>
          </div>
        ) : (
          <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">
            {items.map((product) => (
              <article key={product.id} className="flex gap-4 border-b border-border pb-5">
                <Link to={`/product/${product.id}`} onClick={onClose} className="h-24 w-24 shrink-0 overflow-hidden bg-secondary"><img src={product.image} alt={product.name} className="h-full w-full object-cover" /></Link>
                <div className="min-w-0 flex-1">
                  <Link to={`/product/${product.id}`} onClick={onClose} className="text-sm font-medium hover:underline">{product.name}</Link>
                  <p className="mt-1 text-xs text-muted-foreground">{formatPrice(getDiscountedPrice(product))}</p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <button type="button" onClick={() => addItem(product.id, product.options[0], 1)} className="inline-flex items-center gap-1.5 text-xs underline underline-offset-4"><ShoppingBag size={13} /> Add to bag</button>
                    <button type="button" onClick={() => toggleFavourite(product.id)} className="text-xs text-muted-foreground underline underline-offset-4">Remove</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>, document.body,
  );
};

export default FavoritesPanel;
