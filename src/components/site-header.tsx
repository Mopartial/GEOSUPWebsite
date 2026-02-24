"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  User,
  Home,
  Puzzle,
  Building2,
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
  const pathname = usePathname();
  const [user, setUser] = useState<User>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<"solutions" | "company" | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSolutionOpen, setMobileSolutionOpen] = useState(false);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const megaMenuCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
      window.location.reload();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const clearMegaMenuCloseTimer = () => {
    if (megaMenuCloseTimerRef.current) {
      clearTimeout(megaMenuCloseTimerRef.current);
      megaMenuCloseTimerRef.current = null;
    }
  };

  const openMegaMenu = (menu: "solutions" | "company" | null) => {
    clearMegaMenuCloseTimer();
    setActiveMegaMenu(menu);
  };

  const scheduleMegaMenuClose = () => {
    clearMegaMenuCloseTimer();
    megaMenuCloseTimerRef.current = setTimeout(() => {
      setActiveMegaMenu(null);
      megaMenuCloseTimerRef.current = null;
    }, 200);
  };

  useEffect(() => {
    fetchUser();

    const handleLogin = () => fetchUser();
    window.addEventListener('userLogin', handleLogin);

    return () => {
      window.removeEventListener('userLogin', handleLogin);
      clearMegaMenuCloseTimer();
    };
  }, []);

  const isAdmin =
    process.env.NEXT_PUBLIC_ADMIN_EMAIL &&
    user?.email?.toLowerCase() === process.env.NEXT_PUBLIC_ADMIN_EMAIL.toLowerCase();

  const isDropdownItemActive = (href: string) => pathname === href;
  const desktopDropdownItemClass = (href: string) =>
    `block rounded-lg px-3 py-2 transition-colors ${isDropdownItemActive(href) ? "bg-blue-50" : "hover:bg-neutral-50"}`;
  const desktopDropdownTitleClass = (href: string) =>
    `text-sm font-medium ${isDropdownItemActive(href) ? "text-blue-600" : "text-neutral-900"}`;
  const desktopDropdownDescriptionClass = (href: string) =>
    `mt-0.5 text-xs ${isDropdownItemActive(href) ? "text-blue-500" : "text-neutral-500"}`;
  const mobileDropdownItemClass = (href: string) =>
    `block rounded-md px-4 py-2 text-sm transition-colors ${
      isDropdownItemActive(href) ? "bg-blue-50 text-blue-600" : "text-neutral-600 hover:bg-neutral-50 hover:text-blue-600"
    }`;

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-600/60 bg-white backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0 flex-shrink-0">
          <img
            src="/logo.jpg"
            alt="My Logo"
            className="h-12 w-auto"
          />
        </Link>
        
        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-neutral-600"
          onMouseLeave={scheduleMegaMenuClose}
        >
          <Link
            href="/"
            onMouseEnter={() => openMegaMenu(null)}
            className="flex items-center gap-2 hover:text-black transition-colors"
          >
            <Home className="h-4 w-4" />
            <span className="hidden lg:inline">Home</span>
          </Link>
          <Link
            href="/solution"
            onMouseEnter={() => openMegaMenu("solutions")}
            className={`flex items-center gap-2 transition-colors ${activeMegaMenu === "solutions" ? "text-blue-600" : "hover:text-blue-600"}`}
          >
            <Puzzle className="h-4 w-4" />
            <span className="hidden lg:inline">Solutions</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${activeMegaMenu === "solutions" ? "rotate-180" : ""}`} />
          </Link>
          <Link
            href="/about"
            onMouseEnter={() => openMegaMenu("company")}
            className={`flex items-center gap-2 transition-colors ${activeMegaMenu === "company" ? "text-blue-600" : "hover:text-blue-600"}`}
          >
            <Building2 className="h-4 w-4" />
            <span className="hidden lg:inline">Company</span>
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${activeMegaMenu === "company" ? "rotate-180" : ""}`} />
          </Link>
          <Link
            href="/contact"
            onMouseEnter={() => openMegaMenu(null)}
            className="flex items-center gap-2 hover:text-black transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden lg:inline">Contact</span>
          </Link>
          {user ? (
            <div className="relative" onMouseEnter={() => openMegaMenu(null)}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-full bg-black px-3 py-2 text-white hover:bg-neutral-900 text-sm"
              >
                <User className="h-4 w-4" />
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
          ) : null}
        </nav>

        {/* Mobile Navigation */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => {
              const nextOpen = !mobileMenuOpen;
              setMobileMenuOpen(nextOpen);
              if (!nextOpen) {
                setMobileSolutionOpen(false);
                setMobileCompanyOpen(false);
              }
            }}
            className="flex items-center justify-center rounded-lg p-2 text-black transition-all duration-200 hover:bg-neutral-100 active:scale-95"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 transition-transform duration-200" />
            ) : (
              <Menu className="h-5 w-5 transition-transform duration-200" />
            )}
          </button>
        </div>
      </div>
      <div
        onMouseEnter={clearMegaMenuCloseTimer}
        onMouseLeave={scheduleMegaMenuClose}
        className={`absolute left-0 right-0 top-full z-30 hidden md:block transition-all duration-200 ${activeMegaMenu ? "pointer-events-auto opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-1"}`}
      >
        <div className="w-full border-y border-neutral-200 bg-white shadow-[0_18px_40px_-22px_rgba(0,0,0,0.35)]">
          <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6">
            {activeMegaMenu === "solutions" ? (
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Platform</p>
                  <div className="space-y-1">
                    <Link href="/solution/feature-1" className={desktopDropdownItemClass("/solution/feature-1")}>
                      <p className={desktopDropdownTitleClass("/solution/feature-1")}>Core Features</p>
                      <p className={desktopDropdownDescriptionClass("/solution/feature-1")}>Key capabilities to run daily operations.</p>
                    </Link>
                    <Link href="/solution/feature-2" className={desktopDropdownItemClass("/solution/feature-2")}>
                      <p className={desktopDropdownTitleClass("/solution/feature-2")}>Automation</p>
                      <p className={desktopDropdownDescriptionClass("/solution/feature-2")}>Automate routine workflows and approvals.</p>
                    </Link>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Use Cases</p>
                  <div className="space-y-1">
                    <Link href="/solution/feature-3" className={desktopDropdownItemClass("/solution/feature-3")}>
                      <p className={desktopDropdownTitleClass("/solution/feature-3")}>Industry Solutions</p>
                      <p className={desktopDropdownDescriptionClass("/solution/feature-3")}>Prebuilt setups tailored for specific sectors.</p>
                    </Link>
                    <Link href="/solution/demo" className={desktopDropdownItemClass("/solution/demo")}>
                      <p className={desktopDropdownTitleClass("/solution/demo")}>Request Demo</p>
                      <p className={desktopDropdownDescriptionClass("/solution/demo")}>Explore the product with a guided walkthrough.</p>
                    </Link>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Resources</p>
                  <div className="space-y-1">
                    <Link href="/solution/pricing" className={desktopDropdownItemClass("/solution/pricing")}>
                      <p className={desktopDropdownTitleClass("/solution/pricing")}>Pricing</p>
                      <p className={desktopDropdownDescriptionClass("/solution/pricing")}>Plans built for small teams to enterprises.</p>
                    </Link>
                    <Link href="/solution/docs" className={desktopDropdownItemClass("/solution/docs")}>
                      <p className={desktopDropdownTitleClass("/solution/docs")}>Documentation</p>
                      <p className={desktopDropdownDescriptionClass("/solution/docs")}>Guides and references for setup and usage.</p>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">About Us</p>
                  <div className="space-y-1">
                    <Link href="/about" className={desktopDropdownItemClass("/about")}>
                      <p className={desktopDropdownTitleClass("/about")}>Who we are</p>
                      <p className={desktopDropdownDescriptionClass("/about")}>Exploring Knowledge Shaping the Future</p>
                    </Link>
                    <Link href="/about/team" className={desktopDropdownItemClass("/about/team")}>
                      <p className={desktopDropdownTitleClass("/about/team")}>What we do</p>
                      <p className={desktopDropdownDescriptionClass("/about/team")}>Meet the people building and supporting the product.</p>
                    </Link>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">Company</p>
                  <div className="space-y-1">
                    <Link href="/about/careers" className={desktopDropdownItemClass("/about/careers")}>
                      <p className={desktopDropdownTitleClass("/about/careers")}>Careers</p>
                      <p className={desktopDropdownDescriptionClass("/about/careers")}>Join us and help build the next chapter.</p>
                    </Link>
                    <Link href="/contact" className={desktopDropdownItemClass("/contact")}>
                      <p className={desktopDropdownTitleClass("/contact")}>Contact</p>
                      <p className={desktopDropdownDescriptionClass("/contact")}>Talk to our team for support or partnerships.</p>
                    </Link>
                  </div>
                </div>
                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-500">News</p>
                  <div className="space-y-1">
                    <Link href="/about/press" className={desktopDropdownItemClass("/about/press")}>
                      <p className={desktopDropdownTitleClass("/about/press")}>Press</p>
                      <p className={desktopDropdownDescriptionClass("/about/press")}>Latest announcements and brand updates.</p>
                    </Link>
                    <Link href="/about/partners" className={desktopDropdownItemClass("/about/partners")}>
                      <p className={desktopDropdownTitleClass("/about/partners")}>Partners</p>
                      <p className={desktopDropdownDescriptionClass("/about/partners")}>Explore integrations and partner programs.</p>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        aria-hidden={!mobileMenuOpen}
        className={`md:hidden grid will-change-[grid-template-rows,opacity,transform] transition-[grid-template-rows,opacity,transform] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileMenuOpen ? "grid-rows-[1fr] opacity-100 translate-y-0" : "pointer-events-none grid-rows-[0fr] opacity-0 -translate-y-2"
        }`}
      >
        <div className="overflow-hidden border-t border-neutral-200 bg-white shadow-[0_16px_35px_-24px_rgba(0,0,0,0.35)]">
        <nav
          className={`mx-auto max-w-6xl space-y-2 px-4 py-4 transition-[opacity,transform] duration-[360ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
          }`}
        >
            <Link
              href="/"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-neutral-600 hover:text-black hover:bg-neutral-50 rounded-lg transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Home className="h-4 w-4" />
              Home
            </Link>
            <div className="rounded-lg">
              <button
                onClick={() => setMobileSolutionOpen(!mobileSolutionOpen)}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-neutral-600 transition-all duration-200 hover:bg-neutral-50 hover:text-blue-600 active:scale-[0.99]"
              >
                <Puzzle className="h-4 w-4" />
                <span>Solutions</span>
                <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${mobileSolutionOpen ? "rotate-180" : ""}`} />
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity,margin] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileSolutionOpen ? "mt-1 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    className={`space-y-1 px-2 pb-2 transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      mobileSolutionOpen ? "translate-y-0" : "-translate-y-1"
                    }`}
                  >
                  <Link
                    href="/solution/feature-1"
                    className={mobileDropdownItemClass("/solution/feature-1")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Feature One
                  </Link>
                  <Link
                    href="/solution/feature-2"
                    className={mobileDropdownItemClass("/solution/feature-2")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Feature Two
                  </Link>
                  <Link
                    href="/solution/feature-3"
                    className={mobileDropdownItemClass("/solution/feature-3")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Feature Three
                  </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-lg">
              <button
                onClick={() => setMobileCompanyOpen(!mobileCompanyOpen)}
                className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-neutral-600 transition-all duration-200 hover:bg-neutral-50 hover:text-blue-600 active:scale-[0.99]"
              >
                <Building2 className="h-4 w-4" />
                <span>Company</span>
                <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${mobileCompanyOpen ? "rotate-180" : ""}`} />
              </button>
              <div
                className={`grid transition-[grid-template-rows,opacity,margin] duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileCompanyOpen ? "mt-1 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    className={`space-y-1 px-2 pb-2 transition-transform duration-[320ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      mobileCompanyOpen ? "translate-y-0" : "-translate-y-1"
                    }`}
                  >
                  <Link
                    href="/about"
                    className={mobileDropdownItemClass("/about")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Our Story
                  </Link>
                  <Link
                    href="/about/team"
                    className={mobileDropdownItemClass("/about/team")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Team
                  </Link>
                  <Link
                    href="/about/careers"
                    className={mobileDropdownItemClass("/about/careers")}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Careers
                  </Link>
                  </div>
                </div>
              </div>
            </div>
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
      </div>
    </header>
  );
}
