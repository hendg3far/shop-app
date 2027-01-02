import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";
import SearchInput from "./SearchInput";

export default function ProductFilters({ filters, onChange, onReset }) {
  return (
    <aside className="h-fit space-y-4 rounded-3xl bg-white p-5">
      <SearchInput
        value={filters.search}
        onChange={(v) => onChange("search", v)}
      />
      <CategoryFilter
        value={filters.category}
        onChange={(v) => onChange("category", v)}
      />
      <PriceFilter min={filters.min} max={filters.max} onChange={onChange} />
      <button
        type="button"
        onClick={onReset}
        className="w-full text-sm font-bold text-pink"
      >
        Reset filters
      </button>
    </aside>
  );
}
