import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import { selectCartItems } from "../store/cartSlice";

export default function Cart() {
  const items = useSelector(selectCartItems);

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-gray-500">Your cart is empty</p>
        <Link
          to="/products"
          className="mt-5 inline-block rounded-full bg-navy px-6 py-3 font-bold text-white"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <section className="bg-[#f7f7f7] py-10 min-h-[80vh]">
      <div className="container mx-auto grid gap-6 px-5 md:px-8 lg:grid-cols-[1fr_340px]">
        <ul className="divide-y divide-border rounded-3xl bg-white px-5">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
        <CartSummary />
      </div>
    </section>
  );
}
