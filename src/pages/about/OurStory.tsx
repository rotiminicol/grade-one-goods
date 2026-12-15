import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/about/PageHeader";
import ContentSection from "../../components/about/ContentSection";
import ImageTextBlock from "../../components/about/ImageTextBlock";
import AboutSidebar from "../../components/about/AboutSidebar";
import heroImage from "@/assets/gog-hero.webp";

const OurStory = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex">
        <div className="hidden lg:block">
          <AboutSidebar />
        </div>
        
        <main className="w-full lg:w-[70vw] lg:ml-auto px-6">
          <PageHeader 
            title="Our Story" 
            subtitle="Practical goods. A connected international retail vision."
          />
          
          <ContentSection>
            <ImageTextBlock
              image={heroImage}
              imageAlt="Everyday essentials arranged in a warm home setting"
              title="An International Retail Brand"
              content="Grade One Goods is an international e-commerce retail business designed to sell consumer products through its independent online store and established third-party marketplaces. The brand focuses on practical, affordable and frequently purchased consumer goods."
              imagePosition="left"
            />
          </ContentSection>

          <ContentSection title="Our Vision">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-xl font-light text-foreground">Nigeria at Our Core</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Nigeria is a key domestic market in our business plan, with local fulfilment, Nigerian payment processing and customer support forming the foundation of the domestic shopping experience.
                </p>
              </div>
              <div className="space-y-6">
                <h3 className="text-xl font-light text-foreground">An International Outlook</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our international focus includes Europe, the United Kingdom and the United States. Expansion will follow compliant business, payment, logistics and fulfilment arrangements in eligible markets.
                </p>
              </div>
            </div>
          </ContentSection>

          <ContentSection title="Our Values">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-light text-foreground">Practicality</h3>
                <p className="text-muted-foreground">
                  A carefully selected range of electronics, home essentials, travel accessories and everyday convenience products.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-light text-foreground">Quality</h3>
                <p className="text-muted-foreground">
                  Product selection guided by quality, supplier reliability, market demand and regulatory compliance.
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-light text-foreground">Connection</h3>
                <p className="text-muted-foreground">
                  An independent online store at the centre of a multi-channel retail business, supported by marketplaces and social commerce.
                </p>
              </div>
            </div>
          </ContentSection>
        </main>
      </div>
      
      <Footer />
    </div>
  );
};

export default OurStory;
