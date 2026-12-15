import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import gogLogoMark from "@/assets/grade-one-goods-mark-black.png";

const CheckoutHeader = () => {
  return (
    <header className="w-full bg-background border-b border-muted-foreground/20">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="relative flex items-center justify-between">
          {/* Left side - Continue Shopping */}
          <Link 
            to="/" 
            className="flex items-center gap-2 text-foreground hover:text-foreground/80 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="text-sm font-light hidden sm:inline">Continue Shopping</span>
          </Link>

          {/* Center - Logo - Absolutely positioned to ensure perfect centering */}
          <Link to="/" aria-label="Grade One Goods home" className="absolute left-1/2 flex -translate-x-1/2 transform items-center gap-1.5 sm:gap-2">
            <img src={gogLogoMark} alt="" className="h-9 w-9 object-contain sm:h-10 sm:w-10" />
            <span className="block whitespace-nowrap text-[11px] font-medium tracking-[0.08em] text-foreground sm:text-base">GRADE ONE GOODS</span>
          </Link>

          {/* Right side - Support */}
          <div className="text-sm font-light text-foreground">
            Support
          </div>
        </div>
      </div>
    </header>
  );
};

export default CheckoutHeader;
