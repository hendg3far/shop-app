import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem, selectCartItems } from "../../store/cartSlice";
import { notifySuccess } from "../../utils/notify";

export default function AddToCartButton({ product, className = "" }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const item = useSelector(selectCartItems).find((i) => i.id === product.id);

  const soldOut = product.stock < 1;
  const maxReached = item && item.quantity >= item.stock;

  function handleAdd() {
    setLoading(true);

    setTimeout(() => {
      dispatch(addItem(product));
      setLoading(false);
      notifySuccess(`${product.title} added to cart`, `cart-${product.id}`);
    }, 500);
  }

  return (
    <button
      type="button"
      disabled={soldOut || maxReached || loading}
      onClick={handleAdd}
      aria-busy={loading}
      className={`flex w-full items-center justify-center rounded-full bg-violet px-6 py-3 text-xs font-bold uppercase text-white transition-all duration-300 hover:bg-pink disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {loading ? (
        <span
          aria-label="Adding"
          className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
        />
      ) : soldOut ? (
        "Sold out"
      ) : (
        "Add to cart"
      )}
    </button>
  );
}
