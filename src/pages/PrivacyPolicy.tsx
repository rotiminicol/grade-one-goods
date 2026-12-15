import Header from "../components/header/Header";
import Footer from "../components/footer/Footer";

const PrivacyPolicy = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-6">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-light text-foreground mb-4">Privacy Policy</h1>
          <p className="text-muted-foreground">Grade One Goods · Awaiting final approval</p>
        </header>
        <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-light text-foreground mb-4">Privacy & Data Protection</h2>
              <p className="text-muted-foreground leading-relaxed">The Grade One Goods project brief requires customer data to be handled according to applicable privacy and data-protection legislation, including GDPR where applicable.</p>
            </section>
            <section>
              <h2 className="text-2xl font-light text-foreground mb-4">Policy in Preparation</h2>
              <p className="text-muted-foreground leading-relaxed">The final privacy policy is awaiting client and legal approval. It will need to identify the legal seller and data controller, describe the actual information collected and its purposes, and explain retention, service providers, international transfers and customer rights.</p>
            </section>
            <section>
              <h2 className="text-2xl font-light text-foreground mb-4">Before Launch</h2>
              <p className="text-muted-foreground leading-relaxed">Official privacy contact details and the final privacy policy must be supplied before the store accepts customer information or real orders. This page is a preview notice, not an approved privacy policy.</p>
            </section>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default PrivacyPolicy;
