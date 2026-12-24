import { products } from "./products";
import type { CartItem, Currency } from "./types";

/**
 * localStorage に保存したカートを、今の商品データに合わせて戻す。
 * 価格と在庫は商品データのものを使い、数量は在庫に収める（超えたままだと決済で断られ続ける）。
 * 売っていない商品・在庫の無い商品・数量がおかしい行は外す。
 */
export function restoreCart(saved: unknown[], currency: Currency): CartItem[] {
  return saved.flatMap((row) => {
    const item = row as CartItem | null;
    const variant = products
      .find((p) => p.id === item?.id)
      ?.variants.find((v) => v.id === item?.variantId);
    if (!item || !variant || !Number.isInteger(item.quantity)) {
      console.warn("Removing from cart:", row);
      return [];
    }

    const quantity = Math.min(item.quantity, variant.stock);
    if (quantity < 1) return [];
    return [
      {
        ...item,
        quantity,
        stock: variant.stock,
        prices: variant.prices,
        price: variant.prices[currency],
      },
    ];
  });
}
