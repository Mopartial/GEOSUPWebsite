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

export async function GET(request: Request) {
  try {
    const user = await requireUser();

    if (!ensureAdmin(user.email)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ products });
  } catch (error) {
    console.error("Products fetch error:", error);
    return NextResponse.json(
      { error: "Unable to fetch products." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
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

  try {
    const product = await prisma.product.create({
      data: { name, description, priceCents, imageUrl: imageUrl ?? undefined },
    });
    return NextResponse.json({ product });
  } catch {
    return NextResponse.json(
      { error: "Unable to create product right now." },
      { status: 500 },
    );
  }
}

