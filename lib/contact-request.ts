import type { ContactFormData, ContactRequestBody } from "@/types/contact";
import type { Language } from "./types";

/** お問い合わせの API へ送る内容。返事を画面と同じ言語にするため、表示中の言語も送る */
export function buildContactRequest(
  formData: ContactFormData,
  turnstileToken: string,
  language: Language
): ContactRequestBody {
  return { ...formData, turnstileToken, language };
}
