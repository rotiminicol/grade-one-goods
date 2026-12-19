export type InfoPageSlug =
  | "about-us"
  | "grade-one-goods"
  | "shopping-guide"
  | "product-standards"
  | "returns"
  | "shipping"
  | "contact-us"
  | "our-markets"
  | "wholesale-bulk-sales";

type InfoCard = { title: string; text: string; icon?: "shop" | "check" | "globe" | "box" | "return" | "truck" | "book" | "store" };
export type InfoSection = {
  id?: string;
  eyebrow?: string;
  title: string;
  text?: string[];
  cards?: InfoCard[];
  steps?: { title: string; text: string }[];
  bullets?: string[];
  callout?: { title: string; text: string; sample?: boolean };
};
export type FAQ = { question: string; answer: string };
type InfoPageConfig = {
  title: string;
  eyebrow: string;
  subtitle: string;
  lead: string;
  sections: InfoSection[];
  faqs?: FAQ[];
  form?: "contact" | "wholesale";
  related: InfoPageSlug[];
};

export const INFO_PAGE_SLUGS: readonly InfoPageSlug[] = [
  "about-us",
  "grade-one-goods",
  "shopping-guide",
  "product-standards",
  "returns",
  "shipping",
  "contact-us",
  "our-markets",
  "wholesale-bulk-sales",
];

export const INFO_PAGE_PATHS: Record<InfoPageSlug, string> = {
  "about-us": "/about/about-us",
  "grade-one-goods": "/about/grade-one-goods",
  "shopping-guide": "/about/shopping-guide",
  "product-standards": "/about/product-standards",
  returns: "/about/returns",
  shipping: "/about/shipping",
  "contact-us": "/about/contact-us",
  "our-markets": "/about/our-markets",
  "wholesale-bulk-sales": "/about/wholesale-bulk-sales",
};

export const INFO_PAGE_CONFIG: Record<InfoPageSlug, InfoPageConfig> = {
  "shopping-guide": {
    title: "Shopping Guide",
    eyebrow: "A simpler way to browse",
    subtitle: "A clear guide to exploring Grade One Goods and understanding what to expect from this preview.",
    lead: "Find your way around the collection, get to know the information shown on product pages, and explore the practical details that will matter when approved store policies are in place.",
    sections: [
      {
        eyebrow: "01 / Explore",
        title: "Start with what you need",
        steps: [
          { title: "Browse by category", text: "Use the collection pages to explore everyday product areas and compare items at your own pace." },
          { title: "Read the details", text: "Review each product’s description, images, specifications and any available care or compatibility information." },
          { title: "Check the terms", text: "Before a live purchase, review the market-specific shipping, return, payment and privacy information shown at checkout." },
        ],
      },
      {
        eyebrow: "02 / Useful to know",
        title: "A few browsing notes",
        cards: [
          { title: "Product information", text: "Product descriptions are intended to help you compare features. Confirm suitability and compatibility from the final approved product details.", icon: "book" },
          { title: "Market availability", text: "Availability, payment options and fulfilment arrangements may differ by market and will need to be confirmed before launch.", icon: "globe" },
          { title: "Policies before purchase", text: "Shipping charges, delivery estimates and return terms are not published as approved policies in this page set.", icon: "check" },
        ],
      },
      {
        title: "Where to go next",
        text: ["Use the links below to learn about the product selection approach, the current market vision, and the sample layout for shipping and returns information."],
      },
    ],
    faqs: [
      { question: "Can I place an order from this page?", answer: "Use the Shop pages to choose products and check out. Orders created during the frontend phase are saved on this device only; no payment is collected." },
      { question: "Where can I find delivery charges or timings?", answer: "Market-specific shipping charges and delivery estimates have not been approved. The Shipping page shows the kind of information that should be added once those details are confirmed." },
      { question: "How can I ask a question?", answer: "Use the Contact Us form to record a message on this device. It will appear in the local CMS; no email is sent during the frontend phase." },
    ],
    related: ["product-standards", "shipping", "returns", "contact-us"],
  },
  "product-standards": {
    title: "Product Standards",
    eyebrow: "Thoughtful selection",
    subtitle: "A practical framework for choosing useful goods with clear, considered product information.",
    lead: "Grade One Goods’ product approach is intended to balance everyday usefulness, value and dependable sourcing. The principles below describe a selection framework—not a product guarantee or certification.",
    sections: [
      {
        eyebrow: "Our approach",
        title: "What guides a selection",
        cards: [
          { title: "Everyday usefulness", text: "Products are considered for how clearly they serve practical needs across home, travel, technology and daily routines.", icon: "shop" },
          { title: "Supplier information", text: "Supplier reliability and the quality of available product information are part of the intended review process.", icon: "check" },
          { title: "Market readiness", text: "Relevant product and market requirements are intended to be considered before items are offered in a given market.", icon: "globe" },
        ],
      },
      {
        title: "Clear information matters",
        text: ["Product pages should present available features and specifications in plain language so shoppers can make an informed comparison.", "Specifications, compatibility details, materials, care instructions and included components vary by item. Check the final product listing for item-specific information; do not assume a feature that is not stated."],
        callout: { title: "No blanket promises", text: "These principles do not constitute a warranty, safety certification, performance guarantee or claim that every item meets every standard. Any approved product-specific information must be stated on the final listing." },
      },
      {
        title: "Keeping standards visible",
        bullets: ["Use accurate, item-specific descriptions and images.", "Identify relevant product documents or certifications only when verified for that item.", "Review compliance and market requirements before any product is offered in a market."],
      },
    ],
    faqs: [
      { question: "Does this page certify every product?", answer: "No. It outlines an intended selection approach and is not a certification or guarantee. Any verified product-specific documentation should appear with that product." },
      { question: "Where can I find specifications?", answer: "Specifications should be shown on the relevant product detail page and may differ from one product to another." },
    ],
    related: ["grade-one-goods", "shopping-guide", "our-markets"],
  },
  returns: {
    title: "Returns",
    eyebrow: "A considered resolution",
    subtitle: "The outline below is a sample policy layout—not an approved or live returns policy.",
    lead: "Return eligibility, deadlines, costs and resolution options depend on approved terms for each market. Those details must be confirmed before any live orders are accepted.",
    sections: [
      {
        id: "return-eligibility",
        eyebrow: "Sample policy layout",
        title: "What an approved policy should explain",
        cards: [
          { title: "Eligibility", text: "State which items may be returned, any item-specific exclusions, and the condition in which items must be received.", icon: "check" },
          { title: "Request process", text: "Explain how a customer can start a request, what order details are needed, and how return authorization is handled.", icon: "return" },
          { title: "Resolution", text: "Set out the available outcomes and how any approved refund, replacement or other resolution is completed.", icon: "box" },
        ],
        callout: { title: "Sample policy layout — approval required", text: "Replace this outline with approved, market-specific return eligibility, time limits, return costs and refund or exchange terms before accepting live orders.", sample: true },
      },
      {
        title: "A transparent process",
        steps: [
          { title: "Request", text: "Provide a clear official channel and instructions for submitting a return request." },
          { title: "Review", text: "Explain how the request and item condition are assessed against the approved policy." },
          { title: "Resolution", text: "Describe the confirmed next steps and any applicable timing only after terms are approved." },
        ],
      },
    ],
    faqs: [
      { question: "How many days do I have to return an item?", answer: "A return window has not been approved. The live policy must state the applicable period for each market before orders are accepted." },
      { question: "Who pays return shipping?", answer: "Return costs have not been determined. Approved market-specific terms should explain any applicable charges." },
      { question: "When will a refund be issued?", answer: "Refund eligibility and processing terms have not been approved and must be published in the final policy." },
    ],
    related: ["shipping", "contact-us", "shopping-guide"],
  },
  shipping: {
    title: "Shipping",
    eyebrow: "Delivery information, clearly stated",
    subtitle: "A sample framework for the shipping details that should be confirmed before launch.",
    lead: "Shipping availability, delivery estimates and charges depend on the destination and approved fulfilment arrangements. No rates, destinations, carriers or delivery windows are confirmed here.",
    sections: [
      {
        eyebrow: "Sample policy layout",
        title: "The details a shipping page should make clear",
        cards: [
          { title: "Where delivery is available", text: "List only destinations that have confirmed, operational fulfilment arrangements.", icon: "globe" },
          { title: "Charges and estimates", text: "Show approved shipping costs and realistic, market-specific delivery estimates before checkout.", icon: "truck" },
          { title: "Order updates", text: "Explain which order and dispatch notifications a customer can expect once a live service is in place.", icon: "box" },
        ],
        callout: { title: "Sample policy layout — approval required", text: "Add confirmed destinations, delivery charges, order cut-offs, dispatch details, delivery estimates, tracking arrangements and any customs information before accepting live orders.", sample: true },
      },
      {
        title: "Before a live order",
        text: ["A final checkout should make the total cost, destination eligibility and any delivery estimate visible before an order is placed.", "If fulfilment terms differ by product or destination, the approved policy should explain how those differences are presented."],
        bullets: ["Do not treat an estimate as a guaranteed arrival date.", "Clearly identify any charges that are not included in the displayed product price.", "Provide a route for delivery questions once an official support channel is established."],
      },
    ],
    faqs: [
      { question: "How much does shipping cost?", answer: "No shipping rates have been approved. Confirmed charges should be shown for the relevant destination before a live purchase." },
      { question: "How long will delivery take?", answer: "No delivery estimates are confirmed. Any approved estimate must be specific to the market and fulfilment arrangement." },
      { question: "Can every item be delivered to every market?", answer: "That has not been established. Only confirmed destinations and eligible products should be listed when service details are approved." },
    ],
    related: ["returns", "our-markets", "contact-us"],
  },
  "contact-us": {
    title: "Contact Us",
    eyebrow: "Questions & enquiries",
    subtitle: "A straightforward place to begin a conversation about products, orders or working together.",
    lead: "Official customer-support contact details have not been provided. During the frontend phase, the form records enquiries on this device and makes them available in the local CMS; no email is sent.",
    sections: [
      {
        title: "How we can help",
        cards: [
          { title: "Product questions", text: "Ask about product information, specifications or the intended range.", icon: "book" },
          { title: "Order support", text: "For a future live store, support details and order-help instructions should be published here.", icon: "box" },
          { title: "Business enquiries", text: "Explore the wholesale and bulk sales enquiry page for the planned request flow.", icon: "store" },
        ],
      },
    ],
    form: "contact",
    related: ["shopping-guide", "returns", "wholesale-bulk-sales"],
  },
  "grade-one-goods": {
    title: "Grade One Goods",
    eyebrow: "Practical goods. Everyday life.",
    subtitle: "An international retail vision centered on practical, affordable consumer goods.",
    lead: "Grade One Goods is being developed as a retail brand for useful, frequently purchased products—bringing considered everyday essentials together across home, technology, travel and more.",
    sections: [
      {
        eyebrow: "The idea",
        title: "Useful by design",
        text: ["We believe everyday products should be easy to understand and chosen with real routines in mind. The range is envisioned around practical value, clear product information and a considered shopping experience.", "The brand concept includes an independent online store and a broader multi-channel retail vision. Marketplaces and other sales channels remain plans rather than confirmed live services."],
        callout: { title: "A preview of a work in progress", text: "This site presents the Grade One Goods brand concept. It is not a live store and does not accept orders or payments." },
      },
      {
        title: "What the brand is built around",
        cards: [
          { title: "Practicality", text: "Products selected for how they can support ordinary day-to-day needs.", icon: "shop" },
          { title: "Clarity", text: "Straightforward product information that helps people understand what they are considering.", icon: "book" },
          { title: "Connection", text: "A retail vision shaped for local relevance and a thoughtful international outlook.", icon: "globe" },
        ],
      },
    ],
    related: ["about-us", "product-standards", "our-markets"],
  },
  "about-us": {
    title: "About Us",
    eyebrow: "An independent retail vision",
    subtitle: "A practical point of view on the everyday products people reach for most.",
    lead: "Grade One Goods is an emerging international retail concept focused on useful, affordable and frequently purchased consumer products.",
    sections: [
      {
        eyebrow: "Our point of view",
        title: "Make the everyday more considered",
        text: ["We are developing Grade One Goods around the belief that a useful range starts with thoughtful choices and clear information. From home essentials to travel accessories and technology, the intention is to make product discovery feel straightforward.", "Our vision brings together an independent online store and a wider multi-channel retail model. The business and fulfilment arrangements for each market remain subject to confirmation."],
      },
      {
        title: "The principles behind the work",
        cards: [
          { title: "Useful", text: "A focus on products that have a clear place in everyday routines.", icon: "shop" },
          { title: "Considered", text: "Selection guided by usefulness, product information and supplier considerations—not unsupported promises.", icon: "check" },
          { title: "Connected", text: "A domestic foundation with an international outlook, developed market by market.", icon: "globe" },
        ],
      },
    ],
    related: ["grade-one-goods", "our-markets", "product-standards"],
  },
  "our-markets": {
    title: "Our Markets",
    eyebrow: "Local relevance, broader horizons",
    subtitle: "A view of the markets in the current Grade One Goods business vision.",
    lead: "Nigeria is identified as a key domestic market in the business plan, alongside an international outlook that includes Europe, the United Kingdom and the United States.",
    sections: [
      {
        eyebrow: "Market vision",
        title: "Built around the needs of each market",
        cards: [
          { title: "Nigeria", text: "A key domestic market in the current business plan.", icon: "globe" },
          { title: "Europe & the United Kingdom", text: "Part of the international focus, subject to suitable arrangements in eligible markets.", icon: "globe" },
          { title: "United States", text: "Included in the international outlook, with expansion dependent on market readiness.", icon: "globe" },
        ],
      },
      {
        title: "Expansion with care",
        text: ["The intention is to develop market-specific business, payment, compliance, logistics and fulfilment arrangements before serving customers in a new location.", "This market vision does not confirm that sales, delivery, local payment processing or customer support are currently available in any market."],
        callout: { title: "Availability is not confirmed", text: "Market focus describes a business plan, not current service coverage. Confirmed sales destinations and terms should be published only when approved." },
      },
    ],
    faqs: [
      { question: "Can I order from my country?", answer: "This preview does not accept orders. The markets named here reflect a business vision and are not a statement of current delivery coverage." },
      { question: "Are local payment or fulfilment options available?", answer: "No specific live payment or fulfilment arrangements are confirmed on this page." },
    ],
    related: ["shipping", "grade-one-goods", "contact-us"],
  },
  "wholesale-bulk-sales": {
    title: "Wholesale & Bulk Sales",
    eyebrow: "For business enquiries",
    subtitle: "A place for businesses to outline a wholesale or larger-quantity enquiry.",
    lead: "Wholesale and bulk sales are part of the Grade One Goods business vision. Product availability, quantities, pricing, markets and fulfilment terms require confirmation and are not offered through this preview.",
    sections: [
      {
        title: "A useful enquiry starts with context",
        cards: [
          { title: "What you are looking for", text: "Share the product category or item you would like to discuss.", icon: "box" },
          { title: "How much you need", text: "An approximate quantity can help frame a future conversation; it does not confirm stock or pricing.", icon: "check" },
          { title: "Where you are based", text: "Include the destination market so that any future feasibility review has context.", icon: "globe" },
        ],
      },
    ],
    form: "wholesale",
    related: ["product-standards", "our-markets", "contact-us"],
  },
};
