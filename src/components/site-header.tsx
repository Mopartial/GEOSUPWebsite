"use client";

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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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
    <header className="sticky top-0 z-20 border-b border-neutral-600/60 bg-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link href="/" className="flex items-center gap-0 flex-shrink-0">
          <span className="font-bold text-lg sm:text-xl" style={{
            background: 'linear-gradient(90deg, #1a365d 0%, #2b6cb0 30%, #3182ce 70%, #2c5282 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>Hori</span>
          <svg
            width="80"
            height="36"
            viewBox="0 0 80 36"
            className="h-6 w-auto sm:h-8 sm:w-[80px]"
            aria-labelledby="horizon-title"
          >
            <title id="horizon-title">Horizon</title>
            <defs>
              <linearGradient id="horizonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1a365d"/>
                <stop offset="30%" stopColor="#2b6cb0"/>
                <stop offset="70%" stopColor="#3182ce"/>
                <stop offset="100%" stopColor="#2c5282"/>
              </linearGradient>
            </defs>

            {/* Z */}
            <path d="M4 6 L12 6 L4 30 L12 30" stroke="url(#horizonGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            <path d="M6 18 L10 18" stroke="url(#horizonGradient)" strokeWidth="3" strokeLinecap="round"/>

            {/* O */}
            <ellipse cx="24" cy="18" rx="6" ry="6" stroke="url(#horizonGradient)" strokeWidth="3" fill="none"/>

            {/* N */}
            <path d="M36 6 L36 30 M36 6 L46 30 M46 6 L46 30" stroke="url(#horizonGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-6 text-sm font-medium text-neutral-600">
          <Link href="/" className="flex items-center gap-2 hover:text-black transition-colors">
            <Home className="h-4 w-4" />
            <span className="hidden lg:inline">Home</span>
          </Link>
          <Link href="/about" className="flex items-center gap-2 hover:text-black transition-colors">
            <Info className="h-4 w-4" />
            <span className="hidden lg:inline">About</span>
          </Link>
          <Link href="/contact" className="flex items-center gap-2 hover:text-black transition-colors">
            <Phone className="h-4 w-4" />
            <span className="hidden lg:inline">Contact</span>
          </Link>
          <button
            onClick={() => setCartSidebarOpen(true)}
            className="relative flex items-center gap-2 hover:text-black transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="hidden lg:inline">Cart</span>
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
                className="flex items-center gap-2 rounded-full bg-black px-3 py-2 text-white hover:bg-neutral-900 text-sm"
              >
                <User className="h-4 w-4" />
                <span className="hidden lg:inline">Hi, {user.name ?? "shopper"}</span>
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
              className="rounded-full border border-neutral-200 px-3 py-2 text-sm transition hover:border-neutral-400 hover:text-black"
            >
              <span className="hidden lg:inline">Login</span>
              <User className="h-4 w-4 lg:hidden" />
            </Link>
          )}
        </nav>

        {/* Mobile Navigation */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setCartSidebarOpen(true)}
            className="relative flex items-center justify-center p-2 text-black hover:text-black transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-xs font-bold text-white">
                {cartItemCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center justify-center p-2 text-black hover:text-black transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <nav className="mx-auto max-w-6xl px-4 py-4 space-y-2">
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Home className="h-4 w-4" />
              Home
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Info className="h-4 w-4" />
              About
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Phone className="h-4 w-4" />
              Contact
            </Link>
            {user ? (
              <>
                <Link
                  href="/account"
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Package className="h-4 w-4" />
                  Orders & Account
                </Link>
                <Link
                  href="/checkout"
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Checkout
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Shield className="h-4 w-4" />
                    Admin Panel
                  </Link>
                )}
                <hr className="my-2" />
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors w-full text-left"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
                <div className="px-4 py-2 text-xs text-neutral-500">
                  Hi, {user.name ?? user.email ?? "shopper"}
                </div>
              </>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <User className="h-4 w-4" />
                Login / Register
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}

