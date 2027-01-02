import { TECH } from "../../../constants/categories";

export default function CategoryFilter({ value, onChange }) {
  return (
    <select
      aria-label="Category"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-full border border-border bg-white px-4 py-2 capitalize"
    >
      <option value="all">All categories</option>
      {TECH.map((slug) => (
        <option key={slug} value={slug}>
          {slug.replace("-", " ")}
        </option>
      ))}
    </select>
  );
}
