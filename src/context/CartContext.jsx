/* eslint-disable react-refresh/only-export-components */
import { createContext, useEffect, useState } from "react";

// Shares cart data with every component. CartProvider wraps <App /> in main.jsx.
export const CartContextProvider = createContext();

const STORAGE_KEY = "cart";

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function CartProvider({ children }) {
  const [cart, setCart] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // Add a product; if it is already in the cart, increase its quantity.
  function addCart(product, qty = 1) {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: (p.quantity ?? 1) + qty } : p
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }

  function increaseQty(id) {
    setCart((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: (p.quantity ?? 1) + 1 } : p))
    );
  }

  function decreaseQty(id) {
    setCart((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(1, (p.quantity ?? 1) - 1) } : p
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  const totalItems = cart.reduce((sum, p) => sum + (p.quantity ?? 1), 0);
  const subtotal = cart.reduce((sum, p) => sum + p.price * (p.quantity ?? 1), 0);

  return (
    <CartContextProvider.Provider
      value={{ cart, addCart, removeFromCart, increaseQty, decreaseQty, clearCart, totalItems, subtotal }}
    >
      {children}
    </CartContextProvider.Provider>
  );
}

export default CartProvider;
