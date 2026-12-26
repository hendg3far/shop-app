const categories = [
  { id: "smartphones", label: "Smartphones" },
  { id: "tablets", label: "Tablets" },
  { id: "laptops", label: "Laptops" },
  { id: "mobile-accessories", label: "Accessories" },
  { id: "mens-watches", label: "Watches" },
];

export default function CategoryTabs({ active, onChange }) {
  return (
    <div className="container px-8 mb-8 mx-auto">
      <div className="text-center">
        <div className="inline-flex gap-3 justify-center items-center mx-auto overflow-x-auto rounded-full bg-white">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => onChange(category.id)}
              className={`whitespace-nowrap rounded-full px-8 py-3 font-bold ${
                active === category.id
                  ? "bg-pink text-white"
                  : "text-heading hover:text-pink"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
