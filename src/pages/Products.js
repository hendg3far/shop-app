import { useSearchParams } from "react-router-dom";
import { getProducts } from "../api/productsApi";
import ProductFilters from "../components/products/filters/ProductFilters";
import ProductsGrid from "../components/products/ProductsGrid";
import ErrorMessage from "../components/ui/ErrorMessage";
import Loader from "../components/ui/Loader";
import Pagination from "../components/ui/Pagination";
import { TECH } from "../constants/categories";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import usePagination from "../hooks/usePagination";
import { filterProducts } from "../utils/filterProducts";

export default function Products() {
  const [params, setParams] = useSearchParams();

  // Filters come from the URL
  const filters = {
    search: params.get("search") ?? "",
    category: params.get("category") ?? "all",
    min: params.get("min") ?? "",
    max: params.get("max") ?? "",
  };

  const search = useDebounce(filters.search);
  const { data, loading, error } = useFetch(
    (signal) => getProducts({ signal }),
    [],
  );

  const techProducts = (data ?? []).filter((p) => TECH.includes(p.category));
  const products = filterProducts(techProducts, { ...filters, search });
  const { page, totalPages, pageItems, setPage } = usePagination(products, {
    perPage: 12,
  });

  function handleChange(name, value) {
    const next = new URLSearchParams(params);

    if (value && value !== "all") next.set(name, value);
    else next.delete(name);

    next.delete("page"); // back to page 1
    setParams(next, { replace: true });
  }

  return (
    <section className="bg-[#f7f7f7] py-10 font-nunito">
      <div className="container mx-auto grid gap-6 px-5 md:px-8 lg:grid-cols-[260px_1fr]">
        <ProductFilters
          filters={filters}
          onChange={handleChange}
          onReset={() => setParams({}, { replace: true })}
        />

        <div>
          {loading || filters.search !== search ? (
            <Loader />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : (
            <>
              <ProductsGrid products={pageItems} />
              <Pagination
                page={page}
                totalPages={totalPages}
                onChange={setPage}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
