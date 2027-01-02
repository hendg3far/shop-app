import { configureStore } from "@reduxjs/toolkit";
import { syncCart } from "../api/cartApi";
import { setCart } from "../utils/storage";
import authReducer from "./authSlice";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: { cart: cartReducer, auth: authReducer },
});

let prevItems = store.getState().cart.items;
let timer;

store.subscribe(() => {
  const { cart, auth } = store.getState();
  if (cart.items === prevItems) return;
  prevItems = cart.items;

  const userId = auth.user?.id;
  setCart(cart.items, userId);

  clearTimeout(timer);
  if (!userId) return;

  timer = setTimeout(() => {
    syncCart(userId, cart.items).catch(console.error);
  }, 600);
});
