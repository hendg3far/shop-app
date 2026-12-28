import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeItem, updateQuantity } from "../../store/cartSlice";
import ProductPrice from "../products/ProductPrice";

const qtyButton =
  "h-9 w-9 rounded-full border border-border font-bold disabled:opacity-40";

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const { id, title, thumbnail, price, discountPercentage, quantity, stock } =
    item;

  const change = (value) => dispatch(updateQuantity({ id, quantity: value }));

  return (
    <li className="flex gap-4 py-5">
      <img
        src={thumbnail}
        alt={title}
        className="h-24 w-24 shrink-0 object-contain"
      />

      <div className="min-w-0 flex-1">
        <Link
          to={`/products/${id}`}
          className="font-bold text-heading hover:text-pink"
        >
          {title}
        </Link>
        <ProductPrice price={price} discountPercentage={discountPercentage} />

        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            aria-label="Decrease"
            className={qtyButton}
            disabled={quantity <= 1}
            onClick={() => change(quantity - 1)}
          >
            −
          </button>
          <span>{quantity}</span>
          <button
            type="button"
            aria-label="Increase"
            className={qtyButton}
            disabled={quantity >= stock}
            onClick={() => change(quantity + 1)}
          >
            +
          </button>

          <button
            type="button"
            onClick={() => dispatch(removeItem(id))}
            className="ms-auto text-sm text-pink"
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
