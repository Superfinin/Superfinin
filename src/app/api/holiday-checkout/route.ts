import { NextResponse } from "next/server";
import Stripe from "stripe";
import { HOLIDAY_PACK } from "@/lib/holiday-pack";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-03-25.dahlia",
});

export async function POST() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000";

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          unit_amount: HOLIDAY_PACK.price,
          product_data: {
            name: HOLIDAY_PACK.name,
            description: HOLIDAY_PACK.tagline,
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      productId: HOLIDAY_PACK.id,
    },
    success_url: `${baseUrl}/holiday-pack/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${baseUrl}/holiday-pack`,
  });

  return NextResponse.json({ url: session.url });
}
