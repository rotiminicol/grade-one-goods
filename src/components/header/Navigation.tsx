import { ArrowRight, Heart, Search, ShoppingBag as ShoppingBagIcon, UserRound, X } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import ShoppingBag from "./ShoppingBag";
import FavoritesPanel from "./FavoritesPanel";
import CurrencySelector from "./CurrencySelector";
import { useCart } from "@/context/CartContext";
import { useStore } from "@/context/StoreContext";
import techImage from "@/assets/gog-category-tech.webp";
import homeImage from "@/assets/gog-category-home.webp";
import powerImage from "@/assets/gog-category-power.webp";
import travelImage from "@/assets/gog-category-travel.webp";
import heroImage from "@/assets/gog-hero.webp";
import gogLogoMark from "@/assets/grade-one-goods-mark-black.png";

const aboutPagePaths: Record<string, string> = {
  "Grade One Goods": "/about/grade-one-goods",
  "About Us": "/about/about-us",
  "Our Story": "/about/our-story",
  "Product Standards": "/about/product-standards",
  "Shopping Guide": "/about/shopping-guide",
  Shipping: "/about/shipping",
  Returns: "/about/returns",
  "Contact Us": "/about/contact-us",
  "Our Markets": "/about/our-markets",
  "Wholesale & Bulk Sales": "/about/wholesale-bulk-sales",
};

const categoryPagePaths: Record<string, string> = {
  "Electronics and Gadgets": "electronics-and-gadgets",
  "Mobile Phone Accessories": "mobile-phone-accessories",
  "Computer Accessories": "computer-accessories",
  "Home and Kitchen Gadgets": "home-and-kitchen-gadgets",
  "Lighting and Portable Power": "lighting-and-portable-power",
  "Personal-Care Accessories": "personal-care-accessories",
  "Travel Accessories": "travel-accessories",
  "Student and Office Essentials": "student-and-office-essentials",
  "Smart-Home Accessories": "smart-home-accessories",
  "Household Convenience Products": "household-convenience-products",
  "Best Sellers": "best-sellers",
  Deals: "deals",
  "New In": "new-in",
};

const getSubmenuHref = (section: string, label: string) =>
  section === "About Us" ? aboutPagePaths[label] ?? "/about/about-us" : `/category/${categoryPagePaths[label] ?? "shop"}`;

const navItems = [
  {
    name: "Shop",
    href: "/category/shop",
    submenuItems: ["Electronics and Gadgets", "Mobile Phone Accessories", "Computer Accessories", "Home and Kitchen Gadgets", "Lighting and Portable Power", "Personal-Care Accessories", "Travel Accessories", "Student and Office Essentials", "Smart-Home Accessories", "Household Convenience Products"],
    images: [
      { src: techImage, alt: "Electronics and mobile accessories", label: "Electronics & Gadgets", href: "/category/electronics-and-gadgets" },
      { src: homeImage, alt: "Useful home and kitchen gadgets", label: "Home & Kitchen", href: "/category/home-and-kitchen-gadgets" },
    ],
  },
  {
    name: "Best Sellers",
    href: "/category/best-sellers",
    submenuItems: ["Best Sellers", "Deals", "New In"],
    images: [
      { src: powerImage, alt: "Portable lighting and power essentials", label: "Portable power", href: "/category/lighting-and-portable-power" },
      { src: travelImage, alt: "Travel and everyday essentials", label: "Travel essentials", href: "/category/travel-accessories" },
    ],
  },
  {
    name: "About Us",
    href: "/about/about-us",
    submenuItems: ["Grade One Goods", "About Us", "Our Story", "Product Standards", "Shopping Guide", "Shipping", "Returns", "Contact Us", "Our Markets", "Wholesale & Bulk Sales"],
    images: [{ src: heroImage, alt: "A considered mix of everyday consumer goods", label: "Read our story", href: "/about/our-story" }],
  },
];

const popularSearches = ["Earbuds", "Phone accessories", "Home", "Travel", "Power", "Desk"];

const Navigation = () => {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isShoppingBagOpen, setIsShoppingBagOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const { currentUser, text } = useStore();

  useEffect(() => {
    [techImage, homeImage, powerImage, travelImage, heroImage].forEach((src) => { const image = new Image(); image.src = src; });
  }, []);

  const runSearch = (value: string) => {
    const normalized = value.trim();
    if (!normalized) return;
    navigate(`/search?q=${encodeURIComponent(normalized)}`);
    setQuery(normalized);
    setIsSearchOpen(false);
    setIsMobileMenuOpen(false);
  };

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    runSearch(query);
  };

  return (
    <nav className="relative bg-white/90 backdrop-blur-[10px]">
      <div className="flex h-16 items-center justify-between px-3 sm:px-6">
        <button className="p-2 text-nav-foreground transition-colors hover:text-nav-hover lg:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
          <div className="relative h-5 w-5">
            <span className={`absolute block h-px w-5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "top-2.5 rotate-45" : "top-1.5"}`} />
            <span className={`absolute top-2.5 block h-px w-5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`absolute block h-px w-5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "top-2.5 -rotate-45" : "top-3.5"}`} />
          </div>
        </button>

        <div className="hidden space-x-8 lg:flex">
          {navItems.map((item) => (
            <div key={item.name} className="relative" onMouseEnter={() => setActiveDropdown(item.name)} onMouseLeave={() => setActiveDropdown(null)}>
              <Link to={item.href} className="block py-6 text-sm font-light text-nav-foreground transition-colors hover:text-nav-hover">{text(`nav.${item.name}`, item.name)}</Link>
            </div>
          ))}
        </div>

        <div className="absolute left-1/2 -translate-x-1/2">
          <Link to="/" className="flex items-center gap-1.5 sm:gap-2" aria-label="Grade One Goods home">
            <img src={gogLogoMark} alt="" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
            <span className="block whitespace-nowrap text-[10px] font-medium tracking-[0.08em] text-foreground sm:text-base">{text("brand.name", "GRADE ONE GOODS")}</span>
          </Link>
        </div>

        <div className="flex items-center gap-0 sm:gap-1">
          <CurrencySelector className="hidden md:inline-flex" />
          <button className="p-2 text-nav-foreground hover:text-nav-hover" aria-label="Search" onClick={() => setIsSearchOpen(!isSearchOpen)}><Search className="h-5 w-5" strokeWidth={1.5} /></button>
          <button className="hidden p-2 text-nav-foreground hover:text-nav-hover lg:block" aria-label="Favorites" onClick={() => setIsFavoritesOpen(true)}><Heart className="h-5 w-5" strokeWidth={1.5} /></button>
          <Link to="/account" className="p-2 text-nav-foreground hover:text-nav-hover" aria-label={currentUser ? "Your account" : "Sign in or create account"}><UserRound className="h-5 w-5" strokeWidth={1.5} /></Link>
          <button className="relative p-2 text-nav-foreground hover:text-nav-hover" aria-label="Shopping bag" onClick={() => setIsShoppingBagOpen(true)}>
            <ShoppingBagIcon className="h-5 w-5" strokeWidth={1.5} />
            {itemCount > 0 && <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-[9px] font-semibold text-background">{itemCount}</span>}
          </button>
        </div>
      </div>

      {activeDropdown && (
        <div className="absolute left-0 right-0 top-full z-50 border-b border-border bg-nav" onMouseEnter={() => setActiveDropdown(activeDropdown)} onMouseLeave={() => setActiveDropdown(null)}>
          <div className="px-6 py-8">
            <div className="flex w-full justify-between">
              <div className="flex-1"><ul className="space-y-2">
                {navItems.find((item) => item.name === activeDropdown)?.submenuItems.map((subItem) => (
                  <li key={subItem}><Link to={getSubmenuHref(activeDropdown, subItem)} onClick={() => setActiveDropdown(null)} className="block py-2 text-sm font-light text-nav-foreground hover:text-nav-hover">{subItem}</Link></li>
                ))}
              </ul></div>
              <div className="flex space-x-6">
                {navItems.find((item) => item.name === activeDropdown)?.images.map((image) => (
                  <Link key={image.label} to={image.href} onClick={() => setActiveDropdown(null)} className="group relative block h-[280px] w-[400px] overflow-hidden">
                    <img src={image.src} alt={image.alt} className="h-full w-full object-cover transition-opacity group-hover:opacity-90" />
                    <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-black/35 px-2 py-1 text-xs font-light text-white"><span>{image.label}</span><ArrowRight size={12} /></div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {isSearchOpen && (
        <div className="absolute left-0 right-0 top-full z-50 border-b border-border bg-nav">
          <div className="mx-auto max-w-2xl px-6 py-8">
            <form onSubmit={submitSearch} className="mb-7 flex items-center gap-3 border-b border-border pb-2">
              <Search className="h-5 w-5 shrink-0 text-nav-foreground" strokeWidth={1.5} />
              <input aria-label="Search products" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products and categories..." className="min-w-0 flex-1 bg-transparent text-lg text-nav-foreground outline-none placeholder:text-nav-foreground/60" autoFocus />
              <button type="submit" className="text-sm underline underline-offset-4">Search</button>
              <button type="button" onClick={() => setIsSearchOpen(false)} aria-label="Close search" className="p-1"><X size={18} /></button>
            </form>
            <h3 className="mb-4 text-sm font-light text-nav-foreground">Popular searches</h3>
            <div className="flex flex-wrap gap-3">
              {popularSearches.map((search) => <button key={search} type="button" onClick={() => runSearch(search)} className="rounded-full border border-border px-4 py-2 text-sm font-light text-nav-foreground transition-colors hover:border-nav-hover">{search}</button>)}
            </div>
          </div>
        </div>
      )}

      {isMobileMenuOpen && (
        <div className="absolute left-0 right-0 top-full z-50 max-h-[calc(100vh-6rem)] overflow-y-auto border-b border-border bg-nav lg:hidden">
          <div className="space-y-6 px-6 py-8">
            <div className="flex items-center justify-between border-b border-border pb-4"><span className="text-sm">Currency</span><CurrencySelector /></div>
            <button type="button" className="flex items-center gap-2 text-sm" onClick={() => { setIsFavoritesOpen(true); setIsMobileMenuOpen(false); }}><Heart size={16} /> Your favorites</button>
            {navItems.map((item) => (
              <div key={item.name}>
                <Link to={item.href} className="block py-2 text-lg font-light text-nav-foreground" onClick={() => setIsMobileMenuOpen(false)}>{item.name}</Link>
                <div className="mt-3 space-y-2 pl-4">
                  {item.submenuItems.map((subItem) => <Link key={subItem} to={getSubmenuHref(item.name, subItem)} className="block py-1 text-sm font-light text-nav-foreground/70" onClick={() => setIsMobileMenuOpen(false)}>{subItem}</Link>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <ShoppingBag isOpen={isShoppingBagOpen} onClose={() => setIsShoppingBagOpen(false)} onViewFavorites={() => { setIsShoppingBagOpen(false); setIsFavoritesOpen(true); }} />
      <FavoritesPanel isOpen={isFavoritesOpen} onClose={() => setIsFavoritesOpen(false)} />
    </nav>
  );
};

export default Navigation;
