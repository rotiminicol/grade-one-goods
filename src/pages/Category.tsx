import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";
import ProductGrid from "../components/category/ProductGrid";
import techImage from "@/assets/gog-category-tech.webp";
import homeImage from "@/assets/gog-category-home.webp";
import powerImage from "@/assets/gog-category-power.webp";
import travelImage from "@/assets/gog-category-travel.webp";

const categories = [
  { title: "Electronics & gadgets", slug: "electronics-and-gadgets", image: techImage, description: "Everyday technology concepts." },
  { title: "Mobile phone accessories", slug: "mobile-phone-accessories", image: techImage, description: "Illustrative accessory concepts." },
  { title: "Computer accessories", slug: "computer-accessories", image: techImage, description: "Sample ideas for desks and devices." },
  { title: "Home & kitchen gadgets", slug: "home-and-kitchen-gadgets", image: homeImage, description: "Illustrative home-category concepts." },
  { title: "Lighting & portable power", slug: "lighting-and-portable-power", image: powerImage, description: "Sample lighting and power concepts." },
  { title: "Personal-care accessories", slug: "personal-care-accessories", image: homeImage, description: "Illustrative everyday accessory ideas." },
  { title: "Travel accessories", slug: "travel-accessories", image: travelImage, description: "Sample concepts for travel routines." },
  { title: "Student & office essentials", slug: "student-and-office-essentials", image: travelImage, description: "Illustrative desk and study concepts." },
  { title: "Smart-home accessories", slug: "smart-home-accessories", image: powerImage, description: "Sample connected-home category ideas." },
  { title: "Household convenience", slug: "household-convenience-products", image: homeImage, description: "Illustrative household concepts." },
];

const Category = () => {
  const { category: categorySlug = "shop" } = useParams();
  const selected = categories.find((item) => item.slug === categorySlug);
  const allProducts = categorySlug === "shop";
  const specialTitle = categorySlug === "best-sellers"
    ? "Featured demo concepts"
    : categorySlug === "deals"
      ? "Illustrative catalog examples"
      : categorySlug === "new-in"
        ? "New demo concepts"
        : "Shop all categories";
  const title = selected?.title ?? specialTitle;
  const description = selected?.description ?? "Explore sample product concepts and category imagery in this frontend demonstration. No live catalog, orders, or prices are represented.";
  const image = selected?.image ?? techImage;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-[1600px] px-4 pb-20 pt-8 sm:px-6 lg:px-8">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 text-xs text-muted-foreground transition hover:text-foreground"><ArrowLeft size={14} /> Back home</Link>
        {!allProducts && (
          <section className="grid overflow-hidden bg-[#e9e5dc] md:grid-cols-2">
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-14 lg:py-16">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#756c5d]">Grade One Goods · Illustrative demo</p>
              <h1 className="max-w-xl text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{title}</h1>
              <p className="mt-5 max-w-lg text-sm leading-6 text-[#5b564d]">{description}</p>
              <p className="mt-4 max-w-lg text-xs leading-5 text-[#5b564d]">Sample concepts and EUR amounts are illustrative only. They do not indicate confirmed products, prices, stock, availability, or offers.</p>
              <Link to="/category/shop" className="mt-7 inline-flex min-h-11 w-fit items-center gap-2 bg-[#26251f] px-5 text-sm font-medium text-white transition hover:bg-[#454238]">Shop demo concepts <ArrowRight size={15} /></Link>
            </div>
            <div className="min-h-64 md:min-h-[380px]"><img src={image} alt={`${title} category illustration`} className="h-full w-full object-cover" /></div>
          </section>
        )}
        {allProducts && (
          <section className="mb-10 max-w-3xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#756c5d]">Browse the range · Demo only</p>
            <h1 className="text-4xl font-medium tracking-[-0.04em] sm:text-5xl">Shop sample goods</h1>
            <p className="mt-5 text-sm leading-6 text-muted-foreground">Browse fictional frontend concepts using the current Grade One Goods visual direction. Nothing shown is a confirmed product or offer.</p>
          </section>
        )}
        <section className="mt-10" aria-label="Illustrative sample product catalog">
          <ProductGrid categorySlug={categorySlug} />
        </section>
        {allProducts && (
          <section className="mt-16 border-t border-border pt-8">
            <div className="mb-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">Category imagery</p>
              <h2 className="mt-2 text-2xl font-medium tracking-[-0.03em]">Explore focus areas</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">The images below illustrate broad category directions; they are not product listings or availability indicators.</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {categories.map((item) => (
                <Link to={`/category/${item.slug}`} key={item.slug} className="group border border-border bg-white/60 transition hover:border-[#9a907f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground">
                  <div className="aspect-[4/3] overflow-hidden bg-[#ebe7df]"><img src={item.image} alt={`${item.title} category illustration`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" /></div>
                  <div className="flex min-h-[92px] items-center justify-between gap-3 p-4"><div><h3 className="text-sm font-medium">{item.title}</h3><p className="mt-1 text-xs text-muted-foreground">{item.description}</p></div><ArrowRight className="shrink-0 text-[#756c5d]" size={16} /></div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Category;
