import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const cart = vi.hoisted(() => ({
  value: { language: "ja", currency: "JPY", price: 1000 },
}));
vi.mock("../../components/PickupConfirmModal", () => ({ default: () => null }));
vi.mock("../../components/CartContext", () => ({
  useCart: () => ({
    ...cart.value,
    items: [{ id: 1, variantId: "1", name: "商品", price: cart.value.price, quantity: 1 }],
  }),
}));
const { default: CheckoutForm } = await import("./CheckoutForm");

const render = (language: string, currency: string, price: number, selectedCountry: string) => {
  cart.value = { language, currency, price };
  return renderToStaticMarkup(
    createElement(CheckoutForm, {
      deliveryMethod: "delivery",
      selectedCountry,
      onDeliveryMethodChange: () => {},
      onCountryChange: () => {},
    })
  );
};

describe("決済画面の送料無料の条件は、計算と同じしきい値・通貨で出す", () => {
  it.each([
    ["ja", "JPY", "JP", "小計¥10,000以上で送料無料"],
    ["ja", "JPY", "US", "小計¥30,000以上で送料無料"],
    ["ja", "AUD", "JP", "小計A$100.00以上で送料無料"],
    ["en", "JPY", "US", "Free shipping for subtotals of ¥30,000 or more"],
    ["en", "AUD", "JP", "Free shipping for subtotals of A$100.00 or more"],
  ])("%s %s %s", (language, currency, country, expected) => {
    expect(render(language, currency, 10, country)).toContain(expected);
  });

  it("無料になっていれば、条件は出さない", () => {
    expect(render("ja", "JPY", 10000, "JP")).not.toContain("以上で送料無料");
  });
});
