import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { logout, setCredentials } from "../store/authSlice";
import { replaceCart } from "../store/cartSlice";
import {
  clearAuth,
  getCart,
  setCart,
  setToken,
  setUser,
} from "../utils/storage";

const inputClass =
  "w-full rounded-full border border-border px-5 py-3 outline-none focus:border-pink";
const buttonClass =
  "w-full rounded-full bg-pink py-3 font-bold text-white disabled:opacity-60";

export default function Auth() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const [form, setForm] = useState({
    username: "emilys",
    password: "emilyspass",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { accessToken, refreshToken, ...userData } = await loginUser(form);
      setToken(accessToken);
      setUser(userData);
      dispatch(setCredentials({ user: userData, token: accessToken }));

      const items = getCart(userData.id);
      const guest = getCart().filter((g) => !items.some((i) => i.id === g.id));
      setCart([]);
      dispatch(replaceCart([...items, ...guest]));

      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    clearAuth();
    dispatch(logout());
    dispatch(replaceCart(getCart()));
  }

  return (
    <section className="bg-[#f7f7f7] px-5 py-16 font-nunito">
      <div className="mx-auto max-w-md rounded-3xl bg-white p-8">
        {user ? (
          <div className="text-center">
            <h1 className="mb-6 text-2xl font-extrabold text-heading">
              Welcome, {user.firstName}
            </h1>
            <button
              type="button"
              onClick={handleLogout}
              className={buttonClass}
            >
              Logout
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h1 className="text-center text-2xl font-extrabold text-heading">
              Login
            </h1>

            <input
              name="username"
              aria-label="Username"
              placeholder="Username"
              autoComplete="username"
              required
              value={form.username}
              onChange={handleChange}
              className={inputClass}
            />

            <input
              name="password"
              type="password"
              aria-label="Password"
              placeholder="Password"
              autoComplete="current-password"
              required
              value={form.password}
              onChange={handleChange}
              className={inputClass}
            />

            {error && (
              <p role="alert" className="text-sm text-pink">
                {error}
              </p>
            )}

            <button type="submit" disabled={loading} className={buttonClass}>
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
