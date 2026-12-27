import { describe, expect, it } from "vitest";
import { calculateOrderTotals } from "./order-totals";

const base = { currency: "JPY", countryCode: "JP", deliveryMethod: "delivery" } as const;

describe("calculateOrderTotals", () => {
  it("価格は税込なので、合計は小計と送料だけ（税を足さない）", () => {
    expect(
      calculateOrderTotals({
        ...base,
        items: [
          { price: 1430, quantity: 2 },
          { price: 2200, quantity: 1 },
        ],
      }),
    ).toEqual({ subtotal: 5060, shippingFee: 350, total: 5410 });
  });

  it("国内は小計 10,000 円から送料無料", () => {
    const fee = (price: number) =>
      calculateOrderTotals({ ...base, items: [{ price, quantity: 1 }] }).shippingFee;
    expect(fee(9999)).toBe(350);
    expect(fee(10000)).toBe(0);
  });

  it("対面受け取りは送料 0", () => {
    const totals = calculateOrderTotals({
      ...base,
      countryCode: "US",
      deliveryMethod: "pickup",
      items: [{ price: 2200, quantity: 1 }],
    });
    expect(totals.shippingFee).toBe(0);
    expect(totals.total).toBe(2200);
  });

  it("AUD は送料を為替レートで換算する", () => {
    expect(
      calculateOrderTotals({
        ...base,
        currency: "AUD",
        countryCode: "AU",
        items: [{ price: 26, quantity: 1 }],
      }).shippingFee,
    ).toBe(31.5);
  });
});
