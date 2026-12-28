import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import authReducer from "./authSlice";
import { setCart } from "../utils/storage";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    auth: authReducer,
  },
});

let prevItems = store.getState().cart.items;

store.subscribe(() => {
  const { cart, auth } = store.getState();

  if (cart.items !== prevItems) {
    prevItems = cart.items;
    setCart(cart.items, auth.user?.id);
  }
});
