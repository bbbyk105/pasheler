import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { calculateShippingFee } from "@/lib/shipping";
import { productPrimaryImage, products, type Product } from "@/lib/products";
import type { Currency, Language } from "@/lib/types";

// Stripe には繋がない。sessions.create に渡した中身だけを見る
const createSession = vi.fn();

vi.mock("stripe", () => ({
  default: class {
    checkout = { sessions: { create: createSession } };
  },
}));

vi.stubEnv("STRIPE_SECRET_KEY", "dummy-key-for-test");
vi.stubEnv("NEXT_PUBLIC_APP_URL", "https://shop.example.com");

const { POST } = await import("./route");

type LineItem = {
  price_data: {
    currency: string;
    unit_amount: number;
    product_data: { name: string; images?: string[] };
  };
  quantity: number;
};
type Method = "delivery" | "pickup";
type CartLine = { product: Product; quantity: number };

function post(body: unknown) {
  return POST(
    new NextRequest("http://localhost/api/create-checkout-session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
}

/** 決済の画面が送ってきた注文（variantId を送らず、金額をブラウザで計算していたころの形） */
function screenOrder(
  lines: CartLine[],
  currency: Currency,
  deliveryMethod: Method,
  selectedCountry: string,
  language: Language = "ja",
) {
  const items = lines.map(({ product, quantity }) => ({
    id: product.id,
    name: product.name[language],
    price: product.variants[0].prices[currency],
    quantity,
    image: productPrimaryImage(product),
  }));
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return {
    items,
    currency,
    shippingFee:
      deliveryMethod === "pickup"
        ? 0
        : calculateShippingFee({
            countryCode: selectedCountry,
            subtotal,
            currency,
            deliveryMethod: "delivery",
          }),
    tax: subtotal * 0.1,
    deliveryMethod,
    selectedCountry,
    language,
  };
}

/** 金額をブラウザから受け取っていたころに Stripe へ渡していた明細（正規の注文では、これと 1 円も変えない） */
function expectedLineItems(order: ReturnType<typeof screenOrder>): LineItem[] {
  const unit = order.currency === "JPY" ? 1 : 100;
  const currency = order.currency.toLowerCase();
  const extra = (name: string, amount: number): LineItem[] =>
    amount > 0
      ? [
          {
            price_data: {
              currency,
              product_data: { name },
              unit_amount: Math.round(amount * unit),
            },
            quantity: 1,
          },
        ]
      : [];
  return [
    ...order.items.map((item) => ({
      price_data: {
        currency,
        product_data: {
          name: item.name,
          images: [`https://shop.example.com${item.image}`],
        },
        unit_amount: Math.round(item.price * unit),
      },
      quantity: item.quantity,
    })),
    ...extra("Shipping Fee", order.shippingFee),
    ...extra("Tax", order.tax),
  ];
}

const sentSession = () => createSession.mock.calls[0][0];

beforeEach(() => {
  createSession.mockReset();
  createSession.mockResolvedValue({
    id: "cs_test",
    url: "https://checkout.example.com/cs_test",
  });
  vi.spyOn(console, "log").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("正規の画面からの注文（金額・商品名・通貨・送料・税が変わらない）", () => {
  // 地域ごとに 1 か国以上（CA・MX は oceania の送料）
  const countries = ["JP", "CN", "SG", "AU", "US", "CA", "GB", "BR"];
  const cases = (["JPY", "AUD"] as const).flatMap((currency) =>
    (["delivery", "pickup"] as const).flatMap((method) =>
      countries.map((country) => ({ currency, method, country })),
    ),
  );

  it.each(cases)("$currency・$method・$country", async ({ currency, method, country }) => {
    const carts: CartLine[][] = [
      // 1 個ずつ・2 個・在庫いっぱい（送料無料の前と後の両方が入る）
      ...products.flatMap((product) =>
        [1, 2, product.variants[0].stock].map((quantity) => [{ product, quantity }]),
      ),
      products.map((product) => ({ product, quantity: 3 })),
    ];
    for (const cart of carts) {
      for (const language of ["ja", "en"] as const) {
        createSession.mockClear();
        const order = screenOrder(cart, currency, method, country, language);
        const res = await post(order);

        expect(res.status).toBe(200);
        expect(await res.json()).toEqual({
          sessionId: "cs_test",
          url: "https://checkout.example.com/cs_test",
        });
        expect(sentSession().line_items).toEqual(expectedLineItems(order));
        expect(sentSession()).toMatchObject({
          mode: "payment",
          locale: language,
          success_url:
            "https://shop.example.com/checkout/success?session_id={CHECKOUT_SESSION_ID}",
          cancel_url: "https://shop.example.com/checkout/cancel",
          metadata: { deliveryMethod: method, selectedCountry: country, currency },
          phone_number_collection: { enabled: true },
        });
        expect(sentSession().shipping_address_collection).toEqual(
          method === "delivery" ? { allowed_countries: [country] } : undefined,
        );
      }
    }
  });

  it("variantId を付けて送っても同じ", async () => {
    const order = screenOrder([{ product: products[0], quantity: 2 }], "JPY", "delivery", "JP");
    const res = await post({
      ...order,
      items: order.items.map((i) => ({ ...i, variantId: products[0].variants[0].id })),
    });
    expect(res.status).toBe(200);
    expect(sentSession().line_items).toEqual(expectedLineItems(order));
  });

  it("カートに入れたあとで言語を切り替えても、商品名は入れたときの言語のまま", async () => {
    const order = screenOrder([{ product: products[0], quantity: 1 }], "JPY", "delivery", "JP", "ja");
    const res = await post({ ...order, language: "en" });
    expect(res.status).toBe(200);
    expect(sentSession().line_items[0].price_data.product_data.name).toBe(products[0].name.ja);
  });
});

describe("ブラウザの値を信じない", () => {
  const order = () =>
    screenOrder([{ product: products[3], quantity: 10 }], "JPY", "delivery", "US");

  it("単価・送料・税を書き換えても、正規の金額になる", async () => {
    const tampered = order();
    tampered.items[0].price = 5;
    const res = await post({ ...tampered, shippingFee: 0, tax: 0 });

    expect(res.status).toBe(200);
    expect(sentSession().line_items).toEqual(expectedLineItems(order()));
  });

  it("商品名・写真を書き換えても、商品データのものになる", async () => {
    const tampered = order();
    tampered.items[0].name = "偽の商品名";
    tampered.items[0].image = "https://evil.example/x.png";
    const res = await post(tampered);

    expect(res.status).toBe(200);
    expect(sentSession().line_items).toEqual(expectedLineItems(order()));
  });

  const item = (over: Record<string, unknown>) => ({
    ...order(),
    items: [{ ...order().items[0], ...over }],
  });
  const stock = products[3].variants[0].stock;
  it.each<[string, () => unknown]>([
    ["商品が無い id", () => item({ id: 9999 })],
    ["文字列の id", () => item({ id: "4" })],
    ["ほかの商品の variantId", () => item({ variantId: "1-standard" })],
    ["数量 0", () => item({ quantity: 0 })],
    ["負の数量", () => item({ quantity: -1 })],
    ["小数の数量", () => item({ quantity: 1.5 })],
    ["文字列の数量", () => item({ quantity: "2" })],
    ["在庫を超える数量", () => item({ quantity: stock + 1 })],
    [
      "同じ商品を分けて、合わせて在庫を超える",
      () => ({
        ...order(),
        items: [
          { ...order().items[0], quantity: stock },
          { ...order().items[0], quantity: 1 },
        ],
      }),
    ],
    ["選べない国", () => ({ ...order(), selectedCountry: "KP" })],
    ["選べない通貨", () => ({ ...order(), currency: "USD" })],
    ["無い配送方法", () => ({ ...order(), deliveryMethod: "drone" })],
    ["items が配列でない", () => ({ ...order(), items: { length: 1 } })],
    ["items の中身が null", () => ({ ...order(), items: [null] })],
    ["空のカート", () => ({ ...order(), items: [] })],
    ["body が null", () => null],
  ])("%s は 400 で、決済を作らない", async (_, body) => {
    const res = await post(body());
    expect(res.status).toBe(400);
    expect(createSession).not.toHaveBeenCalled();
  });
});

describe("内部の情報を外に出さない", () => {
  const order = () =>
    screenOrder([{ product: products[0], quantity: 1 }], "JPY", "delivery", "JP");

  it("Stripe のエラーの中身を返さない", async () => {
    createSession.mockRejectedValue(new Error("Invalid API Key provided: internal-detail"));
    const res = await post(order());
    expect(res.status).toBe(500);
    const body = await res.json();
    expect(body.error).toBeTruthy();
    expect(JSON.stringify(body)).not.toContain("internal-detail");
  });

  it("受け取った body をログに出さない", async () => {
    await post({ ...order(), note: "body-marker" });
    const logged = JSON.stringify(vi.mocked(console.log).mock.calls);
    expect(logged).not.toContain("body-marker");
  });
});
