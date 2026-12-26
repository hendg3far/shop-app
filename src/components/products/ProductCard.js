import AddToCartButton from "./AddToCartButton";
import ProductPrice from "./ProductPrice";

export default function ProductCard() {
  return (
    <article className="group relative rounded-3xl bg-white p-5">
      <span className="absolute left-3 top-3 rounded-br-xl rounded-tl-xl bg-pink px-4 py-1 text-xs font-bold text-white">
        -5%
      </span>

      <div className="relative">
        <img
          src="/images/products/phone.png"
          alt="Smartphone"
          className="aspect-square w-full object-contain"
        />

        <div className="absolute inset-x-0 bottom-3 flex justify-center transition duration-300 lg:translate-y-3 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <AddToCartButton />
        </div>
      </div>

      <p className="mt-4 text-xs uppercase text-gray-600">Smartphones</p>
      <h3 className="mt-3 text-sm font-bold text-heading">
        Smartphone Flagship Camera High Quality
      </h3>
      <p className="mt-2 text-gray-300">
        ★★★★★ <span className="text-xs">(0)</span>
      </p>

      <ProductPrice price={899} discountPercentage={5} />
    </article>
  );
}
