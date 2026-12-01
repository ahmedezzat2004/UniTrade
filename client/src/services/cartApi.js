import api from "./api";
export const getCart = () => api.get("/cart");
export const addToCart = (id) => api.post(`/cart/${id}`);
export const removeFromCart = (id) => api.delete(`/cart/${id}`);
export const clearCart = () => api.delete("/cart");
