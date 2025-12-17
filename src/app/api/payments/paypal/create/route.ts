import { NextResponse } from "next/server";
import { Client, Environment, OrdersController, CheckoutPaymentIntent } from "@paypal/paypal-server-sdk";
import { requireUser } from "@/lib/auth";

const clientId = process.env.PAYPAL_CLIENT_ID || "";
const clientSecret = process.env.PAYPAL_CLIENT_SECRET || "";
const environment = process.env.NODE_ENV === "production"
  ? Environment.Production
  : Environment.Sandbox;

const client = new Client({
  environment,
  clientCredentialsAuthCredentials: {
    oAuthClientId: clientId,
    oAuthClientSecret: clientSecret,
  },
});

export async function POST(request: Request) {
  if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
    return NextResponse.json({ error: "PayPal not configured" }, { status: 500 });
  }

  try {
    await requireUser();

    const { amount, currency = "USD" } = await request.json();

    if (!amount || amount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
    }

    // Create order using the orders controller
    const ordersController = new OrdersController(client);
    const order = await ordersController.createOrder({
      body: {
        intent: CheckoutPaymentIntent.Capture,
        purchaseUnits: [
          {
            amount: {
              currencyCode: currency,
              value: (amount / 100).toFixed(2), // Convert cents to dollars
            },
          },
        ],
        applicationContext: {
          returnUrl: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/paypal/capture`,
          cancelUrl: `${process.env.NEXT_PUBLIC_APP_URL}/checkout`,
        },
      },
      prefer: "return=representation",
    });

    return NextResponse.json({
      orderId: order.result.id,
      approvalUrl: order.result.links?.find(
        (link: { rel: string; href: string }) => link.rel === "approve"
      )?.href,
    });
  } catch (error) {
    console.error("PayPal order creation error:", error);
    return NextResponse.json(
      { error: "Failed to create PayPal order" },
      { status: 500 }
    );
  }
}
