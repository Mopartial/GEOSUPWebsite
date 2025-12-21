import { NextResponse } from "next/server";
import Stripe from "stripe";
import { requireUser } from "@/lib/auth";

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
  }

  try {
    const user = await requireUser();

    const { amount, currency = "usd", paymentMethod } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount), // Amount in cents
      currency,
      automatic_payment_methods: {
        enabled: true,
      },
      metadata: {
        userId: user.id,
        paymentMethod,
      },
    });

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    console.error("Stripe payment intent creation error:", error);
    
    // Provide more detailed error messages
    if (error instanceof Error) {
      if (error.message.includes("Invalid API Key")) {
        return NextResponse.json(
          { error: "Stripe API key is invalid. Please check your STRIPE_SECRET_KEY in .env" },
          { status: 500 }
        );
      }
      return NextResponse.json(
        { error: `Failed to create payment intent: ${error.message}` },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to create payment intent. Please check server logs." },
      { status: 500 }
    );
  }
}
