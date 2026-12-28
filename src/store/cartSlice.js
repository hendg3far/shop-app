import { createSlice } from "@reduxjs/toolkit";
import { getCart, getUser } from "../utils/storage";
import { getFinalPrice } from "../utils/getFinalPrice";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: getCart(getUser()?.id) },
  reducers: {
    addItem(state, action) {
      const { id, title, price, discountPercentage, thumbnail, stock } =
        action.payload;
      const existing = state.items.find((i) => i.id === id);

      if (existing) {
        if (existing.quantity < existing.stock) existing.quantity += 1;
      } else if (stock > 0) {
        state.items.push({
          id,
          title,
          price,
          discountPercentage,
          thumbnail,
          stock,
          quantity: 1,
        });
      }
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (!item) return;

      item.quantity = Math.max(1, Math.min(quantity, item.stock));
    },
    clearCart(state) {
      state.items = [];
    },
    replaceCart(state, action) {
      state.items = action.payload;
    },
  },
});

export const { addItem, removeItem, updateQuantity, clearCart, replaceCart } =
  cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (sum, i) =>
      sum + Number(getFinalPrice(i.price, i.discountPercentage)) * i.quantity,
    0,
  );

export default cartSlice.reducer;
