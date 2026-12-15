import travelImage from "@/assets/gog-category-travel.webp";
import powerImage from "@/assets/gog-category-power.webp";
import { Link } from "react-router-dom";

const OneThirdTwoThirdsSection = () => (
  <section className="w-full mb-16 px-6">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <Link to="/category/travel-accessories" className="block">
          <div className="w-full h-[500px] lg:h-[800px] mb-3 overflow-hidden">
            <img src={travelImage} alt="Travel, student and office essentials arranged for everyday use" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        </Link>
        <div>
          <h3 className="text-sm font-normal text-foreground mb-1">Travel & Everyday Essentials</h3>
          <p className="text-sm font-light text-foreground">Practical essentials for life on the move</p>
        </div>
      </div>
      <div className="lg:col-span-2">
        <Link to="/category/lighting-and-portable-power" className="block">
          <div className="w-full h-[500px] lg:h-[800px] mb-3 overflow-hidden">
            <img src={powerImage} alt="Portable lighting and power accessories" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
          </div>
        </Link>
        <div>
          <h3 className="text-sm font-normal text-foreground mb-1">Lighting & Portable Power</h3>
          <p className="text-sm font-light text-foreground">Helpful everyday goods designed to keep you ready</p>
        </div>
      </div>
    </div>
  </section>
);

export default OneThirdTwoThirdsSection;
