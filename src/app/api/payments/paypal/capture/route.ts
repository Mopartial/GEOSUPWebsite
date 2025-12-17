import { NextResponse } from "next/server";
import { Client, Environment, OrdersController } from "@paypal/paypal-server-sdk";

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

export async function GET(request: Request) {
  if (!process.env.PAYPAL_CLIENT_ID || !process.env.PAYPAL_CLIENT_SECRET) {
    return NextResponse.redirect(new URL("/checkout?error=paypal_not_configured", request.url));
  }

  const url = new URL(request.url);
  const token = url.searchParams.get("token");

  if (!token) {
    return NextResponse.redirect(new URL("/checkout?error=paypal_cancelled", request.url));
  }

  try {
    // Capture the PayPal order
    const ordersController = new OrdersController(client);
    const captureResponse = await ordersController.captureOrder({
      id: token,
    });

    if (captureResponse.result.status === "COMPLETED") {
      // Payment successful - you would typically update your order status here
      // For now, redirect to success page
      return NextResponse.redirect(
        new URL(`/checkout?success=paypal_${captureResponse.result.id}`, request.url)
      );
    } else {
      return NextResponse.redirect(
        new URL("/checkout?error=paypal_failed", request.url)
      );
    }
  } catch (error) {
    console.error("PayPal capture error:", error);
    return NextResponse.redirect(
      new URL("/checkout?error=paypal_error", request.url)
    );
  }
}
