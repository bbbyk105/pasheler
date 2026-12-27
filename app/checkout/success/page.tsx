"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "../../../components/CartContext";
import { claimCartClear } from "../../../lib/paid-cart";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Link from "next/link";

/** checking: 確認中 / unknown: 確認できなかった（通信の失敗など） */
type PaymentStatus = "checking" | "paid" | "unpaid" | "unknown";

const MESSAGES = {
  checking: {
    ja: { title: "お支払いを確認しています", body: "そのままお待ちください。" },
    en: { title: "Checking your payment", body: "Please wait a moment." },
  },
  paid: {
    ja: {
      title: "ご注文ありがとうございます！",
      body: "ご注文が正常に処理されました。",
    },
    en: {
      title: "Thank you for your order!",
      body: "Your order has been successfully processed.",
    },
  },
  unpaid: {
    ja: {
      title: "お支払いが完了していません",
      body: "カートからもう一度お手続きください。",
    },
    en: {
      title: "Your payment isn't complete",
      body: "Please check out again from your cart.",
    },
  },
  unknown: {
    ja: {
      title: "お支払いの状況を確認できませんでした",
      body: "お支払い済みの場合は、もう一度お手続きをせずに、お問い合わせページからご連絡ください。",
    },
    en: {
      title: "We couldn't check your payment",
      body: "If you have already paid, please don't pay again. Contact us through the contact page.",
    },
  },
};

function SuccessContent() {
  const searchParams = useSearchParams();
  const { language, clearCart } = useCart();
  const sessionId = searchParams.get("session_id");

  const [payment, setPayment] = useState<PaymentStatus>(
    sessionId ? "checking" : "unknown"
  );

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;

    const check = async (): Promise<PaymentStatus> => {
      try {
        const response = await fetch(
          `/api/checkout-status?session_id=${encodeURIComponent(sessionId)}`
        );
        const data = await response.json();
        return data.payment === "paid" || data.payment === "unpaid"
          ? data.payment
          : "unknown";
      } catch {
        return "unknown";
      }
    };

    void check().then((status) => {
      if (!cancelled) setPayment(status);
    });
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  // 支払い済みと確かめられたときだけ、注文につき一度カートを空にする
  useEffect(() => {
    if (payment !== "paid" || !sessionId) return;
    if (claimCartClear(sessionId, localStorage)) clearCart();
  }, [payment, sessionId, clearCart]);

  const message = MESSAGES[payment][language];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          {payment === "paid" && (
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          )}

          {/* Title */}
          <h1 className="text-3xl font-serif text-stone-800 mb-4">
            {message.title}
          </h1>

          {/* Message */}
          <p className="text-stone-600 mb-8">
            {message.body}
          </p>

          {/* Order Number */}
          {sessionId && (
            <div className="bg-stone-50 p-6 rounded-lg mb-8">
              <p className="text-sm text-stone-600 mb-2">
                {language === "ja" ? "注文ID" : "Order ID"}
              </p>
              <p className="text-lg font-mono text-stone-800">
                {sessionId.slice(-12).toUpperCase()}
              </p>
            </div>
          )}

          {/* Info Box */}
          {payment === "paid" && (
            <div className="bg-blue-50 p-6 rounded-lg mb-8 text-left">
              <h3 className="font-medium text-stone-800 mb-3">
                {language === "ja" ? "次のステップ" : "Next Steps"}
              </h3>
              <ul className="space-y-2 text-sm text-stone-600">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>
                    {language === "ja"
                      ? "ご注文内容に応じて、商品を準備いたします。"
                      : "We will prepare your items according to your order."}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>
                    {language === "ja"
                      ? "ご不明な点は、お問い合わせページからご連絡ください。"
                      : "If you have any questions, please contact us through the contact page."}
                  </span>
                </li>
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-8 py-3 bg-stone-800 text-white text-sm font-medium hover:bg-stone-700 transition-colors rounded-lg"
            >
              {language === "ja" ? "ホームに戻る" : "Back to Home"}
            </Link>
            <Link
              href="/catalog"
              className="px-8 py-3 border border-stone-300 text-stone-700 text-sm font-medium hover:bg-stone-50 transition-colors rounded-lg"
            >
              {language === "ja" ? "商品を見る" : "Continue Shopping"}
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-stone-600">Loading...</div>
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
