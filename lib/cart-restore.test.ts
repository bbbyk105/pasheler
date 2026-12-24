import { describe, expect, it } from "vitest";
import { restoreCart } from "./cart-restore";
import { products } from "./products";

const product = products[0];
const variant = product.variants[0];
const saved = (over: object = {}) => ({
  id: product.id,
  variantId: variant.id,
  name: "保存した名前",
  price: 1,
  image: "/a.webp",
  quantity: 1,
  stock: variant.stock,
  ...over,
});

describe("restoreCart", () => {
  it("価格と在庫は、保存した値ではなく商品データのものにする", () => {
    expect(restoreCart([saved({ stock: 9999 })], "AUD")).toEqual([
      { ...saved(), prices: variant.prices, price: variant.prices.AUD },
    ]);
  });

  it("在庫が減っていたら、数量を今の在庫に収める（超えたままだと決済で断られ続ける）", () => {
    const [item] = restoreCart([saved({ quantity: variant.stock + 5, stock: variant.stock + 5 })], "JPY");
    expect(item.quantity).toBe(variant.stock);
  });

  it("売っていない商品と、数量がおかしい行は外す", () => {
    expect(restoreCart([saved({ id: -1 }), saved({ variantId: "none" }), saved({ quantity: 0 }), saved({ quantity: "x" }), null], "JPY")).toEqual([]);
  });
});
