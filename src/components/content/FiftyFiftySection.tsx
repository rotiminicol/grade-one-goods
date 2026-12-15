import earringsCollection from "@/assets/earrings-collection.png";
import linkBracelet from "@/assets/link-bracelet.png";
import { Link } from "react-router-dom";

const FiftyFiftySection = () => {
  return (
    <section className="w-full mb-16 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Link to="/category/electronics-and-gadgets" className="block">
            <div className="w-full aspect-square mb-3 overflow-hidden">
              <img 
                src={earringsCollection} 
                alt="Earrings collection" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>
          <div className="">
            <h3 className="text-sm font-normal text-foreground mb-1">
              Electronics & Gadgets
            </h3>
            <p className="text-sm font-light text-foreground">
              Practical technology and accessories for everyday life
            </p>
          </div>
        </div>

        <div>
          <Link to="/category/home-and-kitchen-gadgets" className="block">
            <div className="w-full aspect-square mb-3 overflow-hidden">
              <img 
                src={linkBracelet} 
                alt="Chain link bracelet" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </Link>
          <div className="">
            <h3 className="text-sm font-normal text-foreground mb-1">
              Home & Kitchen
            </h3>
            <p className="text-sm font-light text-foreground">
              Useful essentials that make everyday living easier
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FiftyFiftySection;