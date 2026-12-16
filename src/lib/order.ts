export type PricedLine = {
  unitPriceEUR: number;
  quantity: number;
};

export type OrderTotals = {
  subtotalEUR: number;
  discountEUR: number;
  shippingEUR: number;
  totalEUR: number;
};

const roundMoney = (amount: number) => Math.round((amount + Number.EPSILON) * 100) / 100;

export function calculateOrderTotals(
  lines: PricedLine[],
  discountPercent = 0,
  shippingMethod: "standard" | "express" = "standard",
): OrderTotals {
  const subtotalEUR = roundMoney(lines.reduce((sum, line) => sum + line.unitPriceEUR * line.quantity, 0));
  const safeDiscount = Math.min(100, Math.max(0, discountPercent));
  const discountEUR = roundMoney(subtotalEUR * safeDiscount / 100);
  const discountedSubtotal = subtotalEUR - discountEUR;
  const shippingEUR = lines.length === 0
    ? 0
    : shippingMethod === "express"
      ? 12.95
      : discountedSubtotal >= 75
        ? 0
        : 4.95;
  const totalEUR = roundMoney(discountedSubtotal + shippingEUR);
  return { subtotalEUR, discountEUR, shippingEUR, totalEUR };
}
