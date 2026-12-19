import { describe, expect, it } from "vitest";
import { calculateOrderTotals } from "./order";

describe("calculateOrderTotals", () => {
  it("calculates multiple products and quantities in the subtotal", () => {
    const totals = calculateOrderTotals([
      { unitPriceEUR: 34, quantity: 2 },
      { unitPriceEUR: 42, quantity: 1 },
    ]);

    expect(totals).toEqual({ subtotalEUR: 110, discountEUR: 0, shippingEUR: 0, totalEUR: 110 });
  });

  it("applies a percentage discount to the subtotal", () => {
    const totals = calculateOrderTotals([{ unitPriceEUR: 34, quantity: 2 }], 10);

    expect(totals.subtotalEUR).toBe(68);
    expect(totals.discountEUR).toBe(6.8);
    expect(totals.totalEUR).toBe(66.15);
  });

  it("uses the discounted subtotal for free standard delivery", () => {
    const totals = calculateOrderTotals([{ unitPriceEUR: 80, quantity: 1 }], 10);

    expect(totals.discountEUR).toBe(8);
    expect(totals.shippingEUR).toBe(4.95);
    expect(totals.totalEUR).toBe(76.95);
  });

  it("keeps express delivery chargeable and returns zero for an empty bag", () => {
    expect(calculateOrderTotals([{ unitPriceEUR: 100, quantity: 1 }], 0, "express").totalEUR).toBe(112.95);
    expect(calculateOrderTotals([])).toEqual({ subtotalEUR: 0, discountEUR: 0, shippingEUR: 0, totalEUR: 0 });
  });
});
