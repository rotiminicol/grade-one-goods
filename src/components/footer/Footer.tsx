import { Link } from "react-router-dom";
import CurrencySelector from "@/components/header/CurrencySelector";
import gogLogo from "@/assets/grade-one-goods-logo-black.png";

const Footer = () => {
  return (
    <footer className="w-full bg-background text-foreground pt-8 pb-2 px-6 border-t border-border mt-48">
      <div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-8">
          <div>
            <img src={gogLogo} alt="Grade One Goods" className="mb-5 h-auto w-32" />
            <p className="text-sm font-light text-foreground/70 leading-relaxed max-w-md mb-6">
              Practical, affordable consumer goods. An international retail vision for everyday life.
            </p>
            <div className="space-y-2 text-sm font-light text-foreground/70">
              <div>
                <p className="font-normal text-foreground mb-1">Focus Markets</p>
                <p>Nigeria · Europe · United Kingdom · United States</p>
              </div>
              <div>
                <p className="font-normal text-foreground mb-1 mt-3">Online Store</p>
                <p>gradeonegoods.com</p>
                <Link to="/about/contact-us" className="inline-block mt-2 underline underline-offset-4">Customer care & enquiries</Link>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-sm font-normal mb-4">Shop</h4>
              <ul className="space-y-2">
                {[
                  ["All Products", "shop"], ["Best Sellers", "best-sellers"], ["Deals", "deals"],
                  ["Electronics & Gadgets", "electronics-and-gadgets"], ["Home & Kitchen", "home-and-kitchen-gadgets"],
                  ["Travel Accessories", "travel-accessories"]
                ].map(([label, slug]) => <li key={slug}><Link to={`/category/${slug}`} className="text-sm font-light text-foreground/70 hover:text-foreground transition-colors">{label}</Link></li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-normal mb-4">Support</h4>
              <ul className="space-y-2">
                {[
                  ["Shopping Guide", "shopping-guide"], ["Product Standards", "product-standards"],
                  ["Returns", "returns"], ["Shipping", "shipping"], ["Contact Us", "contact-us"]
                ].map(([label, slug]) => <li key={label}><Link to={`/about/${slug}`} className="text-sm font-light text-foreground/70 hover:text-foreground transition-colors">{label}</Link></li>)}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-normal mb-4">Grade One Goods</h4>
              <ul className="space-y-2">
                <li><Link to="/about/grade-one-goods" className="text-sm font-light text-foreground/70 hover:text-foreground transition-colors">Grade One Goods</Link></li>
                <li><Link to="/about/about-us" className="text-sm font-light text-foreground/70 hover:text-foreground transition-colors">About Us</Link></li>
                <li><Link to="/about/our-markets" className="text-sm font-light text-foreground/70 hover:text-foreground transition-colors">Our Markets</Link></li>
                <li><Link to="/about/wholesale-bulk-sales" className="text-sm font-light text-foreground/70 hover:text-foreground transition-colors">Wholesale & Bulk Sales</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-border -mx-6 px-6 pt-2">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm font-light text-foreground mb-1 md:mb-0">
            © {new Date().getFullYear()} Grade One Goods. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <CurrencySelector />
            <Link to="/account" className="text-sm font-light">My account</Link>
            <Link to="/cms" className="text-sm font-light">Store admin</Link>
            <Link to="/privacy-policy" className="text-sm font-light text-foreground hover:text-foreground/70 transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-sm font-light text-foreground hover:text-foreground/70 transition-colors">Terms of Service</Link>
            <button type="button" onClick={() => window.dispatchEvent(new Event("grade-one-goods:open-cookie-settings"))} className="text-sm font-light text-foreground hover:text-foreground/70 transition-colors">Cookie settings</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
