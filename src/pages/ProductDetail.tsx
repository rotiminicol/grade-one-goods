import { useMemo, useState } from "react";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import { Button } from "@/components/ui/button";
import { demoProducts, formatIllustrativeEUR, getDemoProduct } from "@/data/products";
import { useCart } from "@/context/CartContext";

const ProductDetail = () => {
  const { productId } = useParams();
  const product = getDemoProduct(productId);
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState(product?.options[0] ?? "Illustrative option A");
  const [added, setAdded] = useState(false);
  const relatedProducts = useMemo(() => product
    ? demoProducts.filter((item) => item.id !== product.id && item.categorySlug === product.categorySlug).concat(demoProducts.filter((item) => item.id !== product.id && item.categorySlug !== product.categorySlug)).slice(0, 3)
    : [], [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="mx-auto flex min-h-[48vh] max-w-3xl flex-col items-center justify-center px-5 py-16 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Demo catalog</p>
          <h1 className="mt-3 text-3xl font-medium">This sample item isn’t in the catalog.</h1>
          <Link to="/category/shop" className="mt-7 inline-flex min-h-11 items-center gap-2 underline underline-offset-4">Browse sample goods <ArrowLeft size={15} /></Link>
        </main>
        <Footer />
      </div>
    );
  }

  const addToBag = () => {
    addItem(product.id, selectedOption, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <Link to={`/category/${product.categorySlug}`} className="inline-flex items-center gap-2 text-xs text-muted-foreground transition hover:text-foreground"><ArrowLeft size={14} /> Back to {product.category}</Link>
        <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
          <div className="relative aspect-square overflow-hidden bg-[#f0eee9]">
            <img src={product.image} alt={`${product.name}, illustrative concept`} className="h-full w-full object-cover" />
            <span className="absolute left-3 top-3 bg-white/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#514d45]">Illustrative demo</span>
          </div>
          <section className="flex flex-col justify-center py-2" aria-labelledby="product-title">
            <p className="text-xs font-light text-muted-foreground">{product.category}</p>
            <h1 id="product-title" className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-base font-light">{formatIllustrativeEUR(product.priceEUR)}</p>
            <div className="mt-5 border-y border-border py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Demo catalog notice</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{product.description} All product concepts, options, and EUR prices on this page are illustrative—not confirmed specifications, prices, stock, or availability.</p>
            </div>
            <div className="mt-5 space-y-5">
              <div>
                <label htmlFor="demo-option" className="mb-2 block text-sm font-medium">Demo option</label>
                <select id="demo-option" value={selectedOption} onChange={(event) => setSelectedOption(event.target.value)} className="h-11 w-full border border-border bg-background px-3 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
                  {product.options.map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
                <p className="mt-1.5 text-xs text-muted-foreground">Options are placeholder controls for the frontend demo.</p>
              </div>
              <div>
                <span className="mb-2 block text-sm font-medium">Quantity</span>
                <div className="inline-flex h-11 items-center border border-border">
                  <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} className="flex h-full w-11 items-center justify-center transition hover:bg-muted" aria-label="Decrease quantity"><Minus size={15} /></button>
                  <output aria-live="polite" className="flex min-w-12 items-center justify-center border-x border-border px-3 text-sm">{quantity}</output>
                  <button type="button" onClick={() => setQuantity((current) => current + 1)} className="flex h-full w-11 items-center justify-center transition hover:bg-muted" aria-label="Increase quantity"><Plus size={15} /></button>
                </div>
              </div>
              <Button type="button" onClick={addToBag} className="h-12 w-full justify-center gap-2 rounded-none bg-foreground text-background hover:bg-foreground/90">
                {added ? <><Check size={16} /> Added to shopping bag</> : <><ShoppingBag size={16} /> Add to shopping bag</>}
              </Button>
              <p aria-live="polite" className="min-h-5 text-center text-xs text-muted-foreground">{added ? `${quantity} illustrative item${quantity === 1 ? "" : "s"} added to your shopping bag. No order was submitted.` : "Your shopping bag stays in this browser for this preview."}</p>
            </div>
          </section>
        </div>
        <section className="mt-16 border-t border-border pt-8" aria-labelledby="related-items-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div><p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">More examples</p><h2 id="related-items-heading" className="mt-2 text-2xl font-medium tracking-[-0.03em]">Related demo concepts</h2></div>
            <Link to="/category/shop" className="hidden items-center gap-2 text-sm underline underline-offset-4 sm:inline-flex">All samples <ArrowLeft size={14} className="rotate-180" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {relatedProducts.map((related) => (
              <Link key={related.id} to={`/product/${related.id}`} className="group">
                <div className="aspect-square overflow-hidden bg-[#f0eee9]"><img src={related.image} alt={`${related.name}, illustrative concept`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></div>
                <p className="mt-3 text-xs text-muted-foreground">{related.category}</p>
                <h3 className="mt-1 text-sm font-medium">{related.name}</h3>
                <p className="mt-1 text-xs">{formatIllustrativeEUR(related.priceEUR)}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetail;
