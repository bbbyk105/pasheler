import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const cart = vi.hoisted(() => ({
  value: { language: "ja", currency: "JPY", price: 1000 },
}));

vi.mock("../../components/Header", () => ({ default: () => null }));
vi.mock("../../components/Footer", () => ({ default: () => null }));
vi.mock("next/image", () => ({ default: () => null }));
vi.mock("../../components/CartContext", () => ({
  useCart: () => ({
    ...cart.value,
    items: [
      {
        id: 1,
        variantId: "1",
        name: "商品",
        price: cart.value.price,
        image: "/x.webp",
        quantity: 1,
        stock: 10,
      },
    ],
    getTotalPrice: () => cart.value.price,
  }),
}));

const { default: CartContent } = await import("./CartContent");
const text = () =>
  renderToStaticMarkup(createElement(CartContent)).replace(/<[^>]*>/g, " ");

beforeEach(() => {
  cart.value = { language: "ja", currency: "JPY", price: 1000 };
});

describe("カートの送料の表示", () => {
  it("配送先が決まる前は無料と言い切らず、lib/shipping.ts の条件を出す", () => {
    const html = text();
    expect(html).not.toMatch(/送料\s+無料/);
    expect(html).toContain("決済画面で計算");
    expect(html).toContain("日本国内 ¥350（小計¥10,000以上で無料）");
    expect(html).toContain("海外 ¥1,450〜¥3,900（小計¥30,000以上で無料）");
  });

  it("合計は、送料が入っていないと分かる", () => {
    expect(text()).toContain("合計（税込、送料別）");
  });

  it("価格は税込なので、合計に税を上乗せしない", () => {
    const html = text();
    expect(html).toMatch(/合計（税込、送料別）\s+¥1,000\s/);
    expect(html).not.toContain("税金");
  });

  it("英語と AUD でも同じ", () => {
    cart.value = { language: "en", currency: "AUD", price: 10 };
    const html = text();
    expect(html).not.toMatch(/Shipping\s+Free/);
    expect(html).toContain("Calculated at checkout");
    expect(html).toContain("Within Japan A$3.50 (free for subtotals of A$100.00 or more)");
    expect(html).toContain("Overseas A$14.50–A$39.00 (free for subtotals of A$300.00 or more)");
    expect(html).toContain("Total (tax included, excluding shipping)");
  });

  it("国内だけ無料になる金額なら、国内は無料と出し、有料の説明を残さない", () => {
    cart.value.price = 10000;
    const html = text();
    expect(html).toContain("日本国内 無料");
    expect(html).not.toContain("¥350");
    expect(html).toContain("海外 ¥1,450〜¥3,900");
    cart.value.language = "en";
    expect(text()).toContain("Within Japan Free");
  });

  it("どの配送先でも送料がかからない金額なら、無料と出す", () => {
    cart.value.price = 30000;
    const html = text();
    expect(html).toMatch(/送料\s+無料/);
    expect(html).not.toContain("送料別");
  });
});
