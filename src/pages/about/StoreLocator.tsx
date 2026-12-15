import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/about/PageHeader";
import ContentSection from "../../components/about/ContentSection";
import AboutSidebar from "../../components/about/AboutSidebar";

const StoreLocator = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <div className="hidden lg:block"><AboutSidebar /></div>
        <main className="w-full lg:w-[70vw] lg:ml-auto px-6">
          <PageHeader title="Our Markets" subtitle="A domestic foundation. An international ambition." />

          <ContentSection title="Nigeria">
            <p className="text-muted-foreground leading-relaxed">Nigeria is a primary market for Grade One Goods. The business plan includes domestic retail, local product storage, order preparation, courier delivery, customer returns and Nigerian payment processing.</p>
          </ContentSection>
          <ContentSection title="Europe, United Kingdom & United States">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-xl font-light text-foreground">International Retail</h3>
                <p className="text-muted-foreground leading-relaxed">Cross-border e-commerce is intended to reach Europe, the UK, the USA and other eligible markets. Availability will depend on product compliance, payment eligibility and fulfilment arrangements.</p>
              </div>
              <div className="space-y-6">
                <h3 className="text-xl font-light text-foreground">Proposed Operating Base</h3>
                <p className="text-muted-foreground leading-relaxed">The Republic of Cyprus and Nigeria are the proposed operating bases. International operations are subject to the appropriate legal, business registration and tax requirements.</p>
              </div>
            </div>
          </ContentSection>
          <ContentSection title="One Brand. Multiple Channels.">
            <p className="text-muted-foreground leading-relaxed">The independent Grade One Goods website will be the central brand destination. Amazon and eBay are planned sales channels; TikTok, Instagram, Facebook and WhatsApp will support product discovery and customer acquisition. Marketplace availability remains subject to seller approval. TikTok Shop is a separate expansion milestone, subject to eligibility.</p>
          </ContentSection>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default StoreLocator;
