"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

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

type CartContextType = {
  cart: Record<string, CartItem>;
  cartTotal: number;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartSidebarOpen: boolean;
  setCartSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  addingToCart: Set<string>;
  setAddingToCart: React.Dispatch<React.SetStateAction<Set<string>>>;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartSidebarOpen, setCartSidebarOpen] = useState(false);
  const [addingToCart, setAddingToCart] = useState<Set<string>>(new Set());

  // Initialize cart from localStorage
  const [cart, setCart] = useState<Record<string, CartItem>>(() => {
    if (typeof window === "undefined") return {};
    const savedCart = localStorage.getItem("jiamei-cart");
    if (savedCart) {
      try {
        return JSON.parse(savedCart);
      } catch (error) {
        console.error("Failed to parse saved cart:", error);
        return {};
      }
    }
    return {};
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("jiamei-cart", JSON.stringify(cart));
  }, [cart]);

  const cartCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = Object.values(cart).reduce(
    (sum, item) => sum + item.product.priceCents * item.quantity,
    0
  );

  const addToCart = (product: Product) => {
    // Add animation effect
    setAddingToCart(prev => new Set([...prev, product.id]));

    setTimeout(() => {
      setAddingToCart(prev => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 600);

    // Add to cart
    setCart(prev => {
      const existing = prev[product.id];
      const nextQty = (existing?.quantity ?? 0) + 1;
      return {
        ...prev,
        [product.id]: { product, quantity: nextQty },
      };
    });

    // Open cart sidebar
    setCartSidebarOpen(true);
  };

  const updateQuantity = (productId: string, quantity: number) => {
    setCart(prev => {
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

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  };

  const clearCart = () => {
    setCart({});
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        cartTotal,
        addToCart,
        updateQuantity,
        clearCart,
        cartSidebarOpen,
        setCartSidebarOpen,
        addingToCart,
        setAddingToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
