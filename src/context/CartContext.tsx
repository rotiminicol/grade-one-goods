import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getDemoProduct } from "@/data/products";

export type CartLine = {
  productId: string;
  quantity: number;
  option: string;
};

type CartContextValue = {
  items: CartLine[];
  itemCount: number;
  addItem: (productId: string, option: string, quantity?: number) => void;
  updateQuantity: (productId: string, option: string, quantity: number) => void;
  removeItem: (productId: string, option: string) => void;
  clearCart: () => void;
};

const CART_STORAGE_KEY = "grade-one-goods-demo-cart-v1";
const CartContext = createContext<CartContextValue | null>(null);

const readSavedCart = (): CartLine[] => {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line): line is CartLine => {
      if (typeof line !== "object" || line === null) return false;
      const candidate = line as Partial<CartLine>;
      return typeof candidate.productId === "string" &&
        getDemoProduct(candidate.productId) !== undefined &&
        typeof candidate.option === "string" &&
        Number.isInteger(candidate.quantity) &&
        (candidate.quantity ?? 0) > 0;
    });
  } catch {
    return [];
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartLine[]>(readSavedCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // The interactive cart remains available for this session if storage is unavailable.
    }
  }, [items]);

  const addItem = useCallback((productId: string, option: string, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((line) => line.productId === productId && line.option === option);
      if (existing) {
        return current.map((line) => line === existing ? { ...line, quantity: line.quantity + quantity } : line);
      }
      return [...current, { productId, option, quantity }];
    });
  }, []);

  const updateQuantity = useCallback((productId: string, option: string, quantity: number) => {
    setItems((current) => quantity <= 0
      ? current.filter((line) => line.productId !== productId || line.option !== option)
      : current.map((line) => line.productId === productId && line.option === option ? { ...line, quantity } : line));
  }, []);

  const removeItem = useCallback((productId: string, option: string) => {
    setItems((current) => current.filter((line) => line.productId !== productId || line.option !== option));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const itemCount = items.reduce((total, line) => total + line.quantity, 0);
  const value = useMemo(() => ({ items, itemCount, addItem, updateQuantity, removeItem, clearCart }), [items, itemCount, addItem, updateQuantity, removeItem, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider. Wrap the app root with <CartProvider>.");
  return context;
};
