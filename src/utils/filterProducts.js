import { getFinalPrice } from "./getFinalPrice";

export function filterProducts(products, { search, category, min, max }) {
  const text = search.trim().toLowerCase();

  return products.filter((p) => {
    const price = Number(getFinalPrice(p.price, p.discountPercentage));

    return (
      p.title.toLowerCase().includes(text) &&
      (category === "all" || p.category === category) &&
      (min === "" || price >= Number(min)) &&
      (max === "" || price <= Number(max))
    );
  });
}
