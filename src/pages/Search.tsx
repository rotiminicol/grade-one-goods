import { useSearchParams } from "react-router-dom";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import ProductGrid from "@/components/category/ProductGrid";
import { useStore } from "@/context/StoreContext";
export default function Search() {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const { products } = useStore();
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = products.filter((product) => terms.every((term) => `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(term)));
  return <div><Header /><main className="mx-auto min-h-[55vh] max-w-7xl px-5 py-12"><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Find your everyday essentials</p><h1 className="mt-3 text-4xl font-light">Search</h1><label className="mt-8 block"><span className="sr-only">Search catalogue</span><input aria-label="Search catalogue" value={query} onChange={(event) => setParams((previous) => { previous.set("q", event.target.value); return previous; }, { replace: true })} placeholder="Search products or categories" className="h-12 w-full border-b border-border bg-transparent text-lg outline-none" /></label><p className="mb-8 mt-4 text-sm text-muted-foreground">{results.length} result{results.length === 1 ? "" : "s"}{query ? ` for “${query}”` : ""}</p><ProductGrid items={results} showHeading={false} emptyMessage="No products matched your search. Try a product name or a broader category." /></main><Footer /></div>;
}
