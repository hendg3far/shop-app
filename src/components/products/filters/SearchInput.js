export default function SearchInput({ value, onChange }) {
  return (
    <input
      type="search"
      aria-label="Search by title"
      placeholder="Search by title..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-full border border-border px-4 py-2 outline-none focus:border-pink"
    />
  );
}
