import { useSearchParams } from "react-router-dom";

export default function usePagination(
  items,
  { perPage = 12, param = "page" } = {},
) {
  const [searchParams, setSearchParams] = useSearchParams();

  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const requested = Math.floor(Number(searchParams.get(param))) || 1;
  const page = Math.min(Math.max(requested, 1), totalPages);

  const pageItems = items.slice((page - 1) * perPage, page * perPage);

  function setPage(next, options) {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      if (next > 1) params.set(param, next);
      else params.delete(param);
      return params;
    }, options);
  }

  const resetPage = () => setPage(1, { replace: true });

  return { page, totalPages, pageItems, setPage, resetPage };
}
