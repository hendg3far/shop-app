const base = "h-10 min-w-10 rounded-full px-3 font-bold disabled:opacity-40";

export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1,
  );

  function go(next) {
    onChange(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => go(page - 1)}
        className={`${base} bg-white`}
      >
        ‹
      </button>

      {pages.map((n, i) => (
        <span key={n} className="flex items-center gap-2">
          {i > 0 && n - pages[i - 1] > 1 && <span>…</span>}
          <button
            type="button"
            onClick={() => go(n)}
            aria-current={n === page ? "page" : undefined}
            className={`${base} ${n === page ? "bg-pink text-white" : "bg-white text-heading"}`}
          >
            {n}
          </button>
        </span>
      ))}

      <button
        type="button"
        aria-label="Next page"
        disabled={page === totalPages}
        onClick={() => go(page + 1)}
        className={`${base} bg-white`}
      >
        ›
      </button>
    </nav>
  );
}
