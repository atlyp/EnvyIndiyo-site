import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const STORAGE_KEY = "indiyo-cart";

const loadCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { cart: { items: JSON.parse(raw), open: false } } : undefined;
  } catch {
    return undefined;
  }
};

export const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: loadCart(),
});

store.subscribe(() => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store.getState().cart.items));
  } catch {
    /* storage unavailable — cart just won't persist */
  }
});
