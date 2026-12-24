import { calculateShippingFee } from "./shipping";
import type { Currency } from "./types";

const TAX_RATE = 0.1;

export type OrderTotals = {
  subtotal: number;
  shippingFee: number;
  tax: number;
  total: number;
};

/** 注文の小計・送料・税・合計。決済の画面の表示と、Stripe に渡す金額（/api/create-checkout-session）で同じ計算を使う */
export function calculateOrderTotals({
  items,
  currency,
  countryCode,
  deliveryMethod,
}: {
  items: { price: number; quantity: number }[];
  currency: Currency;
  countryCode: string;
  deliveryMethod: "delivery" | "pickup";
}): OrderTotals {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shippingFee = calculateShippingFee({
    countryCode,
    subtotal,
    currency,
    deliveryMethod,
  });
  const tax = subtotal * TAX_RATE;
  return { subtotal, shippingFee, tax, total: subtotal + shippingFee + tax };
}
