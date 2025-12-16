"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";

type Product = {
  id: string;
  name: string;
  description: string | null;
  priceCents: number;
  imageUrl: string | null;
};

type CartItem = {
  product: Product;
  quantity: number;
};

type PaymentMethod = "card" | "paypal" | "stripe";

export default function CheckoutPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products ?? []))
      .catch(() => setError("Unable to load products. Refresh and try again."));
  }, []);

  const items = useMemo(() => Object.values(cart), [cart]);
  const totalCents = items.reduce(
    (sum, item) => sum + item.product.priceCents * item.quantity,
    0,
  );

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev[product.id];
      const nextQty = (existing?.quantity ?? 0) + 1;
      return {
        ...prev,
        [product.id]: { product, quantity: nextQty },
      };
    });
    setSuccess(null);
    setError(null);
  };

  const updateQty = (productId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return {
        ...prev,
        [productId]: { ...prev[productId], quantity },
      };
    });
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      setError("Add at least one item before checkout.");
      return;
    }
    setError(null);
    setSuccess(null);

    startTransition(async () => {
      const payload = {
        items: items.map((item) => ({
          productId: item.product.id,
          quantity: item.quantity,
        })),
        paymentMethod,
      };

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
      setCart({});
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
            className="text-sm font-medium text-neutral-700 underline-offset-4 hover:underline"
          >
            About Jiamei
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
                      className="mt-3 w-full rounded-full border border-neutral-200 px-3 py-2 text-xs font-semibold transition hover:border-neutral-500"
                    >
                      Add to cart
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
                  className={`rounded-full px-3 py-1 border ${
                    paymentMethod === "card"
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 text-neutral-800"
                  }`}
                >
                  Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("paypal")}
                  className={`rounded-full px-3 py-1 border ${
                    paymentMethod === "paypal"
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 text-neutral-800"
                  }`}
                >
                  PayPal
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("stripe")}
                  className={`rounded-full px-3 py-1 border ${
                    paymentMethod === "stripe"
                      ? "border-black bg-black text-white"
                      : "border-neutral-200 text-neutral-800"
                  }`}
                >
                  Stripe
                </button>
              </div>
              {paymentMethod === "card" && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                    placeholder="Card number (demo)"
                    defaultValue="4242 4242 4242 4242"
                    readOnly
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                      placeholder="MM/YY"
                      defaultValue="12/30"
                      readOnly
                    />
                    <input
                      className="w-full rounded-lg border border-neutral-200 px-3 py-2 text-sm focus:border-neutral-400 focus:outline-none"
                      placeholder="CVC"
                      defaultValue="123"
                      readOnly
                    />
                  </div>
                </div>
              )}
              {paymentMethod !== "card" && (
                <p className="text-xs text-neutral-500">
                  {paymentMethod === "paypal"
                    ? "PayPal is simulated. Configure real PayPal/checkout API to take live payments."
                    : "Stripe is simulated. Configure Stripe Checkout to take live payments."}
                </p>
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
                          onChange={(e) => updateQty(product.id, Number(e.target.value))}
                        />
                        <button
                          className="text-xs text-rose-600"
                          onClick={() => updateQty(product.id, 0)}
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
                <span>{formatPrice(totalCents)}</span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={isPending}
                className="mt-4 w-full rounded-full bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60"
              >
                {isPending ? "Processing..." : "Complete payment"}
              </button>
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

