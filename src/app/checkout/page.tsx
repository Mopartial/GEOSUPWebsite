"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import { CreditCard, Truck, Check, ArrowLeft, ShoppingBag } from "lucide-react";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import StripePaymentForm from "@/components/stripe-payment-form";

type Product = {
  id: string;
  name: string;
  description: string | null;
  priceCents: number;
  imageUrl: string | null;
};


type PaymentMethod = "card" | "paypal" | "stripe";

// Initialize Stripe
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

export default function CheckoutPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const { cart, cartTotal, clearCart, addToCart, updateQuantity, addingToCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [paypalOrderId, setPaypalOrderId] = useState<string | null>(null);
  const [stripeClientSecret, setStripeClientSecret] = useState<string | null>(null);
  const [stripePaymentIntentId, setStripePaymentIntentId] = useState<string | null>(null);

  const items = useMemo(() => Object.values(cart), [cart]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products ?? []))
      .catch(() => setError("Unable to load products. Refresh and try again."));
  }, []);

  // Initialize Stripe payment intent when card/stripe method is selected
  useEffect(() => {
    if ((paymentMethod === "card" || paymentMethod === "stripe") && items.length > 0 && cartTotal > 0) {
      const initializeStripe = async () => {
        try {
          const res = await fetch("/api/payments/stripe/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              amount: cartTotal,
              currency: "usd",
              paymentMethod,
            }),
          });

          if (!res.ok) {
            const data = await res.json().catch(() => null);
            setError(data?.error ?? "Failed to initialize payment.");
            return;
          }

          const data = await res.json();
          setStripeClientSecret(data.clientSecret);
          setStripePaymentIntentId(data.paymentIntentId);
        } catch (err) {
          setError("Failed to initialize payment.");
        }
      };

      initializeStripe();
    } else {
      setStripeClientSecret(null);
      setStripePaymentIntentId(null);
    }
  }, [paymentMethod, items.length, cartTotal]);

  const handleCheckout = async () => {
    if (items.length === 0) {
      setError("Add at least one item before checkout.");
      return;
    }
    setError(null);
    setSuccess(null);

    const payload = {
      items: items.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      })),
      paymentMethod,
    };

    // Card and Stripe payments are handled by the StripePaymentForm component
    if (paymentMethod === "card" || paymentMethod === "stripe") {
      // Payment form handles the submission
      return;
    }

    // For PayPal, create order
    if (paymentMethod === "paypal") {
      try {
        const res = await fetch("/api/payments/paypal/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: cartTotal,
            currency: "USD",
            paymentMethod,
          }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => null);
          setError(data?.error ?? "Failed to initialize PayPal payment.");
          return;
        }

        const data = await res.json();
        setPaypalOrderId(data.orderId);
        // PayPal will redirect to approval URL
        window.location.href = data.approvalUrl;
      } catch {
        setError("Failed to initialize PayPal payment.");
      }
      return;
    }


    // Fallback to mock payment for other methods
    startTransition(async () => {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        setError("Please log in before completing your order.");
        return;
      }

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error ?? "Unable to process payment right now.");
        return;
      }

      const data = await res.json();
      setSuccess(`Order placed! Confirmation: ${data.order.id}`);
      // Note: Cart is kept so users can continue shopping or reorder
      // clearCart(); // Commented out to keep cart items after order
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-blue-50 text-neutral-900">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
              Checkout
            </p>
            <h1 className="text-3xl font-semibold leading-tight">Card payment mock</h1>
            <p className="text-sm text-neutral-600">
              Add products, enter mock card info, and place an order (auth required).
            </p>
          </div>
          <Link
            href="/about"
            className="flex items-center gap-2 text-sm font-medium text-neutral-700 underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            About Horizon
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Products</h2>
                <span className="text-xs text-neutral-500">
                  {products.length} available
                </span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="rounded-xl border border-neutral-200 p-3 shadow-[0_8px_20px_-15px_rgba(0,0,0,0.2)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold">{product.name}</p>
                        <p className="text-xs text-neutral-600 line-clamp-2">
                          {product.description}
                        </p>
                      </div>
                      <span className="text-sm font-semibold">
                        {formatPrice(product.priceCents)}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={addingToCart.has(product.id)}
                      className={`mt-3 w-full rounded-full border px-3 py-2 text-xs font-semibold transition ${
                        addingToCart.has(product.id)
                          ? "border-green-500 bg-green-50 text-green-700 scale-105"
                          : "border-neutral-200 hover:border-neutral-500"
                      }`}
                    >
                      {addingToCart.has(product.id) ? (
                        <span className="flex items-center gap-2">
                          <svg className="h-3 w-3 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Added!
                        </span>
                      ) : (
                        "Add to cart"
                      )}
                    </button>
                  </div>
                ))}
                {products.length === 0 && (
                  <p className="text-sm text-neutral-600">No products loaded yet.</p>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm space-y-4">
              <h2 className="text-lg font-semibold">Payment method</h2>
              <div className="flex flex-wrap gap-3 text-sm">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`flex items-center gap-2 rounded-full px-3 py-1 border ${
                    paymentMethod === "card"
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 text-neutral-800"
                  }`}
                >
                  <CreditCard className="h-4 w-4" />
                  Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("paypal")}
                  className={`flex items-center gap-2 rounded-full px-3 py-1 border ${
                    paymentMethod === "paypal"
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 text-neutral-800"
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  PayPal
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("stripe")}
                  className={`flex items-center gap-2 rounded-full px-3 py-1 border ${
                    paymentMethod === "stripe"
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 text-neutral-800"
                  }`}
                >
                  <Check className="h-4 w-4" />
                  Stripe
                </button>
              </div>
              {paymentMethod === "card" && (
                <div className="mt-3">
                  {stripeClientSecret ? (
                    <Elements
                      stripe={stripePromise}
                      options={{
                        clientSecret: stripeClientSecret,
                        appearance: {
                          theme: "stripe",
                        },
                      }}
                    >
                      <StripePaymentForm
                        clientSecret={stripeClientSecret}
                        amount={cartTotal}
                        items={items.map((item) => ({
                          productId: item.product.id,
                          quantity: item.quantity,
                        }))}
                        onSuccess={(orderId) => {
                          setSuccess(`Order placed! Confirmation: ${orderId}`);
                          clearCart();
                        }}
                        onError={(err) => setError(err)}
                      />
                    </Elements>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-sm text-neutral-600 mb-2">
                        Initializing payment...
                      </p>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-neutral-900 mx-auto"></div>
                    </div>
                  )}
                </div>
              )}

              {paymentMethod === "paypal" && (
                <div className="mt-3">
                  {paypalOrderId ? (
                    <div className="text-center py-4">
                      <p className="text-sm text-neutral-600 mb-2">
                        Redirecting to PayPal...
                      </p>
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-neutral-900 mx-auto"></div>
                    </div>
                  ) : (
                    <PayPalScriptProvider
                      options={{
                        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "",
                        currency: "USD",
                      }}
                      deferLoading={false}
                    >
                      <PayPalButtons
                        createOrder={async () => {
                          const res = await fetch("/api/payments/paypal/create", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              amount: cartTotal,
                              currency: "USD",
                              paymentMethod: "paypal",
                            }),
                          });
                          const data = await res.json();
                          return data.orderId;
                        }}
                        onApprove={async (data) => {
                          window.location.href = `/api/payments/paypal/capture?token=${data.orderID}`;
                        }}
                        onError={(error) => {
                          console.error("PayPal error:", error);
                          setError("PayPal payment failed.");
                        }}
                      />
                    </PayPalScriptProvider>
                  )}
                </div>
              )}

              {paymentMethod === "stripe" && (
                <div className="mt-3">
                  {stripeClientSecret ? (
                    <Elements
                      stripe={stripePromise}
                      options={{
                        clientSecret: stripeClientSecret,
                        appearance: {
                          theme: "stripe",
                        },
                      }}
                    >
                      <StripePaymentForm
                        clientSecret={stripeClientSecret}
                        amount={cartTotal}
                        items={items.map((item) => ({
                          productId: item.product.id,
                          quantity: item.quantity,
                        }))}
                        onSuccess={(orderId) => {
                          setSuccess(`Order placed! Confirmation: ${orderId}`);
                          clearCart();
                        }}
                        onError={(err) => setError(err)}
                      />
                    </Elements>
                  ) : (
                    <div className="text-center py-4">
                      <p className="text-sm text-neutral-600 mb-2">
                        Initializing payment...
                      </p>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-neutral-900 mx-auto"></div>
                    </div>
                  )}
                </div>
              )}
              <p className="mt-1 text-xs text-neutral-500">
                All methods currently create a demo order record in the database.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Your cart</h2>
                <span className="text-xs text-neutral-500">{items.length} items</span>
              </div>
              {items.length === 0 ? (
                <p className="mt-3 text-sm text-neutral-600">No items yet.</p>
              ) : (
                <ul className="mt-3 space-y-3 text-sm">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex items-center justify-between gap-3">
                      <div>
                        <p className="font-semibold">{product.name}</p>
                        <p className="text-xs text-neutral-600">
                          {formatPrice(product.priceCents)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          className="w-16 rounded border border-neutral-200 px-2 py-1 text-xs"
                          value={quantity}
                          onChange={(e) => updateQuantity(product.id, Number(e.target.value))}
                        />
                        <button
                          className="text-xs text-rose-600"
                          onClick={() => updateQuantity(product.id, 0)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-4 flex items-center justify-between text-sm font-semibold">
                <span>Total</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>
              {(paymentMethod !== "card" && paymentMethod !== "stripe") && (
                <button
                  onClick={handleCheckout}
                  disabled={isPending}
                  className="mt-4 w-full rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60"
                >
                  {isPending ? "Processing..." : "Complete payment"}
                </button>
              )}
              {error && (
                <p className="mt-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}
              {success && (
                <p className="mt-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-xs text-green-700">
                  {success}
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700 shadow-sm">
              <p className="font-semibold text-neutral-900">Need help?</p>
              <p className="mt-1">
                For bespoke glass orders or trade pricing, contact our sales team with your
                specifications and schedule.
              </p>
              <Link
                href="/about"
                className="mt-2 inline-flex text-sm font-medium text-rose-600 underline-offset-4 hover:underline"
              >
                Learn more about our manufacturing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

