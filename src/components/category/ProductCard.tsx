import { useState } from "react";
import { Check, Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { getDiscountedPrice, type Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";
import { useStore } from "@/context/StoreContext";

const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const { favourites, toggleFavourite } = useStore();
  const [added, setAdded] = useState(false);
  const isFavourite = favourites.includes(product.id);
  const discountedPrice = getDiscountedPrice(product);

  const quickAdd = () => {
    addItem(product.id, product.options[0] ?? "Standard", 1);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="group min-w-0">
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`} className="block h-full w-full">
          <img src={product.image} alt={product.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
        </Link>
        <button
          type="button"
          onClick={() => toggleFavourite(product.id)}
          className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center bg-white/90 text-foreground transition hover:bg-white sm:right-3 sm:top-3"
          aria-label={isFavourite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
          aria-pressed={isFavourite}
        >
          <Heart size={17} fill={isFavourite ? "currentColor" : "none"} />
        </button>
        {(product.discountPercent > 0 || product.tags.length > 0) && (
          <span className="absolute left-2 top-2 bg-white/90 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.12em] text-foreground sm:left-3 sm:top-3">
            {product.discountPercent > 0 ? `${product.discountPercent}% off` : product.tags.includes("new") ? "New in" : "Bestseller"}
          </span>
        )}
      </div>
      <div className="mt-3">
        <p className="text-xs font-light text-muted-foreground">{product.category}</p>
        <Link to={`/product/${product.id}`}><h3 className="mt-1 text-sm font-medium leading-snug text-foreground hover:underline">{product.name}</h3></Link>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs font-light text-foreground">
          <span>{formatPrice(discountedPrice)}</span>
          {product.discountPercent > 0 && <span className="text-muted-foreground line-through">{formatPrice(product.priceEUR)}</span>}
        </div>
      </div>
      <Button
        type="button"
        variant="outline"
        onClick={quickAdd}
        disabled={product.stock === 0}
        className="mt-3 h-10 w-full justify-center gap-2 rounded-none border-border px-2 text-xs font-normal hover:bg-foreground hover:text-background"
        aria-label={`Add ${product.name} to shopping bag`}
      >
        {product.stock === 0 ? "Out of stock" : added ? <><Check size={14} /> Added to bag</> : <><ShoppingBag size={14} /> Add to bag</>}
      </Button>
      <p className="sr-only" aria-live="polite">{added ? `${product.name} added to the shopping bag` : ""}</p>
    </article>
  );
};

export default ProductCard;
