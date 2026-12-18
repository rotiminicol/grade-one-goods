import { useState, type FormEvent } from "react";
import { useStore } from "@/context/StoreContext";
import { Link, useParams } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  CircleHelp,
  Compass,
  FileText,
  Globe2,
  PackageCheck,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Store,
  Truck,
} from "lucide-react";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { INFO_PAGE_CONFIG, INFO_PAGE_PATHS, INFO_PAGE_SLUGS, type FAQ, type InfoPageSlug, type InfoSection } from "./pageContent";

const CARD_ICONS = {
  shop: ShoppingBag,
  check: BadgeCheck,
  globe: Globe2,
  box: PackageCheck,
  return: RotateCcw,
  truck: Truck,
  book: BookOpen,
  store: Store,
} as const;

const RELATED_LABELS: Record<InfoPageSlug, string> = {
  "about-us": "About Us",
  "grade-one-goods": "Grade One Goods",
  "shopping-guide": "Shopping Guide",
  "product-standards": "Product Standards",
  returns: "Returns",
  shipping: "Shipping",
  "contact-us": "Contact Us",
  "our-markets": "Our Markets",
  "wholesale-bulk-sales": "Wholesale & Bulk Sales",
};

function Callout({ title, text, sample = false }: NonNullable<InfoSection["callout"]>) {
  return (
    <aside className={`mt-8 border p-5 sm:p-6 ${sample ? "border-foreground/30 bg-secondary/70" : "border-border bg-secondary/50"}`}>
      <div className="flex gap-3">
        <span className="mt-0.5 shrink-0 text-foreground/70" aria-hidden="true">
          {sample ? <FileText size={19} strokeWidth={1.5} /> : <ShieldCheck size={19} strokeWidth={1.5} />}
        </span>
        <div>
          <p className="text-sm font-normal tracking-wide">{title}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
        </div>
      </div>
    </aside>
  );
}

function InfoForm({ kind }: { kind: "contact" | "wholesale" }) {
  const [confirmation, setConfirmation] = useState(false);
  const { createMessage } = useStore();
  const isWholesale = kind === "wholesale";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    createMessage({ kind, name: String(data.get("name")), email: String(data.get("email")), topic: String(data.get("topic") ?? "Wholesale enquiry"), message: String(data.get("message")), business: String(data.get("business") ?? ""), market: String(data.get("market") ?? ""), product: String(data.get("product") ?? ""), quantity: String(data.get("quantity") ?? "") });
    setConfirmation(true);
    event.currentTarget.reset();
  };

  const fieldClass = "mt-2 w-full rounded-none border border-border bg-background px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground";
  const labelClass = "block text-sm text-foreground";

  return (
    <section aria-labelledby="enquiry-form-title" className="border border-border bg-secondary/40 p-5 sm:p-8">
      <div className="mb-7 max-w-xl">
        <p className="mb-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">Business enquiries</p>
        <h2 id="enquiry-form-title" className="text-2xl font-light sm:text-3xl">{isWholesale ? "Share your enquiry" : "Send a message"}</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{isWholesale ? "Tell us what your business needs. Your enquiry is recorded in the local CMS on this device." : "Your message is recorded in the local CMS on this device."}</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className={labelClass}>Your name<input className={fieldClass} name="name" autoComplete="name" required maxLength={100} placeholder="Name" /></label>
          <label className={labelClass}>Email address<input className={fieldClass} name="email" type="email" autoComplete="email" required maxLength={160} placeholder="you@example.com" /></label>
          {isWholesale && <>
            <label className={labelClass}>Business name <span className="text-muted-foreground">(optional)</span><input className={fieldClass} name="business" autoComplete="organization" maxLength={120} placeholder="Business or organization" /></label>
            <label className={labelClass}>Destination market<input className={fieldClass} name="market" maxLength={100} placeholder="Where would this be for?" /></label>
            <label className={labelClass}>Product or category<input className={fieldClass} name="product" maxLength={160} placeholder="What are you interested in?" /></label>
            <label className={labelClass}>Approximate quantity<input className={fieldClass} name="quantity" maxLength={80} placeholder="If known" /></label>
          </>}
          {!isWholesale && <label className={labelClass}>Topic<input className={fieldClass} name="topic" required maxLength={120} placeholder="What is your question about?" /></label>}
        </div>
        <label className={`${labelClass} block`}>{isWholesale ? "Additional details" : "Your message"}<textarea className={`${fieldClass} min-h-32 resize-y`} name="message" required maxLength={2000} placeholder="Add a little more context…" /></label>
        <p className="text-xs leading-relaxed text-muted-foreground">Frontend-only: enquiries stay on this device and are not emailed or sent to the store. Use test details.</p>
        <button type="submit" className="inline-flex min-h-12 items-center gap-3 bg-foreground px-5 py-3 text-sm text-background transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2">
          {isWholesale ? "Submit enquiry" : "Send message"}<Send size={15} strokeWidth={1.5} aria-hidden="true" />
        </button>
        {confirmation && <div role="status" className="flex items-start gap-2 border border-border bg-background p-4 text-sm leading-relaxed text-foreground"><Check size={17} className="mt-0.5 shrink-0" aria-hidden="true" /><span><strong className="font-normal">Enquiry recorded.</strong> Saved in the CMS on this device. No email was sent.</span></div>}
      </form>
    </section>
  );
}

function FAQList({ faqs }: { faqs: FAQ[] }) {
  return (
    <section className="border-t border-border pt-12" aria-labelledby="faq-heading">
      <div className="mb-6 flex items-center gap-3">
        <CircleHelp size={20} strokeWidth={1.5} aria-hidden="true" />
        <h2 id="faq-heading" className="text-2xl font-light sm:text-3xl">Frequently asked</h2>
      </div>
      <div className="divide-y divide-border border-y border-border">
        {faqs.map((faq) => <details key={faq.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-base font-light marker:hidden [&::-webkit-details-marker]:hidden">
            {faq.question}<span className="text-xl text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="max-w-3xl pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
        </details>)}
      </div>
    </section>
  );
}

function InfoSectionView({ section, index }: { section: InfoSection; index: number }) {
  return (
    <section id={section.id ?? `section-${index}`} className="scroll-mt-32 border-t border-border py-12 sm:py-16">
      <div className="mb-8 max-w-3xl">
        {section.eyebrow && <p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">{section.eyebrow}</p>}
        <h2 className="text-2xl font-light leading-tight sm:text-3xl">{section.title}</h2>
        {section.text?.map((paragraph) => <p key={paragraph} className="mt-5 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">{paragraph}</p>)}
      </div>
      {section.cards && <div className={`grid gap-4 ${section.cards.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
        {section.cards.map((card) => {
          const Icon = CARD_ICONS[card.icon ?? "check"];
          return <article key={card.title} className="min-h-48 border border-border p-5 sm:p-6">
            <Icon size={20} strokeWidth={1.4} className="mb-7 text-muted-foreground" aria-hidden="true" />
            <h3 className="text-lg font-light">{card.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
          </article>;
        })}
      </div>}
      {section.steps && <div className="grid gap-0 border-y border-border md:grid-cols-3 md:divide-x md:divide-border">
        {section.steps.map((step, stepIndex) => <article key={step.title} className="flex gap-4 border-b border-border py-5 last:border-0 md:block md:border-0 md:p-6 md:first:pl-0">
          <span className="mt-0.5 text-sm tabular-nums text-muted-foreground">0{stepIndex + 1}</span>
          <div><h3 className="text-lg font-light">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p></div>
        </article>)}
      </div>}
      {section.bullets && <ul className="max-w-3xl space-y-3">
        {section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><Check size={16} className="mt-0.5 shrink-0 text-foreground/70" aria-hidden="true" />{bullet}</li>)}
      </ul>}
      {section.callout && <Callout {...section.callout} />}
    </section>
  );
}

function RelatedPages({ slugs }: { slugs: InfoPageSlug[] }) {
  return (
    <nav aria-label="Related information" className="border-t border-border py-12 sm:py-16">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-light">Explore more</h2>
        <Compass size={19} strokeWidth={1.4} className="text-muted-foreground" aria-hidden="true" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {slugs.map((slug) => <Link key={slug} to={INFO_PAGE_PATHS[slug]} className="group flex min-h-16 items-center justify-between border border-border px-4 py-3 text-sm transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground">
          <span>{RELATED_LABELS[slug]}</span><ArrowUpRight size={16} strokeWidth={1.5} className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </Link>)}
      </div>
    </nav>
  );
}

function InvalidSlug() {
  return <div className="mx-auto max-w-5xl px-6 py-24"><p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">Information</p><h1 className="text-4xl font-light">Page not found</h1><p className="mt-4 text-muted-foreground">That information page is not available.</p><Link className="mt-8 inline-flex items-center gap-2 text-sm underline underline-offset-4" to={INFO_PAGE_PATHS["grade-one-goods"]}>Explore Grade One Goods<ArrowRight size={15} aria-hidden="true" /></Link></div>;
}

export default function InfoPage() {
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const config = routeSlug && INFO_PAGE_SLUGS.includes(routeSlug as InfoPageSlug)
    ? INFO_PAGE_CONFIG[routeSlug as InfoPageSlug]
    : undefined;

  if (!config) {
    return <div className="min-h-screen bg-background"><Header /><main><InvalidSlug /></main><Footer /></div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <header className="border-b border-border py-12 sm:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.58fr)] lg:items-end lg:gap-16">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-muted-foreground">{config.eyebrow}</p>
              <h1 className="max-w-4xl text-4xl font-light leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">{config.title}</h1>
            </div>
            <div className="lg:pb-1">
              <p className="text-lg font-light leading-relaxed text-foreground/80">{config.subtitle}</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{config.lead}</p>
            </div>
          </div>
          <nav aria-label="Breadcrumb" className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
            <Link className="underline-offset-4 hover:underline" to={INFO_PAGE_PATHS["grade-one-goods"]}>Grade One Goods</Link><span aria-hidden="true">/</span><span aria-current="page" className="text-foreground/80">{config.title}</span>
          </nav>
        </header>

        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-16">
          <div className="min-w-0">
            {config.sections.map((section, index) => <InfoSectionView key={`${section.title}-${index}`} section={section} index={index} />)}
            {config.form && <div className="border-t border-border py-12 sm:py-16"><InfoForm kind={config.form} /></div>}
            {config.faqs && <div className="py-12 sm:py-16"><FAQList faqs={config.faqs} /></div>}
            <RelatedPages slugs={config.related} />
            <p className="border-t border-border py-5 text-xs leading-relaxed text-muted-foreground">Business, shipping, and legal arrangements remain subject to client approval before live purchases begin.</p>
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-36 border-l border-border py-12 pl-6">
              <p className="mb-5 text-xs uppercase tracking-[0.18em] text-muted-foreground">On this page</p>
              <nav className="space-y-4" aria-label="On this page">
                {config.sections.map((section) => <a key={section.title} href={section.id ? `#${section.id}` : `#section-${config.sections.indexOf(section)}`} className="block text-sm text-muted-foreground transition-colors hover:text-foreground">{section.title}</a>)}
                {config.faqs && <a href="#faq-heading" className="block text-sm text-muted-foreground transition-colors hover:text-foreground">Frequently asked</a>}
              </nav>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
