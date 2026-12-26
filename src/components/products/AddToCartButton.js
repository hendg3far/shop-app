export default function AddToCartButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full w-full bg-white px-6 py-3 text-xs font-bold uppercase text-heading hover:bg-pink hover:text-white transition-all duration-300 ${className}`}
    >
      Add to cart
    </button>
  );
}
