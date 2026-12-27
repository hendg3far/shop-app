import { useState } from "react";
import { getCategories, getProductsByCategory } from "../../api/productsApi";
import useFetch from "../../hooks/useFetch";
import CategoryTabs from "../products/CategoryTabs";
import ProductsSlider from "../products/ProductsSlider";
import ErrorMessage from "../ui/ErrorMessage";
import Loader from "../ui/Loader";

const TECH = [
  "smartphones",
  "tablets",
  "laptops",
  "mobile-accessories",
  "mens-watches",
];

export default function HomeProducts() {
  const [active, setActive] = useState("laptops");

  const categories = useFetch((signal) => getCategories({ signal }));

  const { data, loading, error } = useFetch(
    (signal) => getProductsByCategory(active, { signal }),
    [active],
  );

  const tabs = (categories.data ?? []).filter((c) => TECH.includes(c.slug));

  return (
    <section className="bg-[#f7f7f7] py-10">
      <div className="container mx-auto px-8">
        <CategoryTabs categories={tabs} active={active} onChange={setActive} />

        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorMessage message={error} />
        ) : (
          <ProductsSlider key={active} products={data?.products ?? []} />
        )}
      </div>
    </section>
  );
}
