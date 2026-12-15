import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

const TermsOfService = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-6">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-light text-foreground mb-4">Terms of Service</h1>
          <p className="text-muted-foreground">Grade One Goods · Awaiting final approval</p>
        </header>
        <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-light text-foreground mb-4">Store Preview</h2>
              <p className="text-muted-foreground leading-relaxed">Grade One Goods is a planned international consumer-goods retail business. Products, prices and checkout shown in this preview are retained from the original template and do not represent an offer for sale or a confirmed order.</p>
            </section>
            <section>
              <h2 className="text-2xl font-light text-foreground mb-4">Terms in Preparation</h2>
              <p className="text-muted-foreground leading-relaxed">Final terms and conditions are awaiting client and legal approval. They must reflect the actual legal seller, approved payment methods, product availability, delivery destinations, customs arrangements, warranties and applicable consumer rights.</p>
            </section>
            <section>
              <h2 className="text-2xl font-light text-foreground mb-4">Shipping, Returns & Payment</h2>
              <p className="text-muted-foreground leading-relaxed">Market-specific shipping rates, return terms and payment eligibility must be confirmed before launch. The client brief proposes a Nigerian and an eligible international shopping experience; it does not establish final commercial or legal terms.</p>
            </section>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default TermsOfService;
