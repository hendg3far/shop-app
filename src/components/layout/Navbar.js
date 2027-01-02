import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import TopBar from "./TopBar";
import { useSelector } from "react-redux";
import { selectCartCount } from "../../store/cartSlice";
import SearchModal from "./SearchModal";
import useLogout from "../../hooks/useLogout";

const icon = {
  className: "h-6 w-6",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
};

const icons = {
  home: <path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z" />,
  products: <path d="M4 4h6v6H4z M14 4h6v6h-6z M4 14h6v6H4z M14 14h6v6h-6z" />,
  account: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
    </>
  ),
  cart: <path d="M5 8h14v12H5z M9 8V7a3 3 0 0 1 6 0v1" />,
  logout: <path d="M9 4H5v16h4 M15 8l4 4-4 4 M19 12H9" />,
};

const links = [
  { path: "/", label: "Home", icon: "home" },
  { path: "/products", label: "Products", icon: "products" },
];

const mobileLinks = [
  ...links,
  { path: "/account", label: "Account", icon: "account" },
  { path: "/cart", label: "Cart", icon: "cart" },
];

const linkClass = ({ isActive }) =>
  isActive ? "text-pink" : "text-heading hover:text-pink";

export default function Navbar() {
  const cartCount = useSelector(selectCartCount);
  const [searchOpen, setSearchOpen] = useState(false);

  const user = useSelector((state) => state.auth.user);
  const handleLogout = useLogout();

  const badge = (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-pink text-xs font-bold text-white">
      {cartCount}
    </span>
  );

  return (
    <>
      <TopBar />

      <nav className="relative z-10 -mt-5 rounded-t-3xl bg-white py-4 font-nunito">
        <div className="container mx-auto flex items-center justify-between px-5 md:px-8">
          <Link to="/" className="text-2xl font-bold md:text-3xl">
            <span className="text-pink">App</span>
            <span className="text-violet">Shop</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden gap-10 font-bold md:flex">
            {links.map((l) => (
              <li key={l.path}>
                <NavLink to={l.path} className={linkClass}>
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-6 text-heading">
            <button
              type="button"
              aria-label="Search"
              className="hover:text-pink"
              onClick={() => setSearchOpen(true)}
            >
              <svg {...icon}>
                <circle cx="11" cy="11" r="7" />
                <path d="M16 16l5 5" />
              </svg>
            </button>

            {user ? (
              <button
                type="button"
                aria-label="Logout"
                title="Logout"
                onClick={handleLogout}
                className="hidden hover:text-pink md:block"
              >
                <svg {...icon}>
                  <path d="M9 4H5v16h4 M15 8l4 4-4 4 M19 12H9" />
                </svg>
              </button>
            ) : (
              <Link
                to="/login"
                aria-label="Account"
                className="hidden hover:text-pink md:block"
              >
                <svg {...icon}>{icons.account}</svg>
              </Link>
            )}

            <Link
              to="/cart"
              aria-label="Cart"
              className="hidden items-center gap-4 rounded-full border border-border px-4 py-2 hover:text-pink md:flex"
            >
              <svg {...icon}>{icons.cart}</svg>
              {badge}
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile bottom bar */}
      <nav
        aria-label="Mobile menu"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] font-nunito md:hidden"
      >
        <ul className="grid grid-cols-4">
          {mobileLinks.map((l) => (
            <li key={l.path}>
              {l.icon === "account" && user ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full flex-col items-center gap-1 py-2 text-xs font-bold text-heading hover:text-pink"
                >
                  <svg {...icon}>{icons.logout}</svg>
                  Logout
                </button>
              ) : (
                <NavLink
                  to={l.path}
                  className={(state) =>
                    `flex flex-col items-center gap-1 py-2 text-xs font-bold ${linkClass(state)}`
                  }
                >
                  <span className="relative">
                    <svg {...icon}>{icons[l.icon]}</svg>
                    {l.icon === "cart" && (
                      <span className="absolute -right-3 -top-2">{badge}</span>
                    )}
                  </span>
                  {l.label}
                </NavLink>
              )}
            </li>
          ))}
        </ul>
      </nav>
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </>
  );
}
