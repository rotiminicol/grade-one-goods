import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { defaultProducts, type Product } from "@/data/products";
import { createLocalReference, hashLocalPassword } from "@/lib/localAuth";

export type Address = {
  id: string;
  label: string;
  line1: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  phone: string;
  addresses: Address[];
  createdAt: string;
  active: boolean;
};

export type OrderLine = {
  productId: string;
  name: string;
  image: string;
  option: string;
  quantity: number;
  unitPriceEUR: number;
};

export type OrderStatus = "Processing" | "Packed" | "Shipped" | "Delivered" | "Cancelled";
export type Order = {
  id: string;
  createdAt: string;
  customerId?: string;
  customerName: string;
  email: string;
  phone: string;
  address: Omit<Address, "id" | "label">;
  items: OrderLine[];
  subtotalEUR: number;
  discountEUR: number;
  shippingEUR: number;
  totalEUR: number;
  discountCode?: string;
  shippingMethod: "standard" | "express";
  paymentMethod: string;
  status: OrderStatus;
};

export type ReturnStatus = "Requested" | "Approved" | "Rejected" | "Received" | "Refunded";
export type ReturnRequest = {
  id: string;
  orderId: string;
  customerId?: string;
  email: string;
  productId: string;
  productName: string;
  quantity: number;
  reason: string;
  condition: string;
  resolution: string;
  details: string;
  status: ReturnStatus;
  createdAt: string;
};

export type CustomerMessage = {
  id: string;
  kind: "contact" | "wholesale";
  name: string;
  email: string;
  topic: string;
  message: string;
  business?: string;
  market?: string;
  product?: string;
  quantity?: string;
  createdAt: string;
  status: "New" | "Read" | "Archived";
};

export type Discount = {
  id: string;
  code: string;
  percentage: number;
  active: boolean;
};

type AuthResult = { ok: true } | { ok: false; error: string };
type NewOrder = Omit<Order, "id" | "createdAt" | "status">;

type StoreContextValue = {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  resetProducts: () => void;
  favourites: string[];
  toggleFavourite: (productId: string) => void;
  customers: Customer[];
  currentUser: Customer | null;
  signUp: (name: string, email: string, password: string) => Promise<AuthResult>;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signOut: () => void;
  updateProfile: (updates: Partial<Pick<Customer, "name" | "phone" | "addresses">>) => void;
  setCustomerActive: (customerId: string, active: boolean) => void;
  orders: Order[];
  createOrder: (order: NewOrder) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  returnRequests: ReturnRequest[];
  createReturnRequest: (request: Omit<ReturnRequest, "id" | "createdAt" | "status">) => ReturnRequest;
  updateReturnStatus: (requestId: string, status: ReturnStatus) => void;
  messages: CustomerMessage[];
  createMessage: (message: Omit<CustomerMessage, "id" | "createdAt" | "status">) => CustomerMessage;
  updateMessageStatus: (messageId: string, status: CustomerMessage["status"]) => void;
  discounts: Discount[];
  addDiscount: (discount: Omit<Discount, "id">) => void;
  deleteDiscount: (discountId: string) => void;
  toggleDiscount: (discountId: string) => void;
  textOverrides: Record<string, string>;
  imageOverrides: Record<string, string>;
  text: (key: string, fallback: string) => string;
  image: (key: string, fallback: string) => string;
  setContentText: (key: string, value: string) => void;
  setContentImage: (key: string, value: string) => void;
  resetContent: () => void;
  adminEmail: string | null;
  signInAdmin: (email: string, password: string) => AuthResult;
  signOutAdmin: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function readLocal<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) as T : fallback;
  } catch {
    return fallback;
  }
}

function useLocalState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => readLocal(key, fallback));
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The current session remains usable when browser storage is full or unavailable.
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useLocalState<Product[]>("gog-products-v1", defaultProducts);
  const [favourites, setFavourites] = useLocalState<string[]>("gog-favourites-v1", []);
  const [customers, setCustomers] = useLocalState<Customer[]>("gog-customers-v1", []);
  const [currentUserId, setCurrentUserId] = useLocalState<string | null>("gog-customer-session-v1", null);
  const [orders, setOrders] = useLocalState<Order[]>("gog-orders-v1", []);
  const [returnRequests, setReturnRequests] = useLocalState<ReturnRequest[]>("gog-returns-v1", []);
  const [messages, setMessages] = useLocalState<CustomerMessage[]>("gog-messages-v1", []);
  const [discounts, setDiscounts] = useLocalState<Discount[]>("gog-discounts-v1", [
    { id: "welcome", code: "WELCOME10", percentage: 10, active: true },
  ]);
  const [textOverrides, setTextOverrides] = useLocalState<Record<string, string>>("gog-text-content-v1", {});
  const [imageOverrides, setImageOverrides] = useLocalState<Record<string, string>>("gog-image-content-v1", {});
  const [adminEmail, setAdminEmail] = useLocalState<string | null>("gog-admin-session-v1", null);

  const currentUser = customers.find((customer) => customer.id === currentUserId && customer.active) ?? null;

  const signUp = async (name: string, email: string, password: string): Promise<AuthResult> => {
    const normalizedEmail = email.trim().toLowerCase();
    if (customers.some((customer) => customer.email === normalizedEmail)) {
      return { ok: false, error: "An account with this email already exists. Try signing in." };
    }
    const passwordHash = await hashLocalPassword(password);
    const customer: Customer = {
      id: createLocalReference("CU"),
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
      phone: "",
      addresses: [],
      createdAt: new Date().toISOString(),
      active: true,
    };
    setCustomers((current) => [...current, customer]);
    setCurrentUserId(customer.id);
    return { ok: true };
  };

  const signIn = async (email: string, password: string): Promise<AuthResult> => {
    const customer = customers.find((item) => item.email === email.trim().toLowerCase());
    if (!customer) return { ok: false, error: "No account was found with this email on this device." };
    if (!customer.active) return { ok: false, error: "This account is currently inactive." };
    const passwordHash = await hashLocalPassword(password);
    if (passwordHash !== customer.passwordHash) return { ok: false, error: "The email or password is incorrect." };
    setCurrentUserId(customer.id);
    return { ok: true };
  };

  const createOrder = (order: NewOrder) => {
    const completeOrder: Order = {
      ...order,
      id: createLocalReference("GOG"),
      createdAt: new Date().toISOString(),
      status: "Processing",
    };
    setOrders((current) => [completeOrder, ...current]);
    return completeOrder;
  };

  const createReturnRequest = (request: Omit<ReturnRequest, "id" | "createdAt" | "status">) => {
    const completeRequest: ReturnRequest = {
      ...request,
      id: createLocalReference("RET"),
      createdAt: new Date().toISOString(),
      status: "Requested",
    };
    setReturnRequests((current) => [completeRequest, ...current]);
    return completeRequest;
  };

  const createMessage = (message: Omit<CustomerMessage, "id" | "createdAt" | "status">) => {
    const completeMessage: CustomerMessage = {
      ...message,
      id: createLocalReference("MSG"),
      createdAt: new Date().toISOString(),
      status: "New",
    };
    setMessages((current) => [completeMessage, ...current]);
    return completeMessage;
  };

  const value: StoreContextValue = {
    products,
    addProduct: (product) => setProducts((current) => [...current, product]),
    updateProduct: (product) => setProducts((current) => current.map((item) => item.id === product.id ? product : item)),
    deleteProduct: (productId) => setProducts((current) => current.filter((item) => item.id !== productId)),
    resetProducts: () => setProducts(defaultProducts),
    favourites,
    toggleFavourite: (productId) => setFavourites((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]),
    customers,
    currentUser,
    signUp,
    signIn,
    signOut: () => setCurrentUserId(null),
    updateProfile: (updates) => {
      if (!currentUserId) return;
      setCustomers((current) => current.map((customer) => customer.id === currentUserId ? { ...customer, ...updates } : customer));
    },
    setCustomerActive: (customerId, active) => setCustomers((current) => current.map((customer) => customer.id === customerId ? { ...customer, active } : customer)),
    orders,
    createOrder,
    updateOrderStatus: (orderId, status) => setOrders((current) => current.map((order) => order.id === orderId ? { ...order, status } : order)),
    returnRequests,
    createReturnRequest,
    updateReturnStatus: (requestId, status) => setReturnRequests((current) => current.map((request) => request.id === requestId ? { ...request, status } : request)),
    messages,
    createMessage,
    updateMessageStatus: (messageId, status) => setMessages((current) => current.map((message) => message.id === messageId ? { ...message, status } : message)),
    discounts,
    addDiscount: (discount) => setDiscounts((current) => [...current, { ...discount, id: createLocalReference("DIS") }]),
    deleteDiscount: (discountId) => setDiscounts((current) => current.filter((discount) => discount.id !== discountId)),
    toggleDiscount: (discountId) => setDiscounts((current) => current.map((discount) => discount.id === discountId ? { ...discount, active: !discount.active } : discount)),
    textOverrides,
    imageOverrides,
    text: (key, fallback) => textOverrides[key] ?? fallback,
    image: (key, fallback) => imageOverrides[key] ?? fallback,
    setContentText: (key, value) => setTextOverrides((current) => ({ ...current, [key]: value })),
    setContentImage: (key, value) => setImageOverrides((current) => ({ ...current, [key]: value })),
    resetContent: () => {
      setTextOverrides({});
      setImageOverrides({});
    },
    adminEmail,
    signInAdmin: (email, password) => {
      if (!email.includes("@")) return { ok: false, error: "Enter a valid admin email." };
      if (password.length < 6) return { ok: false, error: "Use at least 6 characters for this local sign-in." };
      setAdminEmail(email.trim().toLowerCase());
      return { ok: true };
    },
    signOutAdmin: () => setAdminEmail(null),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};
