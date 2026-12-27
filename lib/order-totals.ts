import { calculateShippingFee } from "./shipping";
import type { Currency } from "./types";

export type OrderTotals = {
  subtotal: number;
  shippingFee: number;
  total: number;
};

/** 注文の小計・送料・合計。商品の価格と送料は税込なので、税は足さない。決済の画面の表示と、Stripe に渡す金額（/api/create-checkout-session）で同じ計算を使う */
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
  return { subtotal, shippingFee, total: subtotal + shippingFee };
}
