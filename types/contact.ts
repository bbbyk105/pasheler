import type { Language } from "@/lib/types";

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** API へ送る内容（フォームの入力 + Turnstile のトークン + 返事の言語） */
export interface ContactRequestBody extends ContactFormData {
  turnstileToken?: string;
  language?: Language;
}

export interface ContactApiResponse {
  success: boolean;
  message: string;
  error?: string;
}
