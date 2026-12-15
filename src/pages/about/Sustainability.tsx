import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/about/PageHeader";
import ContentSection from "../../components/about/ContentSection";
import AboutSidebar from "../../components/about/AboutSidebar";

const Sustainability = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <div className="hidden lg:block"><AboutSidebar /></div>
        <main className="w-full lg:w-[70vw] lg:ml-auto px-6">
          <PageHeader title="Product Standards" subtitle="Careful product selection for everyday needs." />

          <ContentSection title="Our Approach to Quality">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h3 className="text-xl font-light text-foreground">Practical & Affordable</h3>
                <p className="text-muted-foreground leading-relaxed">The initial Grade One Goods catalogue will focus on practical, affordable and frequently purchased consumer goods. A carefully selected launch range will support quality control and informed product selection.</p>
              </div>
              <div className="space-y-6">
                <h3 className="text-xl font-light text-foreground">Reliable Suppliers</h3>
                <p className="text-muted-foreground leading-relaxed">Our product approval criteria include product quality, supplier reliability, market demand, shipping costs, regulatory compliance and return or warranty risk.</p>
              </div>
            </div>
          </ContentSection>
          <ContentSection title="Clear Product Information">
              <p className="text-muted-foreground leading-relaxed">Each final product listing is intended to include a description, images, specifications, stock availability, shipping information, warranty details and return eligibility. Current storefront images are illustrative category photography, not confirmed products or stock.</p>
          </ContentSection>
          <ContentSection title="Safety & Compliance">
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed">Products requiring special regulatory approval must not be listed until the applicable requirements are satisfied. Product safety, traceability, electrical safety and battery transport requirements will be reviewed where relevant.</p>
              <p className="text-muted-foreground leading-relaxed">Applicable requirements vary by product and destination. No product certification or regulatory approval is claimed by this preview.</p>
            </div>
          </ContentSection>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Sustainability;
