import { useState } from "react";
import { ArrowLeft, CheckCircle2, Minus, Plus, ShieldAlert, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import { Button } from "@/components/ui/button";
import { formatIllustrativeEUR, getDemoProduct } from "@/data/products";
import { useCart } from "@/context/CartContext";

const Checkout = () => {
  const { items, updateQuantity, removeItem } = useCart();
  const [showPreview, setShowPreview] = useState(false);
  const validLines = items.flatMap((line) => {
    const product = getDemoProduct(line.productId);
    return product ? [{ line, product }] : [];
  });
  const subtotal = validLines.reduce((sum, { line, product }) => sum + product.priceEUR * line.quantity, 0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Link to="/category/shop" className="inline-flex items-center gap-2 text-xs text-muted-foreground transition hover:text-foreground"><ArrowLeft size={14} /> Continue browsing samples</Link>
        <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-12">
          <section>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#756c5d]">Frontend interaction preview</p>
            <h1 className="mt-3 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">Checkout preview</h1>
            <div className="mt-5 flex gap-3 border border-[#d8d2c6] bg-[#f6f4ef] p-4 text-sm leading-6 text-[#514d45]">
              <ShieldAlert size={18} className="mt-1 shrink-0" aria-hidden="true" />
              <p>This is a frontend-only demo. Catalog content and EUR prices are illustrative; no order or payment will be submitted. Do not enter payment or personal details here.</p>
            </div>
            {showPreview ? (
              <div className="mt-8 border border-border p-6 sm:p-8" role="status" aria-live="polite">
                <CheckCircle2 size={28} strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Local screen preview</p>
                <h2 className="mt-2 text-2xl font-medium">Example confirmation screen</h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">This is only a visual preview of a possible next screen. No order was created, confirmed, transmitted, or saved. Your shopping bag remains unchanged.</p>
                <Button type="button" variant="outline" onClick={() => setShowPreview(false)} className="mt-6 h-11 rounded-none">Return to checkout preview</Button>
              </div>
            ) : (
              <div className="mt-8">
                <div className="flex items-end justify-between gap-3 border-b border-border pb-3">
                  <h2 className="text-lg font-medium">Your shopping bag</h2>
                  <span className="text-xs text-muted-foreground">{validLines.reduce((total, { line }) => total + line.quantity, 0)} illustrative item(s)</span>
                </div>
                {validLines.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="text-sm text-muted-foreground">Your shopping bag is empty. Add sample goods to explore the checkout preview.</p>
                    <Button asChild variant="outline" className="mt-5 h-11 rounded-none"><Link to="/category/shop">Browse sample goods</Link></Button>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {validLines.map(({ line, product }) => (
                      <article key={`${line.productId}-${line.option}`} className="flex gap-4 py-5">
                        <div className="h-20 w-20 shrink-0 overflow-hidden bg-[#f0eee9] sm:h-24 sm:w-24"><img src={product.image} alt={`${product.name}, illustrative concept`} className="h-full w-full object-cover" /></div>
                        <div className="min-w-0 flex-1">
                          <div className="flex justify-between gap-3">
                            <div><p className="text-xs text-muted-foreground">{product.category}</p><h3 className="mt-1 text-sm font-medium">{product.name}</h3><p className="mt-1 text-xs text-muted-foreground">{line.option}</p></div>
                            <p className="shrink-0 text-xs">{formatIllustrativeEUR(product.priceEUR)}</p>
                          </div>
                          <div className="mt-3 flex items-center justify-between gap-4">
                            <div className="inline-flex h-8 items-center border border-border">
                              <button type="button" onClick={() => updateQuantity(line.productId, line.option, line.quantity - 1)} className="flex h-full w-8 items-center justify-center transition hover:bg-muted" aria-label={`Decrease ${product.name} quantity`}><Minus size={13} /></button>
                              <output className="min-w-9 border-x border-border px-2 text-center text-xs" aria-label="Quantity">{line.quantity}</output>
                              <button type="button" onClick={() => updateQuantity(line.productId, line.option, line.quantity + 1)} className="flex h-full w-8 items-center justify-center transition hover:bg-muted" aria-label={`Increase ${product.name} quantity`}><Plus size={13} /></button>
                            </div>
                            <button type="button" onClick={() => removeItem(line.productId, line.option)} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"><Trash2 size={13} /> Remove</button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
          <aside className="h-fit border border-border p-5 sm:p-6">
            <h2 className="text-lg font-medium">Demo summary</h2>
            {validLines.length === 0 ? (
              <p className="mt-4 text-sm leading-6 text-muted-foreground">Your illustrative subtotal will appear here after adding a sample item.</p>
            ) : (
              <>
                <div className="mt-5 space-y-3 border-b border-border pb-5">
                  {validLines.map(({ line, product }) => <div key={`${line.productId}-${line.option}`} className="flex justify-between gap-4 text-sm"><span className="text-muted-foreground">{product.name} × {line.quantity}</span><span className="shrink-0">{formatIllustrativeEUR(product.priceEUR * line.quantity)}</span></div>)}
                </div>
                <div className="flex justify-between gap-4 py-5 text-sm"><span className="font-medium">Illustrative subtotal</span><span className="font-medium">{formatIllustrativeEUR(subtotal)}</span></div>
              </>
            )}
            <p className="text-xs leading-5 text-muted-foreground">EUR amounts are fictional placeholders. Shipping and taxes are not calculated or estimated.</p>
            {!showPreview && validLines.length > 0 && <Button type="button" onClick={() => setShowPreview(true)} className="mt-5 h-12 w-full rounded-none" aria-label="Preview an example confirmation screen">Preview example confirmation screen</Button>}
            <p className="mt-4 text-[11px] leading-5 text-muted-foreground">This control only switches the visible page state in your browser. It does not transmit, store, or confirm an order, accept payment, or collect checkout details.</p>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
