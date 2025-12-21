import { NextResponse } from "next/server";
import Stripe from "stripe";
import { requireUser } from "@/lib/auth";
import prisma from "@/lib/prisma";

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 500 });
  }

  try {
    const user = await requireUser();
    const { paymentIntentId, items } = await request.json();

    if (!paymentIntentId) {
      return NextResponse.json({ error: "Payment intent ID is required" }, { status: 400 });
    }

    // Retrieve the payment intent to verify it was successful
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== "succeeded") {
      return NextResponse.json(
        { error: `Payment not completed. Status: ${paymentIntent.status}` },
        { status: 400 }
      );
    }

    // Verify the payment intent belongs to this user
    if (paymentIntent.metadata.userId !== user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    // Create the order in the database
    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Order items are required" }, { status: 400 });
    }

    const productIds = items.map((item: { productId: string }) => item.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (products.length !== items.length) {
      return NextResponse.json(
        { error: "Some items are no longer available." },
        { status: 400 }
      );
    }

    const orderItems = items.map((item: { productId: string; quantity: number }) => {
      const product = products.find((p) => p.id === item.productId)!;
      return {
        productId: product.id,
        quantity: item.quantity,
        unitPrice: product.priceCents,
      };
    });

    const totalCents = orderItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );

    // Verify the amount matches
    if (paymentIntent.amount !== totalCents) {
      return NextResponse.json(
        { error: "Payment amount does not match order total" },
        { status: 400 }
      );
    }

    const order = await prisma.order.create({
      data: {
        userId: user.id,
        paymentMethod: "stripe",
        status: "PAID",
        totalCents,
        items: {
          createMany: {
            data: orderItems,
          },
        },
      },
      include: { items: true },
    });

    return NextResponse.json({
      success: true,
      order,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    console.error("Stripe payment confirmation error:", error);
    
    if (error instanceof Error) {
      return NextResponse.json(
        { error: `Payment confirmation failed: ${error.message}` },
        { status: 500 }
      );
    }
    
    return NextResponse.json(
      { error: "Failed to confirm payment. Please check server logs." },
      { status: 500 }
    );
  }
}

