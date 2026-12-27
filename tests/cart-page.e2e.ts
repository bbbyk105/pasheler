import { test } from "@e2e-dev/web";
import { expect } from "e2e";

/** カートのページ（/cart）は、スマホの幅でも横にはみ出さない */
test("商品が入ったカートは、どの画面の幅でも横にはみ出さない", async ({ app, screen, browser }) => {
  await app.open("/cart");
  await browser.evaluate(() => {
    localStorage.setItem("cart", JSON.stringify([{ id: 1, variantId: "1-standard", quantity: 1 }]));
    return null;
  });
  await app.open("/cart");
  await expect(screen.getByText("合計（税込、送料別）")).toBeVisible();

  const overflowAt: number[] = [];
  for (const width of [320, 360, 390, 640, 768, 1024, 1280]) {
    await browser.setViewport({ width, height: 844 });
    const fits = await browser.evaluate(
      () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
    );
    if (!fits) overflowAt.push(width);
  }
  expect(overflowAt).toEqual([]);
});
