import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import * as cartApi from "../services/cartApi";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!user) {
      setItems([]);
      return;
    }
    cartApi.getCart().then((response) => setItems(response.data)).catch(() => setItems([]));
  }, [user]);

  async function add(id) {
    await cartApi.addToCart(id);
    const response = await cartApi.getCart();
    setItems(response.data);
  }

  async function remove(id) {
    await cartApi.removeFromCart(id);
    setItems((current) => current.filter((item) => item._id !== id));
  }

  async function clear() {
    await cartApi.clearCart();
    setItems([]);
  }

  return <CartContext.Provider value={{ items, add, remove, clear }}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
