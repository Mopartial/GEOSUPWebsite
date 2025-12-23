import nodemailer from "nodemailer";

type MailOptions = {
  to: string;
  subject: string;
  html: string;
  text?: string;
};

function getTransport() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !EMAIL_FROM) {
    throw new Error(
      "Email is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and EMAIL_FROM in .env.",
    );
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export async function sendMail(options: MailOptions) {
  const { EMAIL_FROM } = process.env;
  if (!EMAIL_FROM) {
    throw new Error("EMAIL_FROM is missing in environment.");
  }

  const transporter = getTransport();
  await transporter.sendMail({
    from: EMAIL_FROM,
    ...options,
  });
}

export async function sendWelcomeEmail(to: string, name?: string | null) {
  const safeName = name?.trim() || "there";
  const subject = "Welcome to Horizon Glass";
  const html = `<p>Hi ${safeName},</p><p>Welcome to Horizon Glass. Your account is ready—log in anytime to browse and place orders.</p>`;
  return sendMail({ to, subject, html });
}

export async function sendOrderReceipt(to: string, orderId: string, totalCents: number) {
  const subject = `Your Horizon order ${orderId}`;
  const total = (totalCents / 100).toFixed(2);
  const html = `<p>Thanks for your order!</p><p>Order ID: <strong>${orderId}</strong><br />Total: <strong>$${total}</strong></p>`;
  return sendMail({ to, subject, html });
}

export async function sendVerificationEmail(to: string, token: string) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const verifyUrl = `${baseUrl}/api/auth/verify?token=${encodeURIComponent(token)}`;
  const subject = "Verify your Horizon account";
  const html = `<p>Confirm your email to start using Horizon.</p><p><a href="${verifyUrl}">Click here to verify your email</a>.</p>`;
  return sendMail({ to, subject, html });
}

