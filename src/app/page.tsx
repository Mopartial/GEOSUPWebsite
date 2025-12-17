"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import { ShoppingBag, ArrowRight, CheckCircle, Eye, Phone, Check } from "lucide-react";

type User = {
  id: string;
  email: string | null;
  name: string | null;
} | null;

type ProductCard = {
  id: string;
  name: string;
  description: string | null;
  priceCents: number;
  imageUrl: string | null;
};

const fallbackProducts: ProductCard[] = [
  {
    id: "demo-1",
    name: "Tempered Glass Panel",
    description: "4mm tempered safety glass, perfect for interior partitions and balustrades.",
    priceCents: 25000,
    imageUrl: "/123.avif",
  },
  {
    id: "demo-2",
    name: "Insulated Glass Unit",
    description: "Double-glazed IGU with low-E coating for energy efficiency.",
    priceCents: 45000,
    imageUrl: "/124.jpg",
  },
  {
    id: "demo-3",
    name: "Laminated Safety Glass",
    description: "Impact-resistant laminated glass for high-security applications.",
    priceCents: 35000,
    imageUrl: "/123.avif",
  },
  {
    id: "demo-4",
    name: "Custom Curved Glass",
    description: "Architectural curved tempered glass for modern designs.",
    priceCents: 55000,
    imageUrl: "/124.jpg",
  },
];

export default function Home() {
  const [products, setProducts] = useState<ProductCard[]>([]);
  const [user, setUser] = useState<User>(null);
  const { addToCart, addingToCart } = useCart();

  useEffect(() => {
    // Load products
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products?.length ? data.products : fallbackProducts);
      })
      .catch(() => setProducts(fallbackProducts));

    // Load user
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 text-neutral-900">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-10">
        <section className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-6 lg:max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-rose-500">
              Jiamei Glass
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Precision glass to{" "}
              <span className="bg-gradient-to-r from-sky-500 to-emerald-500 bg-clip-text text-transparent">
                make your dream
              </span>{" "}
              real.
            </h1>
            <p className="text-lg text-neutral-600">
              From façades and balustrades to interior partitions, Jiamei manufactures
              architectural glass with clean lines, tight tolerances, and reliable lead
              times.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="#products"
                className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                <ShoppingBag className="h-4 w-4" />
                Browse catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={user ? "/account" : "/login"}
                className="flex items-center gap-2 rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-neutral-500"
              >
                <CheckCircle className="h-4 w-4" />
                {user ? "My orders" : "Login / Register"}
              </Link>
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-full border border-transparent px-5 py-3 text-sm font-semibold text-sky-700 underline-offset-4 hover:underline"
              >
                <Phone className="h-4 w-4" />
                Talk to sales
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-neutral-600">
              <div>
                <p className="font-semibold text-neutral-900">Architectural specialists</p>
                <p>Tempered, laminated, and IGU glass for modern buildings.</p>
              </div>
              <div>
                <p className="font-semibold text-neutral-900">Global projects</p>
                <p>Support from early design through installation.</p>
              </div>
            </div>
          </div>
          <div className="w-full max-w-md overflow-hidden rounded-3xl border border-sky-100 bg-white shadow-xl">
            <div className="relative h-56 w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/123.avif"
                alt="Glass panels in light"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="space-y-1 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-500">
                Featured installation
              </p>
              <p className="text-sm font-semibold text-neutral-900">
                Curtain wall with low-E insulated glass units
              </p>
              <p className="text-xs text-neutral-600">
                High transparency, solar control, and clean reflections for city skylines.
              </p>
            </div>
          </div>
        </section>

        <section id="products" className="mt-14">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
                Catalog
              </p>
              <h2 className="text-2xl font-semibold">Featured picks</h2>
            </div>
            <Link
              href="/login"
              className="text-sm font-medium text-neutral-700 underline-offset-4 hover:underline"
            >
              Login to buy
            </Link>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100">
                  {product.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-neutral-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="mt-4 space-y-1">
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {product.name}
                  </h3>
                  <p className="text-sm text-neutral-600 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between pt-3">
                    <span className="text-base font-semibold">
                      {formatPrice(product.priceCents)}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={addingToCart.has(product.id)}
                      className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                        addingToCart.has(product.id)
                          ? "border-green-500 bg-green-50 text-green-700 scale-105"
                          : "border-neutral-200 text-neutral-800 hover:border-neutral-500"
                      }`}
                    >
                      {addingToCart.has(product.id) ? (
                        <span className="flex items-center gap-1">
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
                        <span className="flex items-center gap-2">
                          <ShoppingBag className="h-4 w-4" />
                          Add to cart
                        </span>
                      )}
                      {addingToCart.has(product.id) && (
                        <span className="ml-2 flex items-center gap-1 text-green-600">
                          <Check className="h-4 w-4" />
                          Added!
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

