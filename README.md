## Jiamei Shop

Small ecommerce starter built with Next.js App Router, Prisma, PostgreSQL, JWT cookies, and Tailwind.

### Quick start

1) Copy env values into `.env`:

```
DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DB_NAME?schema=public"
AUTH_SECRET="generate-a-long-random-string"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Admin account
ADMIN_EMAIL="your-admin@email.com"
NEXT_PUBLIC_ADMIN_EMAIL="your-admin@email.com"

# Email (Mailtrap for testing)
SMTP_HOST="smtp.mailtrap.io"
SMTP_PORT="587"
SMTP_USER="your-mailtrap-username"
SMTP_PASS="your-mailtrap-password"
EMAIL_FROM="Jiamei Glass <no-reply@jiameiglass.com>"

# Stripe (get from https://dashboard.stripe.com/test/apikeys)
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."

# PayPal (get from https://developer.paypal.com/dashboard/applications/sandbox)
PAYPAL_CLIENT_ID="your-paypal-client-id"
PAYPAL_CLIENT_SECRET="your-paypal-client-secret"
NEXT_PUBLIC_PAYPAL_CLIENT_ID="your-paypal-client-id"
```

2) Push schema and seed sample products:

```
npm run db:push
npm run db:seed
```

3) Run the app:

```
npm run dev
```

Open http://localhost:3000 to view the storefront. Use `/login` to create an account and `/account` to view orders (protected).

### API routes
- `POST /api/auth/register` — create user and set session cookie
- `POST /api/auth/login` — authenticate user and set cookie
- `POST /api/auth/logout` — clear session
- `GET /api/auth/me` — current user profile
- `GET /api/products` — list products
- `POST /api/orders` — create an order for the signed-in user

### Notes
- Prisma schema lives in `prisma/schema.prisma`. Generated client is used from `src/lib/prisma.ts`.
- Auth uses an httpOnly JWT cookie (`auth_token`) signed with `AUTH_SECRET`.
- `prisma/seed.ts` seeds a few demo products; adjust as needed.
- Prisma 7 adapter with Postgres: set `DATABASE_URL` and the client uses `@prisma/adapter-pg` with SSL enabled by default.
- Email (optional but recommended): set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, and `EMAIL_FROM` to send welcome and order emails.
- Pages: `/about` (company overview) and `/checkout` (mock card payment that creates an order; requires login).
- Admin: set `ADMIN_EMAIL` and `NEXT_PUBLIC_ADMIN_EMAIL` to the same value to enable `/admin` for that account. Admin can create products (name, description, price cents, image URL).
