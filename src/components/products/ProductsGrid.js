import ProductCard from "./ProductCard";

export default function ProductsGrid({ products }) {
  if (products.length === 0) {
    return <p className="py-16 text-center text-gray-500">No products found</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
