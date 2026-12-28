import { getTopRatedProducts } from "../../api/productsApi";
import useFetch from "../../hooks/useFetch";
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

export default function TopRated() {
  const { data, loading, error } = useFetch(
    (signal) => getTopRatedProducts({ limit: 0, signal }),
    [],
  );

  const techProducts = (data ?? [])
    .filter((product) => TECH.includes(product.category))
    .slice(0, 10);

  return (
    <section className="pb-10">
      <h2 className="mb-8 text-center text-3xl font-extrabold text-heading">
        Top Rated
      </h2>

      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <ProductsSlider products={techProducts} />
      )}
    </section>
  );
}
