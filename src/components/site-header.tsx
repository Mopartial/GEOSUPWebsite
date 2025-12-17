"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import {
  ShoppingCart,
  User,
  Home,
  Info,
  Phone,
  Settings,
  ChevronDown,
  Menu,
  X,
  Package,
  LogOut,
  Shield
} from "lucide-react";

type User = {
  id: string;
  email: string | null;
  name: string | null;
} | null;

export default function SiteHeader() {
  const [user, setUser] = useState<User>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { cart, setCartSidebarOpen } = useCart();
  const cartItemCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);

  const fetchUser = () => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setDropdownOpen(false);
      // Refresh the page to update all components
      window.location.reload();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  useEffect(() => {
    fetchUser();

    // Listen for login events
    const handleLogin = () => fetchUser();
    window.addEventListener('userLogin', handleLogin);

    return () => {
      window.removeEventListener('userLogin', handleLogin);
    };
  }, []);

  const isAdmin =
    process.env.NEXT_PUBLIC_ADMIN_EMAIL &&
    user?.email?.toLowerCase() === process.env.NEXT_PUBLIC_ADMIN_EMAIL.toLowerCase();

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200/60 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo-jiamei.svg" alt="Jiamei Glass" width={150} height={32} />
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-neutral-600">
          <Link href="/" className="flex items-center gap-2 hover:text-black transition-colors">
            <Home className="h-4 w-4" />
            Home
          </Link>
          <Link href="/about" className="flex items-center gap-2 hover:text-black transition-colors">
            <Info className="h-4 w-4" />
            About
          </Link>
          <Link href="/contact" className="flex items-center gap-2 hover:text-black transition-colors">
            <Phone className="h-4 w-4" />
            Contact
          </Link>
          <button
            onClick={() => setCartSidebarOpen(true)}
            className="relative flex items-center gap-2 hover:text-black transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden sm:inline">Cart</span>
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white">
                {cartItemCount}
              </span>
            )}
          </button>
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-white hover:bg-neutral-900"
              >
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Hi, {user.name ?? "shopper"}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
              </button>
              {dropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setDropdownOpen(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-lg border border-neutral-200 bg-white py-2 shadow-lg">
                    <Link
                      href="/account"
                      className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-neutral-50 hover:text-black"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <Package className="h-4 w-4" />
                      Orders & Account
                    </Link>
                    <Link
                      href="/checkout"
                      className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-neutral-50 hover:text-black"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <ShoppingCart className="h-4 w-4" />
                      Checkout
                    </Link>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-neutral-50 hover:text-black"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <Shield className="h-4 w-4" />
                        Admin Panel
                      </Link>
                    )}
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-2 text-sm w-full text-left hover:bg-neutral-50 hover:text-black"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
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

