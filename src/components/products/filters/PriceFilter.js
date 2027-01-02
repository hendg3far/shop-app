const inputClass =
  "w-full min-w-0 rounded-full border border-border px-4 py-2 outline-none focus:border-pink";

export default function PriceFilter({ min, max, onChange }) {
  return (
    <div className="flex gap-2">
      <input
        type="number"
        min="0"
        aria-label="Minimum price"
        placeholder="Min $"
        value={min}
        onChange={(e) => onChange("min", e.target.value)}
        className={inputClass}
      />
      <input
        type="number"
        min="0"
        aria-label="Maximum price"
        placeholder="Max $"
        value={max}
        onChange={(e) => onChange("max", e.target.value)}
        className={inputClass}
      />
    </div>
  );
}
