import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { orderSchema } from "@/lib/validators";
import { requireUser } from "@/lib/auth";
import { sendOrderReceipt } from "@/lib/email";

export const revalidate = 0;

export async function POST(request: Request) {
  let user;
  try {
    user = await requireUser();
  } catch {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = orderSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid order payload" },
      { status: 400 },
    );
  }

  const { items, paymentMethod } = parsed.data;

  try {
    const productIds = items.map((item) => item.productId);
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } },
    });

    if (products.length !== items.length) {
      return NextResponse.json(
        { error: "Some items are no longer available." },
        { status: 400 },
      );
    }

    const orderItems = items.map((item) => {
      const product = products.find(
        (p: (typeof products)[number]) => p.id === item.productId,
      )!;
      return {
        productId: product.id,
        quantity: item.quantity,
        unitPrice: product.priceCents,
      };
    });

    const totalCents = orderItems.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0,
    );

    const order = await prisma.order.create({
      data: {
        userId: user.id,
        paymentMethod,
        status: "PENDING",
        totalCents,
        items: {
          createMany: {
            data: orderItems,
          },
        },
      },
      include: { items: true },
    });

    // Send confirmation in background; non-blocking for user response.
    sendOrderReceipt(user.email, order.id, order.totalCents).catch(() => {});

    return NextResponse.json({ order });
  } catch {
    return NextResponse.json(
      { error: "Unable to create order right now." },
      { status: 500 },
    );
  }
}

