export default function ProductRating({ rating = 0 }) {
  return (
    <p
      className="mt-2 flex items-center gap-2"
      aria-label={`Rating ${rating} out of 5`}
    >
      <span className="relative inline-block text-gray-300">
        ★★★★★
        <span
          className="absolute inset-y-0 left-0 overflow-hidden whitespace-nowrap text-yellow-400"
          style={{ width: `${(rating / 5) * 100}%` }}
        >
          ★★★★★
        </span>
      </span>
      <span className="text-xs text-gray-400">{rating.toFixed(1)}</span>
    </p>
  );
}
