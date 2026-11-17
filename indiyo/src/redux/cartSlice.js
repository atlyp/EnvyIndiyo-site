import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // { id, size, qty }
  open: false,
};

const keyOf = (i) => `${i.id}::${i.size ?? ""}`;

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, { payload }) => {
      const existing = state.items.find((i) => keyOf(i) === keyOf(payload));
      if (existing) existing.qty += 1;
      else state.items.push({ id: payload.id, size: payload.size ?? null, qty: 1 });
      state.open = true;
    },
    setQty: (state, { payload }) => {
      const item = state.items.find((i) => keyOf(i) === keyOf(payload));
      if (!item) return;
      item.qty = Math.max(0, payload.qty);
      if (item.qty === 0) state.items = state.items.filter((i) => i !== item);
    },
    removeItem: (state, { payload }) => {
      state.items = state.items.filter((i) => keyOf(i) !== keyOf(payload));
    },
    openCart: (state) => {
      state.open = true;
    },
    closeCart: (state) => {
      state.open = false;
    },
  },
});

export const { addItem, setQty, removeItem, openCart, closeCart } = cartSlice.actions;
export const selectCartCount = (s) => s.cart.items.reduce((n, i) => n + i.qty, 0);
export default cartSlice.reducer;
