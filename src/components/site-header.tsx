import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";

export default async function SiteHeader() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200/60 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo-jiamei.svg" alt="Jiamei Glass" width={150} height={32} />
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-neutral-600">
          <Link href="/" className="hover:text-black">
            Home
          </Link>
          <Link href="/about" className="hover:text-black">
            About
          </Link>
          <Link href="/checkout" className="hover:text-black">
            Checkout
          </Link>
          {process.env.NEXT_PUBLIC_ADMIN_EMAIL &&
            user?.email?.toLowerCase() ===
              process.env.NEXT_PUBLIC_ADMIN_EMAIL.toLowerCase() && (
              <Link href="/admin" className="hover:text-black">
                Admin
              </Link>
            )}
          <Link href="/account" className="hover:text-black">
            Account
          </Link>
          {user ? (
            <Link
              href="/account"
              className="rounded-full bg-black px-4 py-2 text-white hover:bg-neutral-900"
            >
              Hi, {user.name ?? "shopper"}
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-full border border-neutral-200 px-4 py-2 transition hover:border-neutral-400 hover:text-black"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}

