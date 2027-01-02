import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TECH } from "../../constants/categories";

export default function SearchModal({ onClose }) {
  const dialogRef = useRef(null);
  const [text, setText] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    dialogRef.current.showModal();
  }, []);

  function goTo(name, value) {
    navigate(`/products?${new URLSearchParams({ [name]: value })}`);
    onClose();
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (text.trim()) goTo("search", text.trim());
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-label="Search products"
      className="mx-auto mb-auto mt-20 w-[92%] max-w-xl rounded-3xl p-0 backdrop:bg-black/50"
    >
      <div className="p-6 font-nunito">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="search"
            autoFocus
            aria-label="Search by title"
            placeholder="Search products..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-w-0 flex-1 rounded-full border border-border px-5 py-3 outline-none focus:border-pink"
          />
          <button
            type="submit"
            className="rounded-full bg-pink px-5 font-bold text-white"
          >
            Search
          </button>
        </form>

        <h2 className="mb-3 mt-6 font-bold text-heading">Browse categories</h2>
        <div className="flex flex-wrap gap-2">
          {TECH.map((slug) => (
            <button
              key={slug}
              type="button"
              onClick={() => goTo("category", slug)}
              className="rounded-full border border-border px-4 py-2 text-sm capitalize hover:bg-pink hover:text-white"
            >
              {slug.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
