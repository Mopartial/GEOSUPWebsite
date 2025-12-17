import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { adminProductSchema } from "@/lib/validators";
import { requireUser } from "@/lib/auth";

function ensureAdmin(email: string | null | undefined) {
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!adminEmail) {
    throw new Error("ADMIN_EMAIL is not configured on the server.");
  }
  return email?.toLowerCase() === adminEmail.toLowerCase();
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const user = await requireUser();

    if (!ensureAdmin(user.email)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const parsed = adminProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid product data" },
        { status: 400 },
      );
    }

    const { name, description, priceCents, imageUrl } = parsed.data;

    const product = await prisma.product.update({
      where: { id },
      data: {
        name,
        description,
        priceCents,
        imageUrl: imageUrl || null,
      },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Product update error:", error);
    return NextResponse.json(
      { error: "Unable to update product." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const user = await requireUser();

    if (!ensureAdmin(user.email)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Check if product has any associated order items
    const orderItemsCount = await prisma.orderItem.count({
      where: { productId: id },
    });

    if (orderItemsCount > 0) {
      return NextResponse.json(
        { error: "Cannot delete product that has been ordered. Contact support to cancel related orders first." },
        { status: 400 },
      );
    }

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Product delete error:", error);
    return NextResponse.json(
      { error: "Unable to delete product." },
      { status: 500 },
    );
  }
}
