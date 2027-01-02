import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  clearCart,
  selectCartItems,
  selectCartTotal,
} from "../store/cartSlice";
import { getFinalPrice } from "../utils/getFinalPrice";

const inputClass =
  "w-full rounded-full border border-border px-5 py-3 outline-none focus:border-pink";
const buttonClass =
  "inline-block rounded-full bg-pink px-8 py-3 font-bold text-white disabled:opacity-60";

const fields = [
  { name: "name", placeholder: "Full name", autoComplete: "name" },
  {
    name: "phone",
    placeholder: "Phone (01xxxxxxxxx)",
    autoComplete: "tel",
    type: "tel",
    pattern: "01[0125][0-9]{8}",
    title: "Enter an 11-digit Egyptian mobile number",
  },
  { name: "city", placeholder: "City", autoComplete: "address-level2" },
  {
    name: "address",
    placeholder: "Street, building, apartment",
    autoComplete: "street-address",
  },
];

export default function Checkout() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const user = useSelector((state) => state.auth.user);

  const [form, setForm] = useState({
    name: user ? `${user.firstName} ${user.lastName}` : "",
    phone: "",
    city: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    // Fake request
    setTimeout(() => {
      setOrderId(Date.now().toString().slice(-6));
      dispatch(clearCart());
      setLoading(false);
    }, 800);
  }

  if (orderId) {
    return (
      <div className="px-5 py-20 text-center font-nunito">
        <h1 className="text-3xl font-extrabold text-heading">Order placed ✓</h1>
        <p className="mt-3 text-gray-600">
          Order #{orderId}. You will pay in cash on delivery.
        </p>
        <Link to="/products" className={`mt-6 ${buttonClass}`}>
          Continue shopping
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="px-5 py-20 text-center">
        <p className="mb-5 text-gray-500">Your cart is empty</p>
        <Link to="/products" className={buttonClass}>
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-[#f7f7f7] py-10 font-nunito">
      <form
        onSubmit={handleSubmit}
        className="container mx-auto grid gap-6 px-5 md:px-8 lg:grid-cols-[1fr_380px]"
      >
        <div className="space-y-4 rounded-3xl bg-white p-6">
          <h1 className="text-2xl font-extrabold text-heading">
            Delivery details
          </h1>

          {fields.map((field) => (
            <input
              key={field.name}
              {...field}
              required
              aria-label={field.placeholder}
              value={form[field.name]}
              onChange={(e) =>
                setForm({ ...form, [field.name]: e.target.value })
              }
              className={inputClass}
            />
          ))}

          <p className="rounded-3xl border-2 border-pink p-4 font-bold text-heading">
            💵 Cash on Delivery
          </p>
        </div>

        <aside className="h-fit rounded-3xl bg-white p-6">
          <h2 className="text-xl font-extrabold text-heading">Your order</h2>

          <ul className="mt-4 divide-y divide-border">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex justify-between gap-4 py-3 text-sm"
              >
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span className="font-bold">
                  $
                  {(
                    getFinalPrice(item.price, item.discountPercentage) *
                    item.quantity
                  ).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-3 flex justify-between border-t border-border pt-4 text-lg font-bold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </p>

          <button
            type="submit"
            disabled={loading}
            className={`mt-6 w-full ${buttonClass}`}
          >
            {loading ? "Placing order..." : "Place order"}
          </button>
        </aside>
      </form>
    </section>
  );
}
