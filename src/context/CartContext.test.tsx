import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it } from "vitest";
import { CartProvider, useCart } from "./CartContext";
import { StoreProvider } from "./StoreContext";

const wrapper = ({ children }: { children: ReactNode }) => (
  <StoreProvider><CartProvider>{children}</CartProvider></StoreProvider>
);

describe("shopping bag", () => {
  beforeEach(() => window.localStorage.clear());

  it("combines matching products and keeps different options separate", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem("wireless-earbuds-concept", "White", 2);
      result.current.addItem("wireless-earbuds-concept", "White", 1);
      result.current.addItem("wireless-earbuds-concept", "Black", 1);
    });

    expect(result.current.items).toEqual([
      { productId: "wireless-earbuds-concept", option: "White", quantity: 3 },
      { productId: "wireless-earbuds-concept", option: "Black", quantity: 1 },
    ]);
    expect(result.current.itemCount).toBe(4);
  });

  it("checks out one Buy Now item without emptying the saved bag", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem("wireless-earbuds-concept", "White", 2);
      result.current.startBuyNow("electric-kettle-concept", "Cream", 1);
    });
    expect(result.current.checkoutItems).toEqual([{ productId: "electric-kettle-concept", option: "Cream", quantity: 1 }]);

    act(() => result.current.completeCheckout());
    expect(result.current.items).toEqual([{ productId: "wireless-earbuds-concept", option: "White", quantity: 2 }]);
    expect(result.current.checkoutItems).toEqual(result.current.items);
  });

  it("clears the bag after a normal bag checkout", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addItem("wireless-earbuds-concept", "White", 2);
      result.current.beginCartCheckout();
      result.current.completeCheckout();
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.itemCount).toBe(0);
  });
});
