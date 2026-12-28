import { Link } from "react-router-dom";
import AddToCartButton from "./AddToCartButton";
import ProductPrice from "./ProductPrice";
import ProductRating from "./ProductRating";

export default function ProductCard({ product }) {
  const {
    id,
    title,
    category,
    thumbnail,
    price,
    discountPercentage,
    rating = 0,
  } = product;

  const discount = Math.round(discountPercentage);

  return (
    <article className="group relative rounded-3xl bg-white p-5">
      {discount > 0 && (
        <span className="absolute left-3 top-3 z-10 rounded-br-xl rounded-tl-xl bg-pink px-4 py-1 text-xs font-bold text-white">
          -{discount}%
        </span>
      )}

      <div className="relative">
        <Link to={`/products/${id}`}>
          <img
            src={thumbnail}
            alt={title}
            loading="lazy"
            className="aspect-square w-full object-contain"
          />
        </Link>

        <div className="absolute inset-x-0 bottom-3 flex justify-center transition duration-300 lg:translate-y-3 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <AddToCartButton product={product} />
        </div>
      </div>

      <p className="mt-4 text-xs uppercase text-gray-600">{category}</p>

      <Link
        to={`/products/${id}`}
        className="mt-3 line-clamp-2 min-h-[40px] text-sm font-bold text-heading"
      >
        {title}
      </Link>

      <ProductRating rating={rating} />

      <ProductPrice price={price} discountPercentage={discountPercentage} />
    </article>
  );
}
