/* eslint-disable jsx-a11y/anchor-is-valid */
import { Link, NavLink } from "react-router-dom";
import TopBar from "./TopBar";

const icon = {
  className: "h-6 w-6",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
};

const links = [
  { path: "/", label: "Home" },
  { path: "/products", label: "Products" },
];

const linkClass = ({ isActive }) =>
  isActive ? "text-pink" : "text-heading hover:text-pink";

export default function Navbar() {
  return (
    <>
      <TopBar />
      <nav className="relative z-10 -mt-5 rounded-t-3xl bg-white py-4 font-nunito">
        <div className="container mx-auto flex items-center justify-between px-8">
          <Link to={"/"} className="text-3xl font-bold">
            <span className="text-pink">App</span>
            <span className="text-violet">Shop</span>
          </Link>

          <ul className="flex gap-10 font-bold">
            {links.map((l) => (
              <NavLink to={l.path} className={linkClass} key={l.label}>
                {l.label}
              </NavLink>
            ))}
          </ul>

          <div className="flex items-center gap-6 text-heading">
            <button
              type="button"
              aria-label="Search"
              className="hover:text-pink"
            >
              <svg {...icon}>
                <circle cx="11" cy="11" r="7" />
                <path d="M16 16l5 5" />
              </svg>
            </button>

            <a href="#" aria-label="Account" className="hover:text-pink">
              <svg {...icon}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
              </svg>
            </a>

            <a
              href="#"
              aria-label="Cart"
              className="flex items-center gap-4 rounded-full border border-border px-4 py-2 hover:text-pink"
            >
              <svg {...icon}>
                <path d="M5 8h14v12H5z M9 8V7a3 3 0 0 1 6 0v1" />
              </svg>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-pink text-xs font-bold text-white">
                0
              </span>
            </a>
          </div>
        </div>
      </nav>
    </>
  );
}
