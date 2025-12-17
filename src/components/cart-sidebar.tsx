"use client";

import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export default function CartSidebar() {
  const {
    cart,
    cartTotal,
    updateQuantity,
    clearCart,
    cartSidebarOpen,
    setCartSidebarOpen,
  } = useCart();

  const items = Object.values(cart);
  const cartItemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!cartSidebarOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/50"
        onClick={() => setCartSidebarOpen(false)}
      />

      {/* Sidebar */}
      <div className="fixed left-0 top-0 z-50 h-full w-full max-w-md bg-white shadow-2xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
            <div>
              <h2 className="text-lg font-semibold">Your Cart ({cartItemCount})</h2>
              {cartItemCount > 0 && (
                <p className="text-sm text-neutral-600">Total: {formatPrice(cartTotal)}</p>
              )}
            </div>
            <button
              onClick={() => setCartSidebarOpen(false)}
              className="text-neutral-500 hover:text-neutral-700"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="flex h-full items-center justify-center text-center">
                <div>
                  <svg className="mx-auto h-12 w-12 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  <p className="mt-4 text-neutral-500">Your cart is empty</p>
                  <button
                    onClick={() => setCartSidebarOpen(false)}
                    className="mt-4 text-sm text-rose-600 hover:text-rose-700"
                  >
                    Continue shopping
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-4 border-b border-neutral-100 pb-4">
                    <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-neutral-100">
                      {product.imageUrl ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-neutral-400 text-xs">
                          No image
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-neutral-900 truncate">
                        {product.name}
                      </h3>
                      <p className="text-sm text-neutral-500 mt-1">
                        {formatPrice(product.priceCents)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center border border-neutral-200 rounded">
                          <button
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            className="px-2 py-1 text-neutral-600 hover:text-neutral-800"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 text-sm border-x border-neutral-200">
                            {quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            className="px-2 py-1 text-neutral-600 hover:text-neutral-800"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => updateQuantity(product.id, 0)}
                          className="text-xs text-red-600 hover:text-red-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-neutral-900">
                        {formatPrice(product.priceCents * quantity)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-neutral-200 px-6 py-4">
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-lg font-semibold">{formatPrice(cartTotal)}</span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setCartSidebarOpen(false)}
                className="block w-full rounded-lg bg-black px-4 py-3 text-center text-sm font-semibold text-white hover:bg-neutral-800"
              >
                Proceed to Checkout
              </Link>
              <button
                onClick={() => {
                  clearCart();
                  setCartSidebarOpen(false);
                }}
                className="mt-2 block w-full text-sm text-neutral-600 hover:text-neutral-800 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
