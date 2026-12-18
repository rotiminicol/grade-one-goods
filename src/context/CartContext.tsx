import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useStore } from "@/context/StoreContext";

export type CartLine = {
  productId: string;
  quantity: number;
  option: string;
};

type CartContextValue = {
  items: CartLine[];
  checkoutItems: CartLine[];
  itemCount: number;
  isBuyNow: boolean;
  addItem: (productId: string, option: string, quantity?: number) => void;
  updateQuantity: (productId: string, option: string, quantity: number) => void;
  updateCheckoutQuantity: (productId: string, option: string, quantity: number) => void;
  removeItem: (productId: string, option: string) => void;
  clearCart: () => void;
  startBuyNow: (productId: string, option: string, quantity: number) => void;
  beginCartCheckout: () => void;
  completeCheckout: () => void;
};

const CART_STORAGE_KEY = "grade-one-goods-cart-v2";
const LEGACY_CART_STORAGE_KEY = "grade-one-goods-demo-cart-v1";
const CartContext = createContext<CartContextValue | null>(null);

const readSavedCart = (): CartLine[] => {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_CART_STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line): line is CartLine => {
      if (typeof line !== "object" || line === null) return false;
      const candidate = line as Partial<CartLine>;
      return typeof candidate.productId === "string" && typeof candidate.option === "string" &&
        Number.isInteger(candidate.quantity) && (candidate.quantity ?? 0) > 0;
    });
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { products } = useStore();
  const [items, setItems] = useState<CartLine[]>(readSavedCart);
  const [buyNowLine, setBuyNowLine] = useState<CartLine | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // The shopping bag remains available for this session if storage is unavailable.
    }
  }, [items]);

  const addItem = useCallback((productId: string, option: string, quantity = 1) => {
    if (!products.some((product) => product.id === productId) || quantity < 1) return;
    setItems((current) => {
      const existing = current.find((line) => line.productId === productId && line.option === option);
      if (existing) {
        return current.map((line) => line === existing ? { ...line, quantity: line.quantity + quantity } : line);
      }
      return [...current, { productId, option, quantity }];
    });
  }, [products]);

  const updateQuantity = useCallback((productId: string, option: string, quantity: number) => {
    setItems((current) => quantity <= 0
      ? current.filter((line) => line.productId !== productId || line.option !== option)
      : current.map((line) => line.productId === productId && line.option === option ? { ...line, quantity } : line));
  }, []);

  const updateCheckoutQuantity = useCallback((productId: string, option: string, quantity: number) => {
    if (buyNowLine && buyNowLine.productId === productId && buyNowLine.option === option) {
      setBuyNowLine(quantity <= 0 ? null : { ...buyNowLine, quantity });
      return;
    }
    updateQuantity(productId, option, quantity);
  }, [buyNowLine, updateQuantity]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    checkoutItems: buyNowLine ? [buyNowLine] : items,
    itemCount: items.reduce((total, line) => total + line.quantity, 0),
    isBuyNow: buyNowLine !== null,
    addItem,
    updateQuantity,
    updateCheckoutQuantity,
    removeItem: (productId, option) => updateQuantity(productId, option, 0),
    clearCart: () => setItems([]),
    startBuyNow: (productId, option, quantity) => setBuyNowLine({ productId, option, quantity }),
    beginCartCheckout: () => setBuyNowLine(null),
    completeCheckout: () => {
      if (buyNowLine) setBuyNowLine(null);
      else setItems([]);
    },
  }), [items, buyNowLine, addItem, updateQuantity, updateCheckoutQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
};
