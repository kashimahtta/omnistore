import { useEffect, useState } from "react";
import { CartContext } from "./cartContext";

const CART_STORAGE_KEY = "omnistore-cart";

function readStoredCart() {
  try {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCart) {
      return [];
    }

    const cart = JSON.parse(storedCart);
    return Array.isArray(cart)
      ? cart.filter(
          (item) =>
            Number.isInteger(item.id) &&
            typeof item.title === "string" &&
            Number.isFinite(item.price) &&
            Number.isInteger(item.qty) &&
            item.qty > 0,
        )
      : [];
  } catch (error) {
    console.warn("Unable to read the saved cart.", error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readStoredCart);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }

      return [
        ...currentCart,
        { id: product.id, title: product.title, price: product.price, qty: 1 },
      ];
    });
  }

  function updateQuantity(id, change) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + change } : item,
        )
        .filter((item) => item.qty > 0),
    );
  }

  function removeFromCart(id) {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const itemCount = cart.reduce((total, item) => total + item.qty, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        itemCount,
        cartTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
