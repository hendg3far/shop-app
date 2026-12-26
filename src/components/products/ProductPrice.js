import { getFinalPrice } from "../../utils/getFinalPrice";

export default function ProductPrice({ price, discountPercentage = 0 }) {
  const hasDiscount = discountPercentage > 0;

  return (
    <p className="mt-3 flex gap-3 font-bold">
      <span className={hasDiscount ? "text-pink" : "text-heading"}>
        ${getFinalPrice(price, discountPercentage)}
      </span>
      {hasDiscount && <del className="text-gray-400">${price}</del>}
    </p>
  );
}
