import type { Language } from "./types";

/** お問い合わせの送信結果の文。API の返事と、フォームの側で出す文の両方で使う */
export const contactMessages: Record<
  Language,
  Record<
    | "required"
    | "tooLong"
    | "invalidEmail"
    | "verificationFailed"
    | "sending"
    | "sent"
    | "sendFailed"
    | "networkError",
    string
  >
> = {
  ja: {
    required: "すべてのフィールドを入力してください",
    tooLong: "メッセージは500文字以内で入力してください",
    invalidEmail: "有効なメールアドレスを入力してください",
    verificationFailed:
      "送信前の確認ができませんでした。ページを再読み込みして、もう一度お試しください",
    sending: "送信中...",
    sent: "お問い合わせを送信しました",
    sendFailed: "メール送信に失敗しました",
    networkError: "ネットワークエラーが発生しました",
  },
  en: {
    required: "Please fill in all fields.",
    tooLong: "Please keep your message to 500 characters or fewer.",
    invalidEmail: "Please enter a valid email address.",
    verificationFailed:
      "We couldn't complete the verification check. Please reload the page and try again.",
    sending: "Sending...",
    sent: "Your message has been sent.",
    sendFailed: "We couldn't send your message.",
    networkError: "A network error occurred.",
  },
};
