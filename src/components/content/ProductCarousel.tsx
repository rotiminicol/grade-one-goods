import { ArrowRight } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import techImage from "@/assets/gog-category-tech.webp";
import homeImage from "@/assets/gog-category-home.webp";
import powerImage from "@/assets/gog-category-power.webp";
import travelImage from "@/assets/gog-category-travel.webp";

const categories = [
  { slug: "electronics-and-gadgets", name: "Electronics & mobile", label: "Everyday tech", image: techImage },
  { slug: "home-and-kitchen-gadgets", name: "Home & kitchen", label: "Useful home finds", image: homeImage },
  { slug: "lighting-and-portable-power", name: "Lighting & portable power", label: "Ready for the day", image: powerImage },
  { slug: "travel-accessories", name: "Travel, study & work", label: "Essentials on the move", image: travelImage },
];

const ProductCarousel = () => (
  <section className="w-full mb-16 px-6">
    <p className="text-xs font-light text-muted-foreground mb-4">Opening catalogue in preparation. These images illustrate the categories; product selections and prices are not yet confirmed.</p>
    <Carousel opts={{ align: "start", loop: false }} className="w-full">
      <CarouselContent>
        {categories.map((category) => (
          <CarouselItem key={category.slug} className="basis-1/2 md:basis-1/3 lg:basis-1/4 pr-2 md:pr-4">
            <Link to={`/category/${category.slug}`} className="group block">
              <Card className="border-none shadow-none bg-transparent">
                <CardContent className="p-0">
                  <div className="aspect-square mb-3 overflow-hidden bg-muted/10">
                    <img src={category.image} alt={category.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-light text-muted-foreground">{category.label}</p>
                    <div className="flex justify-between items-center">
                      <h3 className="text-sm font-medium text-foreground">{category.name}</h3>
                      <ArrowRight size={14} className="text-foreground transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  </section>
);

export default ProductCarousel;
