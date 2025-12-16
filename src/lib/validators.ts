import { z } from "zod";

export const credentialsSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const registerSchema = credentialsSchema.extend({
  name: z.string().min(2).max(60).optional(),
});

export const orderItemSchema = z.object({
  productId: z.string().uuid(),
  quantity: z.number().int().positive().max(10),
});

export const orderSchema = z.object({
  items: z.array(orderItemSchema).min(1),
  paymentMethod: z.enum(["card", "paypal", "stripe"]).default("card"),
});

export const adminProductSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().max(500).optional().nullable(),
  priceCents: z.number().int().positive(),
  // Allow either absolute URLs or local paths like "/uploads/file.jpg"
  imageUrl: z
    .string()
    .max(500)
    .optional()
    .nullable()
    .refine(
      (val) => !val || val.startsWith("/") || /^https?:\/\//i.test(val),
      "Image URL must be an http(s) URL or a local path starting with /",
    ),
});

export type CredentialsInput = z.infer<typeof credentialsSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
export type AdminProductInput = z.infer<typeof adminProductSchema>;

