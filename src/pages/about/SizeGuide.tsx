import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/about/PageHeader";
import ContentSection from "../../components/about/ContentSection";
import AboutSidebar from "../../components/about/AboutSidebar";

const SizeGuide = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <div className="hidden lg:block"><AboutSidebar /></div>
        <main className="w-full lg:w-[70vw] lg:ml-auto px-6">
          <PageHeader title="Shopping Guide" subtitle="Preparing two shopping experiences: Nigeria and international." />

          <ContentSection title="Choose Your Market">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-xl font-light text-foreground">Nigeria Store</h3>
                <p className="text-muted-foreground leading-relaxed">The Nigerian shopping experience is planned around NGN pricing, domestic delivery options and Nigerian customer support.</p>
                <p className="text-muted-foreground leading-relaxed">Paystack and bank transfer are proposed payment options. Pay-on-delivery will only be offered where supported. Available methods depend on account approval and configuration.</p>
              </div>
              <div className="space-y-6">
                <h3 className="text-xl font-light text-foreground">International Store</h3>
                <p className="text-muted-foreground leading-relaxed">The international experience is planned for eligible destinations with EUR, GBP and USD display, international shipping information and customs guidance.</p>
                <p className="text-muted-foreground leading-relaxed">International card payments will depend on an approved provider and eligible business account. Display currency is not necessarily the currency accepted or settled by a payment provider.</p>
              </div>
            </div>
          </ContentSection>
          <div id="shipping" className="scroll-mt-24">
            <ContentSection title="Shipping & Delivery">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">Domestic fulfilment is planned in Nigeria. International fulfilment will be arranged through eligible locations and suitable logistics partners, with tracked shipments and delivery information.</p>
                <p className="text-muted-foreground leading-relaxed">Delivery destinations, rates, estimated times and any customs charges must be confirmed before launch. This preview does not offer confirmed shipping services.</p>
              </div>
            </ContentSection>
          </div>
          <ContentSection title="Before You Order">
            <p className="text-muted-foreground leading-relaxed">The products, prices, shopping bag and checkout currently come from the template and are shown for preview only. Final Grade One Goods listings and approved payment options will replace them before real orders are accepted.</p>
          </ContentSection>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default SizeGuide;
