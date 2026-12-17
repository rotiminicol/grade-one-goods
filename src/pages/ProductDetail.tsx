import { useEffect, useState } from "react";
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import { Button } from "@/components/ui/button";
import { getDiscountedPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import { useCurrency } from "@/context/CurrencyContext";
import ProductCard from "@/components/category/ProductCard";

const ProductDetail = () => {
  const { productId } = useParams();
  const { products, favourites, toggleFavourite } = useStore();
  const product = products.find((item) => item.id === productId);
  const { addItem, startBuyNow } = useCart();
  const { formatPrice } = useCurrency();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState("");
  const [added, setAdded] = useState(false);
  useEffect(() => { setQuantity(1); setSelectedOption(product?.options[0] ?? "Standard"); setAdded(false); }, [productId, product?.options]);
  if (!product) return <div><Header /><main className="mx-auto min-h-[50vh] max-w-3xl px-5 py-20 text-center"><h1 className="text-3xl">Product not found</h1><Link to="/category/shop" className="mt-6 inline-block underline">Shop all products</Link></main><Footer /></div>;
  const isFavourite = favourites.includes(product.id);
  const addToBag = () => { addItem(product.id, selectedOption, quantity); setAdded(true); };
  const buyNow = () => { startBuyNow(product.id, selectedOption, quantity); navigate("/checkout"); };
  return <div className="min-h-screen bg-background text-foreground">
    <Header />
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Link to={`/category/${product.categorySlug}`} className="inline-flex items-center gap-2 text-xs text-muted-foreground"><ArrowLeft size={14} /> Back to {product.category}</Link>
      <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
        <div className="relative aspect-square overflow-hidden bg-secondary"><img src={product.image} alt={product.name} className="h-full w-full object-cover" /><button type="button" aria-pressed={isFavourite} aria-label={isFavourite ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`} onClick={() => toggleFavourite(product.id)} className="absolute right-4 top-4 bg-background p-3"><Heart size={20} fill={isFavourite ? "currentColor" : "none"} /></button></div>
        <section className="flex flex-col justify-center py-2" aria-labelledby="product-title">
          <p className="text-xs text-muted-foreground">{product.category}</p>
          <h1 id="product-title" className="mt-2 text-3xl font-medium tracking-[-0.04em] sm:text-4xl">{product.name}</h1>
          <div className="mt-4 flex items-center gap-3"><p className="text-lg">{formatPrice(getDiscountedPrice(product))}</p>{product.discountPercent > 0 && <p className="text-sm text-muted-foreground line-through">{formatPrice(product.priceEUR)}</p>}</div>
          <p className="mt-5 border-y border-border py-5 text-sm leading-7 text-muted-foreground">{product.description}</p>
          <div className="mt-5 space-y-5">
            <label className="block text-sm font-medium">Option<select value={selectedOption} onChange={(event) => setSelectedOption(event.target.value)} className="mt-2 h-11 w-full border border-border bg-background px-3 text-sm">{product.options.map((option) => <option key={option}>{option}</option>)}</select></label>
            <div><span className="mb-2 block text-sm font-medium">Quantity</span><div className="inline-flex h-11 items-center border border-border"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity" className="h-full w-11"><Minus size={15} className="mx-auto" /></button><output aria-label="Product quantity" className="flex min-w-12 justify-center border-x border-border px-3 text-sm">{quantity}</output><button onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity" className="h-full w-11"><Plus size={15} className="mx-auto" /></button></div></div>
            <Button onClick={addToBag} disabled={product.stock === 0} className="h-12 w-full gap-2 rounded-none">{added ? <><Check size={16} /> Added to shopping bag</> : <><ShoppingBag size={16} /> Add to shopping bag</>}</Button>
            <Button onClick={buyNow} disabled={product.stock === 0} variant="outline" className="h-12 w-full rounded-none">Buy now</Button>
            <p aria-live="polite" className="min-h-5 text-center text-xs text-muted-foreground">{product.stock === 0 ? "This product is currently out of stock." : added ? `${quantity} item${quantity === 1 ? "" : "s"} added to your bag.` : "Guest checkout available. Creating an account is optional."}</p>
          </div>
          <div className="mt-5 grid grid-cols-2 border-t border-border pt-5 text-xs"><Link to="/about/shipping" className="underline underline-offset-4">Shipping information</Link><Link to="/about/returns" className="underline underline-offset-4">Returns & exchanges</Link></div>
        </section>
      </div>
      <section className="mt-16 border-t border-border pt-8"><div className="mb-6 flex items-center justify-between"><h2 className="text-2xl font-medium">You may also like</h2><Link to="/category/shop" className="text-sm underline">Shop all</Link></div><div className="grid grid-cols-2 gap-5 sm:grid-cols-3">{products.filter((item) => item.id !== product.id).slice(0, 3).map((item) => <ProductCard key={item.id} product={item} />)}</div></section>
    </main><Footer />
  </div>;
};
export default ProductDetail;
