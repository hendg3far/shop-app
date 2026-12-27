export default function CategoryTabs({ categories = [], active, onChange }) {
  return (
    <div className="mb-8">
      <select
        aria-label="Category"
        value={active}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-full border border-border bg-white px-5 py-3 font-bold text-heading md:hidden"
      >
        {categories.map((category) => (
          <option key={category.slug} value={category.slug}>
            {category.name}
          </option>
        ))}
      </select>

      <div className="mx-auto hidden w-fit max-w-full overflow-x-auto rounded-full bg-white md:flex">
        {categories.map((category) => (
          <button
            key={category.slug}
            type="button"
            onClick={() => onChange(category.slug)}
            className={`whitespace-nowrap rounded-full px-6 py-4 font-bold ${
              active === category.slug
                ? "bg-pink text-white"
                : "text-heading hover:text-pink"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
}
