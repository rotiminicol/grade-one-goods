import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import PageHeader from "../../components/about/PageHeader";
import ContentSection from "../../components/about/ContentSection";
import AboutSidebar from "../../components/about/AboutSidebar";

const CustomerCare = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <div className="hidden lg:block"><AboutSidebar /></div>
        <main className="w-full lg:w-[70vw] lg:ml-auto px-6">
          <PageHeader title="Customer Care" subtitle="Product questions, delivery enquiries and support." />

          <ContentSection title="Contact Us">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-light text-foreground">Email Support</h3>
                <p className="text-muted-foreground">Official support email to be confirmed before launch.</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-light text-foreground">WhatsApp Support</h3>
                <p className="text-muted-foreground">Official WhatsApp contact to be confirmed before launch.</p>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-light text-foreground">Order Enquiries</h3>
                <p className="text-muted-foreground">Order tracking and customer support are planned for the live store. This preview does not accept orders or messages.</p>
              </div>
            </div>
          </ContentSection>
          <div id="returns" className="scroll-mt-24">
            <ContentSection title="Returns & Refunds">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">The planned returns process includes a returns request, return authorization, reason for return, product condition, shipment tracking and a refund or replacement resolution.</p>
                <p className="text-muted-foreground leading-relaxed">Return eligibility and warranty information will be provided for each final product. Market-specific return periods, charges and refund terms are awaiting approval; the template's product policies are not confirmed Grade One Goods policies.</p>
              </div>
            </ContentSection>
          </div>
          <div id="bulk-orders" className="scroll-mt-24">
            <ContentSection title="Wholesale & Bulk Sales">
              <p className="text-muted-foreground leading-relaxed">Wholesale and bulk sales are part of the Grade One Goods business model. Businesses and resellers will be able to request quotations once the official enquiry channel and product catalogue are ready.</p>
            </ContentSection>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default CustomerCare;
