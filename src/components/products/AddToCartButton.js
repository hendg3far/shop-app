export default function AddToCartButton({ onClick, className = "" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full w-full bg-violet px-6 py-3 text-xs font-bold uppercase text-white hover:bg-pink transition-all duration-300 ${className}`}
    >
      Add to cart
    </button>
  );
}
