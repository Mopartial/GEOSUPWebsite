import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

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
    name: "Minimalist Hoodie",
    description: "Soft cotton with a clean, everyday silhouette.",
    priceCents: 6900,
    imageUrl:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "demo-2",
    name: "Everyday Sneakers",
    description: "Lightweight, breathable, and made for daily wear.",
    priceCents: 8400,
    imageUrl:
      "https://images.unsplash.com/photo-1528701800489-20be9ee1e0e2?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "demo-3",
    name: "Work Tote",
    description: "Durable canvas tote with padded laptop sleeve.",
    priceCents: 9800,
    imageUrl:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "demo-4",
    name: "Studio Desk Lamp",
    description: "Matte finish, warm LED, and flexible arm.",
    priceCents: 5200,
    imageUrl:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=800&q=80&auto=format&fit=crop",
  },
];

async function loadProducts(): Promise<ProductCard[]> {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      take: 6,
    });
    return products.length ? products : fallbackProducts;
  } catch {
    return fallbackProducts;
  }
}

export default async function Home() {
  const [products, user] = await Promise.all([loadProducts(), getCurrentUser()]);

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
                className="rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Browse catalog
              </Link>
              <Link
                href={user ? "/account" : "/login"}
                className="rounded-full border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-800 transition hover:border-neutral-500"
              >
                {user ? "My orders" : "Login / Register"}
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-transparent px-5 py-3 text-sm font-semibold text-sky-700 underline-offset-4 hover:underline"
              >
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
                    <button className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-semibold text-neutral-800 transition hover:border-neutral-500">
                      Add to cart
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

