import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((p) => (p.id || p._id) === (product.id || product._id));
      if (existing) {
        return prev.map((p) =>
          (p.id || p._id) === (product.id || product._id) ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((p) => (p.id || p._id) !== id));
  };

  const increase = (id) => {
    setCartItems((prev) =>
      prev.map((p) =>
        (p.id || p._id) === id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  };

  const decrease = (id) => {
    setCartItems((prev) =>
      prev.map((p) =>
        (p.id || p._id) === id ? { ...p, quantity: p.quantity > 1 ? p.quantity - 1 : 1 } : p
      )
    );
  };

  const clearCart = () => setCartItems([]);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, increase, decrease, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
