import { findProduct, productPrimaryImage } from "./products";
import { COUNTRIES } from "./shipping";
import type { Currency } from "./types";

export type CheckoutLine = {
  name: string;
  image: string;
  price: number;
  quantity: number;
};

export type CheckoutOrder = {
  lines: CheckoutLine[];
  currency: Currency;
  deliveryMethod: "delivery" | "pickup";
  selectedCountry: string;
  language: "ja" | "en";
};

type ParseResult =
  | { ok: true; order: CheckoutOrder }
  | { ok: false; error: string };

const invalid = (error: string): ParseResult => ({ ok: false, error });

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

/**
 * 決済の画面から届いた注文を確かめる。
 * ブラウザから受け取るのは、商品の id・数量・通貨・配送方法・国・言語だけ。
 * 単価・商品名・写真は商品データ（lib/products.ts）から取り、届いた金額は使わない
 */
export function parseCheckoutOrder(body: unknown): ParseResult {
  if (!isRecord(body)) return invalid("Invalid request");
  const { items, currency, deliveryMethod, selectedCountry } = body;

  if (!Array.isArray(items) || items.length === 0) {
    return invalid("No items in cart");
  }
  if (!currency) return invalid("Missing required fields");
  if (currency !== "JPY" && currency !== "AUD") {
    return invalid("Invalid currency");
  }
  if (deliveryMethod !== "delivery" && deliveryMethod !== "pickup") {
    return invalid("Invalid delivery method");
  }
  const country = COUNTRIES.find((c) => c.code === selectedCountry);
  if (!country) return invalid("Invalid country");

  const language = body.language === "ja" ? "ja" : "en";
  const lines: CheckoutLine[] = [];
  const ordered = new Map<string, number>();

  for (const item of items) {
    if (!isRecord(item)) return invalid("Invalid item");
    const product =
      typeof item.id === "number" ? findProduct(item.id) : undefined;
    // variantId を送らない古い画面からの注文は、バリアントが 1 つの商品だけ受ける
    const variant =
      item.variantId === undefined
        ? product?.variants.length === 1
          ? product.variants[0]
          : undefined
        : product?.variants.find((v) => v.id === item.variantId);
    if (!product || !variant) return invalid("Invalid item");

    const { quantity } = item;
    if (
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return invalid("Invalid quantity");
    }
    const total = (ordered.get(variant.id) ?? 0) + quantity;
    if (total > variant.stock) return invalid("Invalid quantity");
    ordered.set(variant.id, total);

    // カートの商品名は入れたときの言語のまま残るので、この商品の名前のどれかなら、それを使う
    const name =
      Object.values(product.name).find((n) => n === item.name) ??
      product.name[language];

    lines.push({
      name,
      image: productPrimaryImage(product),
      price: variant.prices[currency],
      quantity,
    });
  }

  return {
    ok: true,
    order: {
      lines,
      currency,
      deliveryMethod,
      selectedCountry: country.code,
      language,
    },
  };
}
