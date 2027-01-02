import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  clearCart,
  selectCartCount,
  selectCartTotal,
} from "../../store/cartSlice";

export default function CartSummary() {
  const dispatch = useDispatch();
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);

  return (
    <aside className="h-fit rounded-3xl bg-white p-6">
      <h2 className="text-xl font-extrabold text-heading">Order Summary</h2>
      <p className="mt-4 flex justify-between text-gray-600">
        <span>Items</span> <span>{count}</span>
      </p>
      <p className="mt-2 flex justify-between border-t border-border pt-4 text-lg font-bold">
        <span>Total</span> <span>${total.toFixed(2)}</span>
      </p>

      <Link
        to="/checkout"
        className="mt-6 block w-full rounded-full bg-pink py-3 text-center font-bold text-white"
      >
        Checkout
      </Link>
      <button
        type="button"
        onClick={() => dispatch(clearCart())}
        className="mt-3 w-full text-sm text-gray-500"
      >
        Clear cart
      </button>
    </aside>
  );
}
