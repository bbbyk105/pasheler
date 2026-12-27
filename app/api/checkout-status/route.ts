import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

/** 注文完了の画面が、支払い済みかを確かめる。支払いの状態だけを返し、お客様の情報は返さない */
export async function GET(request: NextRequest) {
  const sessionId = request.nextUrl.searchParams.get("session_id") ?? "";
  if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) {
    return NextResponse.json({ error: "Invalid session" }, { status: 400 });
  }

  try {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not set");
    }
    const stripe = new Stripe(key, { apiVersion: "2025-10-29.clover" });
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return NextResponse.json({
      payment: session.payment_status === "paid" ? "paid" : "unpaid",
    });
  } catch (error) {
    console.error("Checkout status error:", error);
    return NextResponse.json({ error: "An error occurred" }, { status: 502 });
  }
}
