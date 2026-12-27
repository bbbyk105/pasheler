import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

// Stripe には繋がない
const retrieve = vi.fn();
vi.mock("stripe", () => ({
  default: class {
    checkout = { sessions: { retrieve } };
  },
}));
vi.stubEnv("STRIPE_SECRET_KEY", "dummy-key-for-test");

const { GET } = await import("./route");
const get = (query: string) =>
  GET(new NextRequest(`http://localhost/api/checkout-status${query}`));

beforeEach(() => {
  retrieve.mockReset();
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("GET /api/checkout-status", () => {
  it.each([
    ["paid", "paid"],
    ["unpaid", "unpaid"],
    ["no_payment_required", "unpaid"],
  ])("Stripe が %s なら %s だけを返す", async (status, payment) => {
    retrieve.mockResolvedValue({
      payment_status: status,
      customer_details: { email: "taro@example.com" },
    });
    const res = await get("?session_id=cs_test_abc");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ payment });
    expect(retrieve).toHaveBeenCalledWith("cs_test_abc");
  });

  it.each(["", "?session_id=", "?session_id=abc", "?session_id=cs_../x"])(
    "形のおかしい session_id（%s）は Stripe に聞かない",
    async (query) => {
      expect((await get(query)).status).toBe(400);
      expect(retrieve).not.toHaveBeenCalled();
    }
  );

  it("Stripe のエラーの中身は返さない", async () => {
    retrieve.mockRejectedValue(new Error("internal detail"));
    const res = await get("?session_id=cs_test_abc");
    expect(res.status).toBe(502);
    expect(await res.text()).not.toContain("internal detail");
  });
});
