import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import ProductGrid from "../components/category/ProductGrid";
import { categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { getDiscountedPrice } from "@/data/products";

const Category = () => {
  const { category: categorySlug = "shop" } = useParams();
  const { products } = useStore();
  const [params, setParams] = useSearchParams();
  const selected = categories.find((item) => item.slug === categorySlug);
  const allProducts = categorySlug === "shop";
  const title = selected?.title ?? ({ "best-sellers": "Best sellers", deals: "Everyday deals", "new-in": "New in", shop: "Shop all products" }[categorySlug] ?? "Our collection");
  const description = selected?.description ?? "Discover practical goods for home, technology, travel, study, and everyday life.";
  const image = selected?.image ?? categories[0].image;
  const sort = params.get("sort") ?? "featured";
  const onlyAvailable = params.get("available") === "true";
  let visible = products.filter((product) => categorySlug === "shop" ? true : categorySlug === "deals" ? product.discountPercent > 0 : categorySlug === "best-sellers" ? product.tags.includes("featured") : categorySlug === "new-in" ? product.tags.includes("new") : product.categorySlug === categorySlug).filter((product) => !onlyAvailable || product.stock > 0);
  if (sort === "price-low") visible = [...visible].sort((a, b) => getDiscountedPrice(a) - getDiscountedPrice(b));
  if (sort === "price-high") visible = [...visible].sort((a, b) => getDiscountedPrice(b) - getDiscountedPrice(a));
  if (sort === "name") visible = [...visible].sort((a, b) => a.name.localeCompare(b.name));
  return <div className="min-h-screen bg-background text-foreground"><Header /><main className="mx-auto max-w-[1600px] px-4 pb-20 pt-8 sm:px-6 lg:px-8"><Link to="/" className="mb-8 inline-flex items-center gap-2 text-xs text-muted-foreground"><ArrowLeft size={14} /> Back home</Link>
    {!allProducts ? <section className="grid overflow-hidden bg-secondary md:grid-cols-2"><div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-16"><p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Grade One Goods</p><h1 className="max-w-xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{title}</h1><p className="mt-5 max-w-lg text-sm leading-6 text-muted-foreground">{description}</p><Link to="/category/shop" className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 bg-foreground px-5 text-sm font-medium text-background">Shop all products<ArrowRight size={15} /></Link></div><div className="min-h-64 md:min-h-[380px]"><img src={image} alt={title} className="h-full w-full object-cover" /></div></section> : <section className="mb-10 max-w-3xl"><p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Browse the range</p><h1 className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{title}</h1><p className="mt-5 text-sm leading-6 text-muted-foreground">{description}</p></section>}
    <section className="mt-10" aria-label="Product catalogue"><div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-y border-border py-4 text-xs"><p>{visible.length} products</p><div className="flex flex-wrap items-center gap-5"><label className="flex items-center gap-2"><input type="checkbox" checked={onlyAvailable} onChange={(e) => setParams((previous) => { if (e.target.checked) previous.set("available", "true"); else previous.delete("available"); return previous; })} />In stock only</label><label>Sort by <select aria-label="Sort products" value={sort} onChange={(e) => setParams((previous) => { previous.set("sort", e.target.value); return previous; })} className="bg-background p-2"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A–Z</option></select></label></div></div><ProductGrid items={visible} showHeading={false} /></section>
    {allProducts && <section className="mt-16 border-t border-border pt-8"><h2 className="mb-7 text-2xl font-medium">Explore our categories</h2><div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">{categories.map((item) => <Link to={`/category/${item.slug}`} key={item.slug} className="group border border-border"><div className="aspect-[4/3] overflow-hidden bg-secondary"><img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" /></div><div className="flex min-h-[92px] items-center justify-between gap-3 p-4"><div><h3 className="text-sm font-medium">{item.title}</h3><p className="mt-1 text-xs text-muted-foreground">{item.description}</p></div><ArrowRight className="shrink-0 text-muted-foreground" size={16} /></div></Link>)}</div></section>}
  </main><Footer /></div>;
};
export default Category;
