import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

const cart = vi.hoisted(() => ({ language: "ja" }));

vi.mock("../../../components/Header", () => ({ default: () => null }));
vi.mock("../../../components/Footer", () => ({ default: () => null }));
vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("session_id=cs_test_abcdefghijkl"),
}));
vi.mock("../../../components/CartContext", () => ({
  useCart: () => ({ language: cart.language, clearCart: () => {} }),
}));

const { default: CheckoutSuccessPage } = await import("./page");

// このサイトは、注文の確認メールも追跡番号も送っていない
describe("注文完了の画面は、送っていないものを送ると書かない", () => {
  it.each(["ja", "en"])("%s", (language) => {
    cart.language = language;
    const html = renderToStaticMarkup(createElement(CheckoutSuccessPage));
    expect(html).toContain("ABCDEFGHIJKL");
    expect(html).not.toMatch(/確認メール|追跡番号|confirmation|email|tracking/i);
  });
});

it("支払いを確かめるまでは、注文が済んだと書かない", () => {
  cart.language = "ja";
  const html = renderToStaticMarkup(createElement(CheckoutSuccessPage));
  expect(html).toContain("お支払いを確認しています");
  expect(html).not.toMatch(/ご注文ありがとうございます|正常に処理/);
});
