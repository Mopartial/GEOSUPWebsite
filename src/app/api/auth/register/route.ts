import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validators";
import prisma from "@/lib/prisma";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import { sendVerificationEmail, sendWelcomeEmail } from "@/lib/email";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const { email, password, name } = parsed.data;
  // Normalize email to lowercase for case-insensitive storage
  const normalizedEmail = email.toLowerCase().trim();

  try {
    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) {
      console.error(`[Register] Email already exists: ${normalizedEmail}`);
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: { email: normalizedEmail, passwordHash, name },
      select: { id: true, email: true, name: true },
    });

    try {
      const tokenRecord = await prisma.verificationToken.create({
        data: {
          userId: user.id,
          token: crypto.randomUUID(),
          expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
        },
      });
      // Fire-and-forget emails; do not block response.
      sendVerificationEmail(user.email, tokenRecord.token).catch(() => {});
    } catch (tokenError) {
      // Verification token creation is optional, log but don't fail registration
      console.warn("[Register] Could not create verification token:", tokenError);
    }

    await setSessionCookie(user.id);
    // Fire-and-forget emails; do not block response.
    sendWelcomeEmail(user.email, user.name).catch(() => {});
    console.log(`[Register] Success for user: ${normalizedEmail}`);
    return NextResponse.json({ user, requiresEmailVerification: true });
  } catch (error) {
    console.error("[Register] Error:", error);
    return NextResponse.json(
      { error: "Unable to register right now. Check server logs." },
      { status: 500 },
    );
  }
}

