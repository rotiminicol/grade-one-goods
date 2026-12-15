import travelImage from "@/assets/gog-category-travel.webp";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const EditorialSection = () => (
  <section className="w-full mb-16 px-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
      <div className="space-y-4 max-w-[630px]">
        <h2 className="text-2xl font-normal text-foreground leading-tight md:text-xl">Grade One Goods. Built for Everyday Life.</h2>
        <p className="text-sm font-light text-foreground leading-relaxed">We’re building a focused range of practical, affordable consumer goods for customers in Nigeria and eligible international markets. The independent online store is planned as the central destination, supported by future marketplace and social channels including Amazon, eBay, TikTok, Instagram, Facebook and WhatsApp, subject to eligibility.</p>
        <p className="text-xs font-light text-muted-foreground leading-relaxed">Market availability, payment methods and fulfilment options will be confirmed as the business prepares to launch.</p>
        <Link to="/about/our-story" className="inline-flex items-center gap-1 text-sm font-light text-foreground hover:text-foreground/80 transition-colors duration-200">
          <span>Read our full story</span><ArrowRight size={12} />
        </Link>
      </div>
      <div className="order-first md:order-last">
        <div className="w-full aspect-square overflow-hidden">
          <img src={travelImage} alt="Thoughtfully arranged travel and everyday work essentials" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </section>
);

export default EditorialSection;
