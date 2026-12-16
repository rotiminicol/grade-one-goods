import { Minus, Plus, Trash2, X } from "lucide-react";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { getDiscountedPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useCurrency } from "@/context/CurrencyContext";
import { useStore } from "@/context/StoreContext";
import { calculateOrderTotals } from "@/lib/order";

type ShoppingBagProps = {
  isOpen: boolean;
  onClose: () => void;
  onViewFavorites?: () => void;
};

const ShoppingBag = ({ isOpen, onClose, onViewFavorites }: ShoppingBagProps) => {
  const { items, itemCount, updateQuantity, removeItem, beginCartCheckout } = useCart();
  const { products } = useStore();
  const { formatPrice, currencyCode } = useCurrency();
  if (!isOpen) return null;

  const validLines = items.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ line, product }] : [];
  });
  const totals = calculateOrderTotals(validLines.map(({ line, product }) => ({ unitPriceEUR: getDiscountedPrice(product), quantity: line.quantity })));

  return createPortal(
    <div className="fixed inset-0 z-[60]" role="presentation">
      <button type="button" className="absolute inset-0 h-full w-full bg-black/50" onClick={onClose} aria-label="Close shopping bag" />
      <section role="dialog" aria-modal="true" aria-labelledby="shopping-bag-title" className="absolute right-0 top-0 flex h-full max-h-dvh w-full max-w-md flex-col border-l border-border bg-background shadow-xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-border px-5 py-4 sm:px-6">
          <div><h2 id="shopping-bag-title" className="text-lg font-medium">Shopping bag <span className="text-muted-foreground">({itemCount})</span></h2><p className="mt-1 text-[11px] text-muted-foreground">Prices shown in {currencyCode}</p></div>
          <button type="button" onClick={onClose} className="rounded-full p-2 transition hover:bg-muted" aria-label="Close shopping bag"><X size={20} /></button>
        </div>
        {onViewFavorites && <div className="border-b border-border px-5 py-3 md:hidden"><button type="button" onClick={onViewFavorites} className="text-sm underline underline-offset-4">View favorites</button></div>}
        {validLines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="text-sm font-medium">Your shopping bag is empty</p>
            <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">Add a product and it will be saved here on this device.</p>
            <Button asChild variant="outline" className="mt-6 h-11 rounded-none"><Link to="/category/shop" onClick={onClose}>Shop all products</Link></Button>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
              {validLines.map(({ line, product }) => (
                <article key={`${line.productId}-${line.option}`} className="flex gap-4 border-b border-border pb-5">
                  <Link to={`/product/${product.id}`} onClick={onClose} className="h-24 w-24 shrink-0 overflow-hidden bg-secondary sm:h-28 sm:w-28"><img src={product.image} alt={product.name} className="h-full w-full object-cover" /></Link>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div><p className="text-xs text-muted-foreground">{product.category}</p><Link to={`/product/${product.id}`} onClick={onClose} className="mt-1 block text-sm font-medium leading-snug hover:underline">{product.name}</Link></div>
                      <button type="button" onClick={() => removeItem(line.productId, line.option)} className="rounded p-1 text-muted-foreground hover:text-foreground" aria-label={`Remove ${product.name} from shopping bag`}><Trash2 size={15} /></button>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{line.option}</p>
                    <p className="mt-2 text-xs">{formatPrice(getDiscountedPrice(product))}</p>
                    <div className="mt-3 inline-flex h-8 items-center border border-border">
                      <button type="button" onClick={() => updateQuantity(line.productId, line.option, line.quantity - 1)} className="flex h-full w-8 items-center justify-center hover:bg-muted" aria-label={`Decrease ${product.name} quantity`}><Minus size={13} /></button>
                      <output aria-label="Quantity" className="min-w-9 border-x border-border px-2 text-center text-xs">{line.quantity}</output>
                      <button type="button" onClick={() => updateQuantity(line.productId, line.option, line.quantity + 1)} className="flex h-full w-8 items-center justify-center hover:bg-muted" aria-label={`Increase ${product.name} quantity`}><Plus size={13} /></button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="space-y-3 border-t border-border px-5 py-5 sm:px-6">
              <div className="flex items-center justify-between gap-4 text-sm"><span>Subtotal</span><span className="font-medium">{formatPrice(totals.subtotalEUR)}</span></div>
              <p className="text-xs leading-5 text-muted-foreground">Shipping and any discount code are calculated at checkout.</p>
              <Button asChild className="h-12 w-full rounded-none"><Link to="/checkout" onClick={() => { beginCartCheckout(); onClose(); }}>Checkout</Link></Button>
              <Button asChild variant="outline" className="h-11 w-full rounded-none"><Link to="/category/shop" onClick={onClose}>Continue shopping</Link></Button>
            </div>
          </>
        )}
      </section>
    </div>, document.body,
  );
};

export default ShoppingBag;
