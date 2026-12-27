import { expect, it } from "vitest";
import { contactMessages } from "./contact-messages";
import { buildContactRequest } from "./contact-request";

const form = { name: "山田", email: "taro@example.com", subject: "件名", message: "本文" };

it.each(["ja", "en"] as const)("フォームは表示中の言語（%s）を送る", (language) => {
  expect(buildContactRequest(form, "token", language)).toEqual({
    ...form,
    turnstileToken: "token",
    language,
  });
});

it("英語の文に日本語が混ざらない", () => {
  expect(contactMessages.en.sending).toBe("Sending...");
  expect(Object.values(contactMessages.en).join()).not.toMatch(/[\u3040-\u30ff\u4e00-\u9fff]/);
});
