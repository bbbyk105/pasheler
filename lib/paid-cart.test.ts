import { expect, it } from "vitest";
import { claimCartClear } from "./paid-cart";

it("カートを空にするのは、注文につき一度だけ", () => {
  const store = new Map<string, string>();
  const storage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => void store.set(key, value),
  };
  expect(claimCartClear("cs_1", storage)).toBe(true);
  expect(claimCartClear("cs_1", storage)).toBe(false);
  expect(claimCartClear("cs_2", storage)).toBe(true);
});

it("記録できないブラウザでは空にしない（何度も空にしてしまうため）", () => {
  const storage = {
    getItem: () => null,
    setItem: () => {
      throw new Error("denied");
    },
  };
  expect(claimCartClear("cs_1", storage)).toBe(false);
});
