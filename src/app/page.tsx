"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import { ShoppingBag, ArrowRight, CheckCircle, Phone, Check, Award, Globe, Leaf } from "lucide-react";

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
    name: "Energy-Saving Glass",
    description: "Advanced low-E coated glass for superior thermal insulation and energy efficiency.",
    priceCents: 45000,
    imageUrl: "/jiamei rc/佳美科技节能玻璃介绍_page_01.png",
  },
  {
    id: "demo-2",
    name: "Healthy Board Products",
    description: "Premium health board materials with superior quality and environmental standards.",
    priceCents: 35000,
    imageUrl: "/jiamei rc/佳美健康板材产品手册2022_page_01.png",
  },
  {
    id: "demo-3",
    name: "Tempered Safety Glass",
    description: "High-strength tempered glass perfect for architectural and safety applications.",
    priceCents: 28000,
    imageUrl: "/jiamei rc/佳美科技节能玻璃介绍_page_02.png",
  },
  {
    id: "demo-4",
    name: "Laminated Glass",
    description: "Impact-resistant laminated glass for enhanced security and sound insulation.",
    priceCents: 52000,
    imageUrl: "/jiamei rc/佳美科技节能玻璃介绍_page_03.png",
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
    <div className="min-h-screen bg-white text-neutral-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-emerald-50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                <p className="h-3 w-3" />
                Horizon Technology Group
              </div>
              <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Advanced{" "}
                <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Glass Technology
                </span>{" "}
                for Modern Architecture
              </h1>
              <p className="text-lg text-neutral-600 sm:text-xl">
                Leading manufacturer of energy-saving glass, healthy board products, and premium architectural glass solutions. 
                Making your dreams come true with innovative technology and sustainable practices.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#products"
                  className="flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Browse Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={user ? "/account" : "/login"}
                  className="flex items-center gap-2 rounded-full border-2 border-neutral-300 px-6 py-3 text-sm font-semibold text-neutral-800 transition hover:border-neutral-500"
                >
                  <CheckCircle className="h-4 w-4" />
                  {user ? "My Account" : "Login / Register"}
                </Link>
                <Link
                  href="/contact"
                  className="flex items-center gap-2 rounded-full border-2 border-transparent px-6 py-3 text-sm font-semibold text-blue-700 underline-offset-4 hover:underline"
                >
                  <Phone className="h-4 w-4" />
                  Contact Sales
                </Link>
              </div>
              
              {/* Features */}
              <div className="grid gap-6 sm:grid-cols-3">
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-blue-100 p-2">
                    <Award className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Premium Quality</p>
                    <p className="text-sm text-neutral-600">ISO-certified manufacturing</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-emerald-100 p-2">
                    <Leaf className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Eco-Friendly</p>
                    <p className="text-sm text-neutral-600">Sustainable production</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-lg bg-purple-100 p-2">
                    <Globe className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">Global Reach</p>
                    <p className="text-sm text-neutral-600">Worldwide delivery</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                <Image
                  src="/jiamei rc/佳美健康板材产品手册2022_page_04.png"
                  alt="Horizon Technology Group - Advanced Glass Solutions"
                  width={600}
                  height={600}
                  className="h-full w-full object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              {products.length > 0 && (
                <div className="absolute -bottom-6 -right-6 rounded-2xl border-2 border-white bg-white p-4 shadow-xl">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    Featured Product
                  </p>
                  <p className="mt-1 text-sm font-bold text-neutral-900">{products[0].name}</p>
                  <p className="text-xs text-neutral-600">{formatPrice(products[0].priceCents)}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="bg-neutral-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
              Our Products
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Premium Glass Solutions</h2>
            <p className="mx-auto mt-4 max-w-2xl text-neutral-600">
              Discover our comprehensive range of energy-saving glass, healthy board products, and architectural glass solutions.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl bg-neutral-100">
                  {product.imageUrl ? (
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      width={400}
                      height={400}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-neutral-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="mt-5 space-y-2">
                  <h3 className="text-xl font-bold text-neutral-900">{product.name}</h3>
                  <p className="text-sm text-neutral-600 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between pt-4">
                    <span className="text-xl font-bold text-blue-600">
                      {formatPrice(product.priceCents)}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={addingToCart.has(product.id)}
                      className={`rounded-full border-2 px-4 py-2 text-xs font-semibold transition ${
                        addingToCart.has(product.id)
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-neutral-300 text-neutral-800 hover:border-blue-500 hover:bg-blue-50"
                      }`}
                    >
                      {addingToCart.has(product.id) ? (
                        <span className="flex items-center gap-2">
                          <Check className="h-4 w-4" />
                          Added
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <ShoppingBag className="h-4 w-4" />
                          Add to Cart
                        </span>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center py-12">
              <p className="text-neutral-600">Loading products...</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-emerald-600 py-16">
        <div className="mx-auto max-w-4xl px-6 text-center text-white">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to Start Your Project?</h2>
          <p className="mt-4 text-lg opacity-90">
            Contact our sales team for custom quotes, samples, and expert consultation.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-600 transition hover:bg-neutral-100"
            >
              Get a Quote
            </Link>
            <Link
              href="/about"
              className="rounded-full border-2 border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
