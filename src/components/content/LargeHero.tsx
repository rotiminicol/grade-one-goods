import heroImage from "@/assets/gog-hero.webp";

const LargeHero = () => (
  <section className="w-full mb-16 px-6">
    <div className="w-full aspect-[16/9] mb-3 overflow-hidden">
      <img src={heroImage} alt="A considered selection of practical everyday consumer goods" className="w-full h-full object-cover" />
    </div>
    <div>
      <h2 className="text-sm font-normal text-foreground mb-1">Everyday Goods. International Vision.</h2>
      <p className="text-sm font-light text-foreground">Practical, affordable consumer goods — for Nigeria and beyond</p>
    </div>
  </section>
);

export default LargeHero;
