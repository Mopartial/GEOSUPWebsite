import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteHeader from "@/components/site-header";
import CartSidebar from "@/components/cart-sidebar";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GEOSUP",
  description:
    "",
  icons: {
    icon: "/favicon.png", // tab icon
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white antialiased text-neutral-900`}
      >
        <CartProvider>
          <SiteHeader />
        {children}
          <CartSidebar />
        </CartProvider>
        <footer className="border-t border-neutral-200 bg-white">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-xs text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
            <p>
              Geosup  — <span className="italic">Navigate the Future</span>.
            </p>
            <p className="space-x-4">
              <span>info@geosup.ir</span>
              <span>·</span>
              <span>+98 (21) 88008837</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
