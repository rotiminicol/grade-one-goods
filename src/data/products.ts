import earbudsImage from "@/assets/demo-wireless-earbuds.webp";
import powerBankImage from "@/assets/demo-power-bank.webp";
import kettleImage from "@/assets/demo-electric-kettle.webp";
import travelOrganizerImage from "@/assets/demo-travel-organizers.webp";
import deskLampImage from "@/assets/demo-desk-lamp.webp";
import techImage from "@/assets/gog-category-tech.webp";
import homeImage from "@/assets/gog-category-home.webp";
import powerImage from "@/assets/gog-category-power.webp";
import travelImage from "@/assets/gog-category-travel.webp";

export type Product = {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  priceEUR: number;
  image: string;
  options: string[];
  tags: Array<"new" | "featured">;
  stock: number;
  discountPercent: number;
};

export const defaultProducts: Product[] = [
  {
    id: "wireless-earbuds-concept",
    name: "Wireless Earbuds",
    category: "Electronics & gadgets",
    categorySlug: "electronics-and-gadgets",
    description: "Compact everyday audio with a portable charging case and a clean, minimal finish.",
    priceEUR: 34,
    image: earbudsImage,
    options: ["White", "Black"],
    tags: ["featured"],
    stock: 24,
    discountPercent: 0,
  },
  {
    id: "phone-accessory-concept",
    name: "Phone Accessory Set",
    category: "Mobile phone accessories",
    categorySlug: "mobile-phone-accessories",
    description: "A practical selection of everyday mobile essentials presented in a simple, coordinated set.",
    priceEUR: 16,
    image: techImage,
    options: ["Black", "White"],
    tags: ["new"],
    stock: 38,
    discountPercent: 0,
  },
  {
    id: "desk-accessory-concept",
    name: "Desk Accessory Set",
    category: "Computer accessories",
    categorySlug: "computer-accessories",
    description: "Useful desktop pieces for a tidy, comfortable and productive everyday workspace.",
    priceEUR: 21,
    image: techImage,
    options: ["Standard set", "Extended set"],
    tags: [],
    stock: 17,
    discountPercent: 0,
  },
  {
    id: "electric-kettle-concept",
    name: "Electric Kettle",
    category: "Home & kitchen gadgets",
    categorySlug: "home-and-kitchen-gadgets",
    description: "A clean-lined kitchen essential with a comfortable handle and an easy-pour spout.",
    priceEUR: 42,
    image: kettleImage,
    options: ["Cream", "Black"],
    tags: ["featured"],
    stock: 12,
    discountPercent: 0,
  },
  {
    id: "portable-power-bank-concept",
    name: "Portable Power Bank",
    category: "Lighting & portable power",
    categorySlug: "lighting-and-portable-power",
    description: "A compact power accessory designed for convenient charging while you are on the move.",
    priceEUR: 29,
    image: powerBankImage,
    options: ["Black", "Sand"],
    tags: ["new"],
    stock: 31,
    discountPercent: 10,
  },
  {
    id: "personal-care-accessory-concept",
    name: "Personal Care Accessory",
    category: "Personal-care accessories",
    categorySlug: "personal-care-accessories",
    description: "A simple everyday care accessory selected for convenience at home or while travelling.",
    priceEUR: 18,
    image: homeImage,
    options: ["Neutral", "Black"],
    tags: [],
    stock: 22,
    discountPercent: 0,
  },
  {
    id: "travel-organizers-concept",
    name: "Travel Organizers",
    category: "Travel accessories",
    categorySlug: "travel-accessories",
    description: "A coordinated set of lightweight organizers for keeping everyday travel essentials in order.",
    priceEUR: 24,
    image: travelOrganizerImage,
    options: ["Four-piece set", "Six-piece set"],
    tags: ["featured"],
    stock: 19,
    discountPercent: 0,
  },
  {
    id: "desk-lamp-concept",
    name: "Desk Lamp",
    category: "Student & office essentials",
    categorySlug: "student-and-office-essentials",
    description: "A compact light for desks, reading corners and focused everyday work.",
    priceEUR: 32,
    image: deskLampImage,
    options: ["Warm white", "Matte black"],
    tags: ["new"],
    stock: 15,
    discountPercent: 0,
  },
  {
    id: "smart-home-accessory-concept",
    name: "Smart Home Accessory",
    category: "Smart-home accessories",
    categorySlug: "smart-home-accessories",
    description: "A discreet home technology accessory with a simple form that fits easily into your space.",
    priceEUR: 27,
    image: powerImage,
    options: ["White", "Black"],
    tags: [],
    stock: 20,
    discountPercent: 0,
  },
  {
    id: "household-convenience-concept",
    name: "Household Accessory",
    category: "Household convenience",
    categorySlug: "household-convenience-products",
    description: "A useful household essential designed to make everyday routines feel a little simpler.",
    priceEUR: 20,
    image: homeImage,
    options: ["Natural", "White"],
    tags: [],
    stock: 27,
    discountPercent: 0,
  },
];

export const getProductById = (products: Product[], productId: string | undefined) =>
  products.find((product) => product.id === productId);

export const getDiscountedPrice = (product: Product) =>
  Math.round(product.priceEUR * (1 - product.discountPercent / 100) * 100) / 100;
