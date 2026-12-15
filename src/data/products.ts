import earbudsImage from "@/assets/demo-wireless-earbuds.webp";
import powerBankImage from "@/assets/demo-power-bank.webp";
import kettleImage from "@/assets/demo-electric-kettle.webp";
import travelOrganizerImage from "@/assets/demo-travel-organizers.webp";
import deskLampImage from "@/assets/demo-desk-lamp.webp";
import techImage from "@/assets/gog-category-tech.webp";
import homeImage from "@/assets/gog-category-home.webp";
import powerImage from "@/assets/gog-category-power.webp";
import travelImage from "@/assets/gog-category-travel.webp";

export type DemoProduct = {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  priceEUR: number;
  image: string;
  options: string[];
  tags: Array<"new" | "featured">;
};

// The catalog, item concepts, options, and EUR amounts are fictional illustrative content.
// They are not confirmed products, specifications, prices, stock, or availability.
export const demoProducts: DemoProduct[] = [
  {
    id: "wireless-earbuds-concept",
    name: "Wireless Earbuds — Demo Concept",
    category: "Electronics & gadgets",
    categorySlug: "electronics-and-gadgets",
    description: "An illustrative catalog concept for the storefront demo. No confirmed specifications, compatibility, or availability are represented.",
    priceEUR: 34,
    image: earbudsImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: ["featured"],
  },
  {
    id: "phone-accessory-concept",
    name: "Phone Accessory — Demo Concept",
    category: "Mobile phone accessories",
    categorySlug: "mobile-phone-accessories",
    description: "A fictional placeholder listing used only to demonstrate the product page and shopping interactions.",
    priceEUR: 16,
    image: techImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: ["new"],
  },
  {
    id: "desk-accessory-concept",
    name: "Desk Accessory — Demo Concept",
    category: "Computer accessories",
    categorySlug: "computer-accessories",
    description: "Example catalog content only; product details and availability have not been confirmed.",
    priceEUR: 21,
    image: techImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: [],
  },
  {
    id: "electric-kettle-concept",
    name: "Electric Kettle — Demo Concept",
    category: "Home & kitchen gadgets",
    categorySlug: "home-and-kitchen-gadgets",
    description: "A fictional home-category concept for demonstrating the storefront. No specifications or performance claims are made.",
    priceEUR: 42,
    image: kettleImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: ["featured"],
  },
  {
    id: "portable-power-bank-concept",
    name: "Portable Power Bank — Demo Concept",
    category: "Lighting & portable power",
    categorySlug: "lighting-and-portable-power",
    description: "Illustrative concept content only. Capacity, compatibility, performance, and availability are not represented.",
    priceEUR: 29,
    image: powerBankImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: ["new"],
  },
  {
    id: "personal-care-accessory-concept",
    name: "Personal Care Accessory — Demo Concept",
    category: "Personal-care accessories",
    categorySlug: "personal-care-accessories",
    description: "A placeholder concept for this category, not a confirmed product listing.",
    priceEUR: 18,
    image: homeImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: [],
  },
  {
    id: "travel-organizers-concept",
    name: "Travel Organizers — Demo Concept",
    category: "Travel accessories",
    categorySlug: "travel-accessories",
    description: "A fictional travel-category concept included to make the frontend shopping demo interactive.",
    priceEUR: 24,
    image: travelOrganizerImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: ["featured"],
  },
  {
    id: "desk-lamp-concept",
    name: "Desk Lamp — Demo Concept",
    category: "Student & office essentials",
    categorySlug: "student-and-office-essentials",
    description: "An illustrative desk-category concept. This demo does not provide specifications or imply availability.",
    priceEUR: 32,
    image: deskLampImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: ["new"],
  },
  {
    id: "smart-home-accessory-concept",
    name: "Smart Home Accessory — Demo Concept",
    category: "Smart-home accessories",
    categorySlug: "smart-home-accessories",
    description: "A sample idea only. No compatibility, functionality, or other product specifications are implied.",
    priceEUR: 27,
    image: powerImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: [],
  },
  {
    id: "household-convenience-concept",
    name: "Household Accessory — Demo Concept",
    category: "Household convenience",
    categorySlug: "household-convenience-products",
    description: "An illustrative household-category concept shown for frontend demonstration only.",
    priceEUR: 20,
    image: homeImage,
    options: ["Illustrative option A", "Illustrative option B"],
    tags: [],
  },
];

export const getDemoProduct = (productId: string | undefined) =>
  demoProducts.find((product) => product.id === productId);

export const formatIllustrativeEUR = (amount: number) =>
  `${new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(amount)} illustrative`;
