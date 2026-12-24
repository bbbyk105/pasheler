import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { parseCheckoutOrder } from "@/lib/checkout-order";
import { calculateOrderTotals } from "@/lib/order-totals";
import { SITE_URL } from "@/lib/site";

const appBaseUrl = (
  process.env.NEXT_PUBLIC_APP_URL || SITE_URL
).replace(/\/$/, "");

export async function POST(request: NextRequest) {
  try {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) {
      throw new Error("STRIPE_SECRET_KEY is not set");
    }
    const stripe = new Stripe(key, {
      apiVersion: "2025-10-29.clover",
    });

    const parsed = parseCheckoutOrder(await request.json());
    if (!parsed.ok) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }
    const { lines, currency, deliveryMethod, selectedCountry, language } =
      parsed.order;
    const { shippingFee, tax } = calculateOrderTotals({
      items: lines,
      currency,
      countryCode: selectedCountry,
      deliveryMethod,
    });

    // JPY は円、AUD はセント単位
    const toUnitAmount = (amount: number) =>
      Math.round(amount * (currency === "JPY" ? 1 : 100));

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = lines.map(
      (line) => ({
        price_data: {
          currency: currency.toLowerCase(),
          product_data: {
            name: line.name,
            images: [`${appBaseUrl}${line.image}`],
          },
          unit_amount: toUnitAmount(line.price),
        },
        quantity: line.quantity,
      })
    );

    if (shippingFee > 0) {
      lineItems.push({
        price_data: {
          currency: currency.toLowerCase(),
          product_data: { name: "Shipping Fee" },
          unit_amount: toUnitAmount(shippingFee),
        },
        quantity: 1,
      });
    }

    if (tax > 0) {
      lineItems.push({
        price_data: {
          currency: currency.toLowerCase(),
          product_data: { name: "Tax" },
          unit_amount: toUnitAmount(tax),
        },
        quantity: 1,
      });
    }

    console.log("Creating session with line items:", lineItems);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${appBaseUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appBaseUrl}/checkout/cancel`,
      locale: language,
      metadata: {
        deliveryMethod,
        selectedCountry,
        currency,
      },
      ...(deliveryMethod === "delivery" && {
        shipping_address_collection: {
          allowed_countries: [
            selectedCountry,
          ] as Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[], // ✅ 選択した国のみ許可
        },
      }),
      phone_number_collection: {
        enabled: true,
      },
    });

    console.log("Session created successfully:", session.id);

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    });
  } catch (error) {
    console.error("Stripe error details:", error);
    return NextResponse.json(
      { error: "An error occurred" },
      { status: 500 }
    );
  }
}
